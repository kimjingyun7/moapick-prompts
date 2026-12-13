/* =========================================================================
   모아픽 · Moapick — 공개 설정
   -------------------------------------------------------------------------
   이 파일만 고치면 배포 환경이 바뀝니다. (빌드 도구 없음)

   1) SUPABASE_URL / SUPABASE_ANON_KEY
      - Supabase 프로젝트 > Settings > API 에서 복사해 넣으세요.
      - 반드시 anon(또는 publishable) 키만 사용하세요.
        * service_role 키는 절대 브라우저 코드에 넣지 마세요. (전체 DB 접근 권한)
      - 비어 있으면 "데모 모드"로 동작합니다:
        이메일을 브라우저 localStorage에만 기록하고, 화면은 정상적으로 열립니다.
        => 실제 배포 전에는 반드시 두 값을 채우세요. (리드가 서버에 쌓이지 않습니다.)
      - 테이블/정책은 supabase-setup.sql 을 SQL Editor에서 한 번 실행하면 됩니다.

   2) TOOL_URL
      - 하단 브릿지 배너("모아픽 11종 컷 + 860px 상세페이지 툴") 링크.
      - 비어 있으면 배너에 "모아픽 툴 · 준비 중"으로 표시됩니다.

   3) CONTACT_EMAIL
      - 개인정보처리방침의 문의처. 비어 있으면 안내 문구로 대체됩니다.
   ========================================================================= */
window.MOAPICK_CONFIG = {
  /* 리드 저장 경로: "supabase" (기본) 또는 "gas" */
  LEADS_TRANSPORT: "supabase",

  SUPABASE_URL: "https://jmqhcvlutbibxxagpkxt.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_NOLXQj3bzPZGLbd0Xcu9zw_sW_BDlX0",
  LEADS_TABLE: "leads",

  /* LEADS_TRANSPORT: "gas" 로 바꿀 때만 사용 (Google Apps Script 웹앱 URL) */
  SUBMIT_ENDPOINT: "",

  TOOL_URL: "", // 예: "https://kimjingyun7.github.io/ai-fashion-md/" (모아픽 툴 배포 후)
  CONTACT_EMAIL: "", // 예: "help@example.com"
};
