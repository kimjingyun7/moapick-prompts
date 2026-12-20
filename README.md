# 모아픽 · Moapick — 무료 프롬프트 허브

1인 의류 셀러를 위한 **무료 상세페이지 AI 프롬프트 배포 사이트**.
빌드 도구 없음. 폴더째 GitHub Pages / Vercel / Netlify 어디든 올리면 끝납니다.

```
seller-prompt-hub/
├── index.html            메인 (히어로 · 3단계 · 프롬프트 카드 · 브릿지 배너)
├── detail.html           상세 (비포/애프터 · 넣는 것/나오는 것 · 한계 · FAQ)
├── prompt.html           이메일 게이트 통과 후 프롬프트 원문 · 복사 · .txt 저장
├── privacy.html          개인정보처리방침
├── supabase-setup.sql    leads 테이블 + RLS (anon INSERT만 허용)
├── assets/
│   ├── config.js         ★ 배포 전 채워야 하는 파일 (Supabase URL/키 등)
│   ├── data.js           프롬프트 5종 (제목·요약·비포/애프터·본문)
│   ├── app.js            게이트·저장·렌더링 전부
│   ├── style.css         디자인
│   ├── favicon.svg
│   ├── before-fabric.jpg / after-fabric.jpg      원단·디테일 4컷
│   ├── before-ghost.jpg  / after-ghost.jpg       고스트 마네킹
│   ├── before-flatlay.jpg/ after-flatlay.jpg     코디 플랫레이
│   ├── before-video.jpg  / after-video-photo.jpg / after-video.mp4   누끼→착용 영상
│   └── before-bag.jpg    / after-bag.jpg / card-bag.jpg / after-bag-reel.mp4   가방 실사 연출컷·숏츠 영상
└── README.md
```

---

## 1. 로컬에서 보기

```bash
cd seller-prompt-hub
python3 -m http.server 8080
# http://localhost:8080
```

`file://`로 열어도 화면은 뜨지만, 클립보드 복사는 `http://`에서만 안정적으로 동작합니다.

## 2. Supabase 연결 (배포 전 필수)
1. https://supabase.com 에서 프로젝트 생성 (무료 플랜으로 충분)
2. **SQL Editor → New query** 에 `supabase-setup.sql` 전체를 붙여넣고 **Run**
3. **Settings → API** 에서 두 값을 복사
   - `Project URL` → `SUPABASE_URL`
   - `anon` / `publishable` 키 → `SUPABASE_ANON_KEY`
4. `assets/config.js` 를 열어 두 값을 채우기

```js
window.MOAPICK_CONFIG = {
  LEADS_TRANSPORT: "supabase",
  SUPABASE_URL: "https://xxxxxxxx.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOi...",
  ...
};
```

> ⚠️ `service_role` 키는 절대 넣지 마세요. 전체 DB 권한입니다. 프론트엔드는 anon 키만 씁니다.
> anon 키가 비어 있으면 **데모 모드**로 동작합니다: 이메일은 브라우저 localStorage에만 남고 사이트는 정상적으로 열립니다.
> 실제 방문자 리드를 모으려면 반드시 위 두 값을 채우세요.

### 저장되는 값

`POST {SUPABASE_URL}/rest/v1/leads`

```json
{
  "email": "seller@example.com",
  "prompt_id": "fabric-4cut",
  "prompt_title": "원단·디테일 4컷 프롬프트",
  "marketing_agreed": true,
  "source": "threads"
}
```

- `source` 는 `?utm_source=` → `?ref=` → 기본값 `threads` 순서로 들어갑니다.
  스레드 글마다 `?utm_source=threads_fabric` 처럼 다르게 달면 유입을 구분할 수 있습니다.
- 전송 실패 시 리드는 브라우저 대기열에 보관되고, 다음 방문 때 조용히 재전송됩니다.
  (사용자는 실패해도 프롬프트를 바로 받습니다.)

### 나중에 Google Apps Script로 바꾸려면

`assets/app.js` 의 `Transports` 객체에 두 어댑터가 나란히 들어 있습니다. 프론트엔드 코드는 건드리지 않고
`config.js` 만 이렇게 바꾸면 됩니다.

```js
LEADS_TRANSPORT: "gas",
SUBMIT_ENDPOINT: "https://script.google.com/macros/s/xxxx/exec",
```

payload 필드(`email`, `prompt_id`, `prompt_title`, `marketing_agreed`, `source`)는 동일하게 전송됩니다.

