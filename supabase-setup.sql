-- =========================================================================
-- 모아픽 · Moapick — Supabase 리드 수집 테이블
-- -------------------------------------------------------------------------
-- 실행 방법
--   1. Supabase 프로젝트 > SQL Editor > New query
--   2. 이 파일 전체를 붙여넣고 Run
--   3. Settings > API 에서 Project URL 과 anon(publishable) 키를 복사해
--      assets/config.js 의 SUPABASE_URL / SUPABASE_ANON_KEY 에 넣기
--
-- 설계 원칙
--   - 브라우저(anon)는 INSERT 만 할 수 있습니다. SELECT 는 막습니다.
--     => 방문자가 다른 사람의 이메일을 읽어 갈 수 없습니다.
--   - 이메일 확인은 Supabase 대시보드(Table Editor)에서 하거나,
--     service_role 키를 쓰는 서버/스크립트에서만 가능합니다.
--   - service_role 키는 절대 프론트엔드 코드에 넣지 마세요.
-- =========================================================================

create extension if not exists pgcrypto;

-- 1) 테이블 ---------------------------------------------------------------
create table if not exists public.leads (
  id               uuid primary key default gen_random_uuid(),
  email            text        not null,
  prompt_id        text        not null,
  prompt_title     text,
  marketing_agreed boolean     not null default true,
  source           text        default 'threads',
  created_at       timestamptz not null default now(),
  constraint leads_email_shape check (
    position('@' in email) > 1
    and length(email) <= 254
  )
);

comment on table public.leads is '모아픽 무료 프롬프트 이메일 리드';
comment on column public.leads.source is '유입 경로 (utm_source 또는 ref, 기본 threads)';
comment on column public.leads.marketing_agreed is '무료 툴·업데이트 안내 수신 동의';

-- 2) 인덱스 ---------------------------------------------------------------
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_email_idx on public.leads (lower(email));
create index if not exists leads_prompt_idx on public.leads (prompt_id);

-- 3) RLS ------------------------------------------------------------------
alter table public.leads enable row level security;

-- 익명 사용자는 INSERT 만 가능 (SELECT 정책은 만들지 않음 = 읽기 차단)
drop policy if exists "Allow anon insert" on public.leads;
create policy "Allow anon insert"
  on public.leads
  for insert
  to anon
  with check (true);

-- 4) 권한 ----------------------------------------------------------------
-- 실수로 열려 있을 수 있는 읽기 권한을 회수하고, INSERT 만 남깁니다.
revoke all on table public.leads from anon;
revoke all on table public.leads from authenticated;
grant insert on table public.leads to anon;

-- =========================================================================
-- 확인용 (선택)
--   select count(*) from public.leads;
--   — 위 쿼리는 SQL Editor(= postgres/service_role)에서만 됩니다.
--   — 브라우저에서 anon 키로 GET 하면 빈 배열 또는 401 이 정상입니다.
--
-- 리드 내려받기 (선택, SQL Editor)
--   select created_at, email, prompt_title, source
--   from public.leads
--   order by created_at desc;
-- =========================================================================
