/* =========================================================================
   모아픽 · Moapick — 공통 스크립트
   -------------------------------------------------------------------------
   - 이메일 게이트(모달/인라인 폼) + Supabase 리드 저장 + 잠금 해제 상태 유지
   - 상세 페이지/프롬프트 페이지 렌더링
   - 의존성 없음 (바닐라 JS, 빌드 없음)
   ========================================================================= */
(function () {
  "use strict";

  var CFG = window.MOAPICK_CONFIG || {};
  var PROMPTS = window.MOAPICK_PROMPTS || {};
  var ORDER = window.MOAPICK_ORDER || Object.keys(PROMPTS);

  var AUTH_KEY = "moapick.auth.v1";
  var DEMO_KEY = "moapick.demo_leads.v1";
  var PENDING_KEY = "moapick.pending_leads.v1";

  /* ---------------------------------------------------------------- utils */
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* 저장 공간이 막혀도 화면은 계속 동작 */
    }
  }
  function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(String(v || "").trim());
  }

  /* ----------------------------------------------------------------- auth
     이 브라우저에서 한 번 이메일을 남기면, 세션 동안(그리고 이후 재방문에도)
     다른 프롬프트를 다시 입력 없이 열 수 있게 합니다. */
  var Auth = {
    get: function () {
      var a = readJSON(AUTH_KEY, null);
      return a && a.email ? a : null;
    },
    save: function (email) {
      writeJSON(AUTH_KEY, { email: email, agreedAt: new Date().toISOString() });
    },
    clear: function () {
      try {
        localStorage.removeItem(AUTH_KEY);
      } catch (e) {}
    },
  };

  /* --------------------------------------------------------------- leads */
  function getSource() {
    var p = new URLSearchParams(window.location.search);
    var s = p.get("utm_source") || p.get("ref") || "threads";
    return String(s).slice(0, 40);
  }

  function leadPayload(email, prompt) {
    return {
      email: String(email).trim().toLowerCase(),
      prompt_id: prompt.id,
      prompt_title: prompt.title,
      marketing_agreed: true,
      source: getSource(),
    };
  }

  function isSupabaseConfigured() {
    return !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY);
  }

  function isGasConfigured() {
    return !!CFG.SUBMIT_ENDPOINT;
  }

  function activeTransport() {
    return CFG.LEADS_TRANSPORT === "gas" ? "gas" : "supabase";
  }

  function isTransportConfigured() {
    return activeTransport() === "gas" ? isGasConfigured() : isSupabaseConfigured();
  }

  /* ------------------------------------------------------------- adapters
     리드 저장 경로를 한 곳에 모았습니다. 지금은 Supabase가 기본이고,
     나중에 Google Apps Script로 바꾸려면 config.js 에서
       LEADS_TRANSPORT: "gas", SUBMIT_ENDPOINT: "https://script.google.com/.../exec"
     만 채우면 됩니다. (payload 필드는 동일) */
  var Transports = {
    // Supabase REST: POST /rest/v1/leads
    supabase: function (payload) {
      var base = String(CFG.SUPABASE_URL).replace(/\/+$/, "");
      var table = CFG.LEADS_TABLE || "leads";
      var url = base + "/rest/v1/" + encodeURIComponent(table);
      return fetch(url, {
        method: "POST",
        headers: {
          apikey: CFG.SUPABASE_ANON_KEY,
          Authorization: "Bearer " + CFG.SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(payload),
      }).then(assertOk);
    },

    // Google Apps Script 웹앱: text/plain 으로 보내 preflight를 피합니다.
    gas: function (payload) {
      return fetch(CFG.SUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      }).then(assertOk);
    },
  };

  function assertOk(res) {
    if (!res.ok) {
      return res.text().then(function (t) {
        throw new Error("HTTP " + res.status + " " + t.slice(0, 240));
      });
    }
    return true;
  }

  function postLead(payload) {
    return Transports[activeTransport()](payload);
  }

  function queueLead(payload) {
    var q = readJSON(PENDING_KEY, []);
    if (!Array.isArray(q)) q = [];
    q.push({ payload: payload, at: new Date().toISOString() });
    writeJSON(PENDING_KEY, q.slice(-50));
  }

  /* 실패한 리드를 다음 방문 때 조용히 다시 보냅니다. (최대 5건) */
  function flushPendingLeads() {
    if (!isTransportConfigured()) return;
    var q = readJSON(PENDING_KEY, []);
    if (!Array.isArray(q) || !q.length) return;
    var rest = [];
    var batch = q.slice(0, 5);
    var i = 0;
    function next() {
      if (i >= batch.length) {
        writeJSON(PENDING_KEY, rest.concat(q.slice(5)));
        return;
      }
      postLead(batch[i].payload)
        .then(function () {
          i++;
          next();
        })
        .catch(function () {
          rest.push(batch[i]);
          i++;
          next();
        });
    }
    next();
  }

  /**
   * 리드를 저장하고 잠금 해제 상태를 남깁니다.
   * - Supabase 설정이 없으면 데모 모드: localStorage에만 기록 (UI는 그대로 열림)
   * - 전송 실패해도 사용자는 프롬프트를 받습니다. (대기열에 넣고 다음 방문 때 재시도)
   */
  function submitLead(email, prompt) {
    var payload = leadPayload(email, prompt);
    Auth.save(payload.email);

    if (!isTransportConfigured()) {
      // 데모 모드 — 배포 전 config.js 에 Supabase(or GAS) 설정을 채워야 합니다.
      var demo = readJSON(DEMO_KEY, []);
      if (!Array.isArray(demo)) demo = [];
      demo.push(Object.assign({ created_at: new Date().toISOString() }, payload));
      writeJSON(DEMO_KEY, demo.slice(-100));
      console.info(
        "[모아픽] 데모 모드: 리드는 이 브라우저에만 저장됩니다. " +
          "배포 전 assets/config.js 의 SUPABASE_URL / SUPABASE_ANON_KEY 를 채워 주세요."
      );
      return Promise.resolve({ mode: "demo" });
    }

    return postLead(payload).then(
      function () {
        return { mode: "live" };
      },
      function (err) {
        console.warn("[모아픽] 리드 전송 실패 — 로컬 대기열에 보관했습니다.", err);
        queueLead(payload);
        return { mode: "queued" };
      }
    );
  }

  /* ---------------------------------------------------------------- toast */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.innerHTML =
      '<svg class="ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>' +
      esc(msg) +
      "</span>";
    requestAnimationFrame(function () {
      el.classList.add("is-visible");
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2200);
  }

  /* -------------------------------------------------------------- clipboard */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error("copy failed"));
      } catch (e) {
        reject(e);
      }
    });
  }

  function downloadTxt(filename, text) {
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  /* -------------------------------------------------------------- form UI */
  /**
   * 이메일 동의 폼을 만듭니다.
   * @param {Object} opts {prompt, submitLabel, onSuccess, note}
   */
  function buildLeadForm(opts) {
    var form = document.createElement("form");
    form.className = "lead-form";
    form.noValidate = true;
    form.innerHTML =
      '<div class="field">' +
      '<label class="field-label" for="leadEmail-' +
      esc(opts.prompt.id) +
      '">이메일</label>' +
      '<input id="leadEmail-' +
      esc(opts.prompt.id) +
      '" name="email" type="email" inputmode="email" autocomplete="email" placeholder="seller@example.com" required>' +
      '<p class="field-error" data-err="email"></p>' +
      "</div>" +
      '<label class="consent">' +
      '<input type="checkbox" name="agree">' +
      "<span>프롬프트 제공 및 신규 무료 툴·업데이트 안내를 위한 이메일 수집에 동의합니다. " +
      '<a href="privacy.html" target="_blank" rel="noopener">자세히</a></span>' +
      "</label>" +
      '<button type="submit" class="btn btn-primary btn-block">' +
      esc(opts.submitLabel || "프롬프트 바로 열기") +
      "</button>" +
      '<p class="form-status" aria-live="polite"></p>' +
      '<p class="form-note">광고성 정보는 언제든 수신 거부할 수 있어요. 이메일은 제3자에게 판매하지 않습니다.</p>';

    var emailInput = form.querySelector('input[name="email"]');
    var agree = form.querySelector('input[name="agree"]');
    var emailErr = form.querySelector('[data-err="email"]');
    var consent = form.querySelector(".consent");
    var submit = form.querySelector('button[type="submit"]');
    var status = form.querySelector(".form-status");

    function showEmailError(msg) {
      form.querySelector(".field").classList.add("has-error");
      emailErr.textContent = msg;
      emailErr.classList.add("is-visible");
    }
    function clearErrors() {
      form.querySelector(".field").classList.remove("has-error");
      emailErr.classList.remove("is-visible");
      consent.classList.remove("has-error");
    }

    emailInput.addEventListener("input", function () {
      if (isValidEmail(emailInput.value)) clearErrors();
    });
    agree.addEventListener("change", function () {
      if (agree.checked) consent.classList.remove("has-error");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();
      var email = emailInput.value.trim();

      if (!email) {
        showEmailError("이메일을 입력해 주세요.");
        emailInput.focus();
        return;
      }
      if (!isValidEmail(email)) {
        showEmailError("이메일 형식을 확인해 주세요. 예: seller@example.com");
        emailInput.focus();
        return;
      }
      if (!agree.checked) {
        consent.classList.add("has-error");
        agree.focus();
        return;
      }

      submit.disabled = true;
      submit.textContent = "여는 중…";
      status.textContent = "";
      status.classList.remove("is-visible");

      submitLead(email, opts.prompt).then(function (res) {
        submit.disabled = false;
        submit.textContent = opts.submitLabel || "프롬프트 바로 열기";
        if (res.mode === "queued") {
          status.textContent =
            "저장이 잠시 지연됐지만 프롬프트는 열립니다. 다음 방문 때 자동으로 다시 전송돼요.";
          status.classList.add("is-visible");
        }
        opts.onSuccess(email);
      });
    });

    return form;
  }

  /* --------------------------------------------------------------- modal */
  var modalState = { lastFocus: null };

  function openModal(prompt) {
    var modal = $("#leadModal");
    if (!modal) return;
    modalState.lastFocus = document.activeElement;

    var titleEl = $("#modalTitle");
    var subEl = $("#modalSub");
    var formHost = $("#modalForm");
    if (titleEl) titleEl.textContent = prompt.title + " 받기";
    if (subEl) {
      subEl.textContent =
        "이메일만 남기면 바로 열립니다. 아래로 내려가 복사하거나 .txt로 저장하세요.";
    }
    formHost.innerHTML = "";
    formHost.appendChild(
      buildLeadForm({
        prompt: prompt,
        submitLabel: "프롬프트 바로 열기",
        onSuccess: function () {
          window.location.href = "prompt.html?id=" + encodeURIComponent(prompt.id);
        },
      })
    );

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(function () {
      var input = formHost.querySelector('input[name="email"]');
      if (input) input.focus();
    }, 60);
  }

  function closeModal() {
    var modal = $("#leadModal");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (modalState.lastFocus && modalState.lastFocus.focus) {
      modalState.lastFocus.focus();
    }
  }

  function bindModal() {
    var modal = $("#leadModal");
    if (!modal) return;
    $$("[data-close-modal]", modal).forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab" && modal.classList.contains("is-open")) {
        var focusables = $$(
          'button, input, a[href], [tabindex]:not([tabindex="-1"])',
          modal
        ).filter(function (el) {
          return !el.disabled && el.offsetParent !== null;
        });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /**
   * CTA 동작: 이미 이메일을 남긴 브라우저면 바로 프롬프트 페이지로,
   * 아니면 모달을 엽니다.
   */
  function startUnlock(prompt) {
    if (Auth.get()) {
      window.location.href = "prompt.html?id=" + encodeURIComponent(prompt.id);
      return;
    }
    openModal(prompt);
  }

  /* ------------------------------------------------------------ rendering */
  function badgeHTML(badges) {
    return (badges || [])
      .map(function (b) {
        var cls =
          b === "무료" ? "badge badge--free" : b === "인기" ? "badge badge--hot" : b === "신규" ? "badge badge--new" : "badge";
        return (
          '<span class="' + cls + '">' + esc(b) + (b === "인기" ? " 🔥" : "") + "</span>"
        );
      })
      .join("");
  }

  function cardHTML(p) {
    return (
      '<a class="card" href="detail.html?id=' +
      encodeURIComponent(p.id) +
      '">' +
      '<div class="card-media' +
      (p.id === "ghost-mannequin" || p.id === "fabric-4cut" ? " card-media--contain" : "") +
      (p.afterVideo ? " card-media--video" : "") +
      '">' +
      '<div class="badges">' +
      badgeHTML(p.badges) +
      "</div>" +
      '<img src="' +
      esc(p.cardImage || p.after) +
      '" alt="' +
      esc(p.title) +
      ' 결과 예시" loading="lazy" width="800" height="670">' +
      (p.afterVideo ? '<span class="media-chip">▶ 영상 있음</span>' : "") +
      "</div>" +
      '<div class="card-body">' +
      '<p class="card-kicker">프롬프트 · ' +
      esc(p.tools) +
      "</p>" +
      '<h3 class="card-title">' +
      esc(p.emoji + " " + p.title) +
      "</h3>" +
      '<p class="card-summary">' +
      esc(p.cardSummary) +
      "</p>" +
      '<div class="card-foot">' +
      '<span class="price-free">무료</span>' +
      '<span class="card-cta">프롬프트 보기' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
      "</span></div></div></a>"
    );
  }

  function renderCardGrid(host) {
    if (!host) return;
    host.innerHTML = ORDER.map(function (id) {
      return PROMPTS[id] ? cardHTML(PROMPTS[id]) : "";
    }).join("");
    observeReveal(host);
  }

  function miniCardHTML(p) {
    return (
      '<a class="mini-card" href="prompt.html?id=' +
      encodeURIComponent(p.id) +
      '">' +
      '<img src="' +
      esc(p.cardImage || p.after) +
      '" alt="" loading="lazy">' +
      '<span class="txt"><b>' +
      esc(p.emoji + " " + p.title) +
      "</b><span>" +
      esc(p.cardSummary) +
      "</span></span>" +
      '<span class="go">바로 열람 →</span>' +
      "</a>"
    );
  }

  /* ---------------------------------------------------------- detail page */
  function initDetail() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id") || ORDER[0];
    var p = PROMPTS[id];

    if (!p) {
      var wrap = $("#detailRoot");
      if (wrap) {
        wrap.innerHTML =
          '<div class="doc" style="text-align:center;padding-top:80px">' +
          "<h1>프롬프트를 찾을 수 없어요</h1>" +
          '<p style="margin-top:12px">주소가 잘못됐거나 내려간 프롬프트입니다.</p>' +
          '<p style="margin-top:24px"><a class="btn btn-primary" href="index.html">무료 프롬프트 전체 보기</a></p></div>';
      }
      return;
    }

    document.title = p.title + " | 모아픽 Moapick";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", p.cardSummary);

    $("#crumbTitle").textContent = p.title;
    $("#detailBadges").innerHTML = badgeHTML(p.badges);
    $("#detailTitle").textContent = p.emoji + " " + p.title;
    $("#detailLead").textContent = p.summaryLong;
    $("#detailTrust").innerHTML =
      '<span class="trust">1인 셀러 실전 검증</span>' +
      '<span class="trust">무료 · 제미나이/Google Flow 호환</span>';

    var heroImg = $("#heroImg");
    heroImg.src = p.after;
    heroImg.alt = p.title + " 결과 예시";
    $("#heroCap").textContent = p.afterCaption;

    $("#whatIntro").innerHTML = p.intro
      .map(function (t) {
        return "<p>" + esc(t) + "</p>";
      })
      .join("");

    $("#compareBefore img").src = p.before;
    $("#compareBefore img").alt = "원본 사진";
    $("#compareBefore .label").textContent = p.beforeLabel;

    /* 애프터 칸: 영상이 있으면 video로, 없으면 기존처럼 img로 */
    var afterFig = $("#compareAfter");
    var afterImg = afterFig.querySelector("img");
    if (p.afterVideo) {
      var vid = document.createElement("video");
      vid.src = p.afterVideo;
      vid.poster = p.after;
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.defaultMuted = true;
      vid.controls = true;
      vid.playsInline = true;
      vid.preload = "metadata";
      vid.setAttribute("playsinline", "");
      vid.setAttribute("muted", "");
      vid.setAttribute("aria-label", p.title + " 결과 예시 영상");
      /* 세로 9:16 영상 등 카드별로 크롭 위치를 조정할 때 사용 (예: "50% 20%") */
      if (p.afterVideoPosition) vid.style.objectPosition = p.afterVideoPosition;
      if (afterImg) afterImg.replaceWith(vid);
      else afterFig.prepend(vid);
      afterFig.classList.add("has-video");
      var compareBox = afterFig.parentElement;
      if (compareBox) compareBox.classList.add("compare--video");
      /* 일부 브라우저는 autoplay 속성을 무시하므로 한 번 더 시도합니다. */
      var kick = vid.play();
      if (kick && kick.catch) kick.catch(function () {});
    } else if (afterImg) {
      afterImg.src = p.after;
      afterImg.alt = "생성 결과";
    }
    $("#compareAfter .label").textContent = p.afterLabel;

    /* 영상 카드는 안내 문구를 영상에 맞게 */
    if (p.afterVideo) {
      var cmpNote = $(".compare-note");
      if (cmpNote) {
        cmpNote.innerHTML =
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="flex: 0 0 auto; margin-top: 4px"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>' +
          "오른쪽은 실제로 생성한 10초 영상입니다. 소리를 들으려면 재생 버튼 옆 음소거를 풀어 주세요.";
      }
    }

    $("#inList").innerHTML = p.whatIn
      .map(function (t) {
        return "<li>" + esc(t) + "</li>";
      })
      .join("");
    $("#outList").innerHTML = p.whatOut
      .map(function (t) {
        return "<li>" + esc(t) + "</li>";
      })
      .join("");

    $("#stepsList").innerHTML = p.steps
      .map(function (t, i) {
        return (
          '<li><span class="n">' +
          (i + 1) +
          "</span><p>" +
          esc(t) +
          "</p></li>"
        );
      })
      .join("");

    $("#limitsList").innerHTML = p.limits
      .map(function (t) {
        return "<li>" + esc(t) + "</li>";
      })
      .join("");

    $("#faqList").innerHTML = p.faq
      .map(function (item) {
        return (
          "<details><summary>" +
          esc(item.q) +
          "</summary><p>" +
          esc(item.a) +
          "</p></details>"
        );
      })
      .join("");

    /* 사이드바 */
    $("#metaTools").textContent = p.tools;
    $("#metaRatio").textContent = p.ratio;
    $("#metaFile").textContent = ".txt 저장";
    $("#otherList").innerHTML = ORDER.filter(function (x) {
      return x !== p.id;
    })
      .map(function (x) {
        var o = PROMPTS[x];
        if (!o) return "";
        return (
          '<a href="detail.html?id=' +
          encodeURIComponent(o.id) +
          '"><span>' +
          esc(o.emoji + " " + o.title) +
          "</span><span aria-hidden=\"true\">→</span></a>"
        );
      })
      .join("");

    var auth = Auth.get();
    var ctaText = auth ? "프롬프트 열기" : "이메일 입력하고 무료 프롬프트 받기";
    ["#buyCta", "#stickyCta"].forEach(function (sel) {
      var btn = $(sel);
      if (!btn) return;
      btn.textContent = ctaText;
      btn.addEventListener("click", function () {
        startUnlock(p);
      });
    });
    var buyNote = $("#buyNote");
    if (buyNote) {
      buyNote.textContent = auth
        ? auth.email + " 로 이미 열람 중이에요. 바로 열립니다."
        : "이메일만 남기면 바로 복사할 수 있어요. 결제 없음.";
    }

    /* TOC active state */
    var sections = $$(".detail-section[id]");
    var tocLinks = $$(".toc a");
    if ("IntersectionObserver" in window && sections.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            tocLinks.forEach(function (a) {
              a.classList.toggle(
                "is-active",
                a.getAttribute("href") === "#" + en.target.id
              );
            });
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      sections.forEach(function (s) {
        io.observe(s);
      });
    }

    bindModal();
    observeReveal(document);
  }

  /* ---------------------------------------------------------- prompt page */
  function initPromptPage() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id") || ORDER[0];
    var p = PROMPTS[id];
    var host = $("#promptRoot");
    if (!host) return;

    if (!p) {
      host.innerHTML =
        '<div class="unlock-head"><h1>프롬프트를 찾을 수 없어요</h1>' +
        '<p>주소가 잘못됐거나 내려간 프롬프트입니다.</p>' +
        '<p><a class="btn btn-primary" href="index.html">무료 프롬프트 전체 보기</a></p></div>';
      return;
    }

    document.title = p.title + " 열람 | 모아픽 Moapick";

    function renderGate() {
      host.innerHTML =
        '<div class="unlock-head">' +
        '<div class="unlock-mark"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>' +
        "<h1>" +
        esc(p.emoji + " " + p.title) +
        " 받기</h1>" +
        "<p>이메일만 남기면 바로 열립니다. 아래에서 복사하거나 .txt로 저장하세요.</p>" +
        "</div>" +
        '<div class="panel" style="max-width:440px;margin:28px auto 0">' +
        '<div id="gateForm"></div>' +
        "</div>" +
        '<p style="text-align:center;margin-top:18px;font-size:13px;color:var(--muted)"><a href="detail.html?id=' +
        encodeURIComponent(p.id) +
        '" style="text-decoration:underline;text-underline-offset:3px">' +
        esc(p.title) +
        " 설명 다시 보기</a></p>";

      $("#gateForm").appendChild(
        buildLeadForm({
          prompt: p,
          submitLabel: "프롬프트 바로 열기",
          onSuccess: function () {
            renderReveal();
          },
        })
      );
    }

    function renderReveal() {
      var auth = Auth.get();
      var others = ORDER.filter(function (x) {
        return x !== p.id;
      })
        .map(function (x) {
          return PROMPTS[x];
        })
        .filter(Boolean);

      host.innerHTML =
        '<div class="prompt-head">' +
        "<div><h1>" +
        esc(p.emoji + " " + p.title) +
        "</h1>" +
        '<p class="sub">' +
        esc(p.tools + " · " + p.ratio + " · 무료") +
        "</p></div>" +
        '<div class="prompt-actions">' +
        '<button class="btn btn-primary btn-sm" id="copyBtn" type="button">📋 프롬프트 한 번에 복사</button>' +
        '<button class="btn btn-ghost btn-sm" id="saveBtn" type="button">💾 .txt 파일로 저장</button>' +
        "</div></div>" +
        '<div class="prompt-box">' +
        '<div class="prompt-box-bar"><span class="dots"><i></i><i></i><i></i></span><span>' +
        esc(p.file) +
        "</span></div>" +
        '<pre class="prompt-text" id="promptText"></pre>' +
        "</div>" +
        '<div class="use-note"><b>쓰는 법</b> — 제미나이 또는 Google Flow에 사진 1장을 첨부하고, 위 프롬프트를 그대로 붙여넣으세요. 결과가 매번 조금씩 다르니 2~3번 돌려 가장 좋은 컷을 고르면 됩니다.</div>' +
        (auth
          ? '<div class="auth-line"><span>' +
            esc(auth.email) +
            " · 이 브라우저에서는 다시 입력하지 않아도 열립니다.</span>" +
            '<button type="button" id="resetAuth">다른 이메일로 받기</button></div>'
          : "") +
        '<div class="other-prompts"><h2>다른 무료 프롬프트</h2><div class="mini-list">' +
        others.map(miniCardHTML).join("") +
        "</div></div>" +
        '<p style="margin-top:26px;font-size:13px"><a href="detail.html?id=' +
        encodeURIComponent(p.id) +
        '" style="color:var(--muted);text-decoration:underline;text-underline-offset:3px">' +
        "설명·비포/애프터 다시 보기</a></p>";

      var pre = $("#promptText");
      pre.textContent = p.prompt;

      $("#copyBtn").addEventListener("click", function () {
        copyText(p.prompt).then(
          function () {
            toast("복사 완료! 제미나이에 붙여넣으세요");
          },
          function () {
            toast("복사가 막혔어요. 프롬프트를 길게 눌러 선택해 주세요");
            var range = document.createRange();
            range.selectNodeContents(pre);
            var sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(range);
          }
        );
      });

      $("#saveBtn").addEventListener("click", function () {
        downloadTxt(p.file, p.title + "\n\n" + p.prompt + "\n\n— 모아픽(Moapick) 무료 프롬프트");
        toast("텍스트 파일로 저장했어요");
      });

      var reset = $("#resetAuth");
      if (reset) {
        reset.addEventListener("click", function () {
          Auth.clear();
          renderGate();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }

      observeReveal(host);
    }

    if (Auth.get()) {
      renderReveal();
    } else {
      renderGate();
    }
  }

  /* ------------------------------------------------------------ chrome */
  function initChrome() {
    var header = $(".site-header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-stuck", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* 브릿지 배너 링크: config에 URL이 있으면 연결, 없으면 준비 중 */
    var bridges = $$("[data-tool-link]");
    bridges.forEach(function (el) {
      if (CFG.TOOL_URL) {
        el.href = CFG.TOOL_URL;
        el.target = "_blank";
        el.rel = "noopener";
      } else {
        el.setAttribute("aria-disabled", "true");
        el.dataset.disabled = "true";
        var status = $(".bridge-status");
        if (status) status.textContent = "모아픽 툴 · 준비 중";
        el.addEventListener("click", function (e) {
          e.preventDefault();
          toast("모아픽 툴은 준비 중이에요. 프롬프트는 지금 바로 받을 수 있어요");
        });
      }
    });

    var year = $("#year");
    if (year) year.textContent = new Date().getFullYear();

    /* 개인정보처리방침 문의처 */
    var contact = $("#contactEmail");
    if (contact) {
      if (CFG.CONTACT_EMAIL) {
        contact.textContent = CFG.CONTACT_EMAIL;
        contact.href = "mailto:" + CFG.CONTACT_EMAIL;
      } else {
        contact.style.display = "none";
        var fallback = $("#contactFallback");
        if (fallback) fallback.style.display = "inline";
      }
    }
  }

  function observeReveal(root) {
    var els = $$(".reveal", root).filter(function (el) {
      return !el.classList.contains("is-in");
    });
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---------------------------------------------------------------- boot */
  function boot() {
    initChrome();
    bindModal();

    if ($("#cardGrid")) renderCardGrid($("#cardGrid"));
    if ($("#detailRoot")) initDetail();
    if ($("#promptRoot")) initPromptPage();

    /* 대기 중인 리드 재전송 (조용히) */
    flushPendingLeads();

    observeReveal(document);

    /* config가 비어 있으면 콘솔에 한 번 알려 줍니다. */
    if (!isTransportConfigured()) {
      console.info(
        "[모아픽] SUPABASE_URL / SUPABASE_ANON_KEY가 비어 있어 데모 모드로 동작합니다. " +
          "실배포 전 assets/config.js를 채우고 supabase-setup.sql을 실행하세요."
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* 테스트/디버깅용 (콘솔에서 확인) */
  window.Moapick = {
    auth: Auth,
    submitLead: function (email, id) {
      return submitLead(email, PROMPTS[id]);
    },
    config: CFG,
    isSupabaseConfigured: isSupabaseConfigured,
    isTransportConfigured: isTransportConfigured,
    openModal: openModal,
  };
})();