## 3. 배포
**GitHub Pages**
```bash
cd seller-prompt-hub
git init && git add . && git commit -m "seller prompt hub"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
# GitHub → Settings → Pages → Branch: main / root
```

**Vercel / Netlify**: 폴더를 드래그하거나 저장소를 연결하면 끝 (빌드 명령 없음, 출력 디렉터리 `.`).

## 4. 배포 후 확인 체크리스트

- [ ] `index.html` 카드 5장이 뜨고, 클릭 시 `detail.html?id=...` 로 이동
- [ ] 상세에서 비포/애프터 사진이 나오고, 모바일 하단에 고정 CTA가 보임
- [ ] CTA → 이메일 입력 → 동의 체크 → **프롬프트 바로 열기** → `prompt.html?id=...`로 이동
- [ ] 이메일 미입력 / 형식 오류 / 동의 미체크 시 안내 문구 표시
- [ ] 프롬프트 복사 → "복사 완료!" 토스트
- [ ] `.txt 파일로 저장` 동작
- [ ] 같은 브라우저에서 다른 프롬프트는 이메일 재입력 없이 열림
- [ ] Supabase **Table Editor → leads** 에 행이 쌓이는지 확인
- [ ] 브라우저에서 `{SUPABASE_URL}/rest/v1/leads?select=*` 를 anon 키로 열면 **빈 배열/401** (이메일 노출 없음)

## 5. 프롬프트 추가하기

`assets/data.js` 의 `window.MOAPICK_PROMPTS` 에 항목을 하나 더 넣고,
`window.MOAPICK_ORDER` 배열에 id를 추가하면 메인 카드·상세·프롬프트 페이지가 자동으로 생깁니다.

필수 필드: `id, emoji, title, cardSummary, badges, tools, ratio, hero, before, after,
beforeLabel, afterLabel, afterCaption, summaryLong, intro[], whatIn[], whatOut[],
steps[], limits[], faq[{q,a}], file, prompt`

선택 필드: `afterVideo` — 있으면 상세 페이지의 애프터 칸이 `<video>`(autoplay·loop·muted·controls·playsinline)로
재생됩니다. 없는 카드는 지금처럼 이미지로 나옵니다. 카드 목록의 대표 이미지는 `after`(포스터)를 그대로 쓰고,
카드 목록에서만 다른 크롭을 쓰고 싶으면 `cardImage`(예: `assets/card-bag.jpg`)를 지정하면 됩니다.
`afterVideoPosition`(예: `"50% 20%"`)을 넣으면 영상의 크롭 기준점(object-position)을 카드별로 조정합니다.
영상은 `-movflags +faststart`로 인코딩해 두면 첫 프레임이 빨리 뜹니다.
새 이미지·영상은 `assets/`에 넣고 상대 경로(`assets/...jpg`, `assets/...mp4`)로 적으면 됩니다.

> 메인 카드 그리드는 한 줄에 4열이고, 카드가 5장처럼 홀수면 마지막 줄 카드가 가운데로 정렬됩니다(1000px 이하 2열, 720px 이하 1열).

## 6. 남은 설정 (운영자)

- `TOOL_URL` : 하단 브릿지 배너(모아픽 11종 컷 + 860px 상세페이지 툴) 링크. 비어 있으면 "모아픽 툴 · 준비 중"으로 표시.
  모아픽 웹앱이 배포되면 `https://kimjingyun7.github.io/ai-fashion-md/` 처럼 한 줄만 채우면 됩니다.
- `CONTACT_EMAIL` : 개인정보처리방침 문의처. 비어 있으면 "사이트 운영 채널을 통해 문의" 문구로 대체.
- OG 이미지(`og:image`)는 지금 상대 경로입니다. 링크 미리보기를 제대로 띄우려면 배포 도메인의 **절대 URL**(`https://.../assets/after-flatlay.jpg`)로 바꿔 주세요.

## 7. 저작권·비식별 메모

- 사이트 어디에도 특정 브랜드·매장명·개인정보가 들어가지 않습니다. (브랜드는 `모아픽 / Moapick`만)
- 비포/애프터 사진은 제작자가 직접 생성·보유한 예시입니다. 다른 셀러의 사진을 예시로 쓰지 마세요.
- 생성 이미지의 상업적 사용 범위는 제미나이·Google Flow 각 도구의 약관을 따릅니다. 사이트에도 그 문구를 넣어 두었습니다.
