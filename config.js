// ─────────────────────────────────────────────────────────────
// 설정 파일: 고칠 곳은 여기 한 군데입니다.
// ─────────────────────────────────────────────────────────────
window.STUDY_CONFIG = {
  // Supabase 프로젝트 화면의 Connect 버튼(또는 Settings > API Keys)에서 복사
  SUPABASE_URL: "https://qmnvcrfglajrjkgxpdmc.supabase.co",   // 예: "https://abcdefgh.supabase.co"
  SUPABASE_KEY: "sb_publishable_0Lqm4RUldPE5CHFnGrJbmg__ee-DMsg",   // Publishable key ("sb_publishable_..."로 시작). Secret key는 절대 넣지 않는다.

  MODE: "pilot",      // "pilot" = 파일럿, "main" = 본조사
  LANG: "en",
  SHORT: true,         // true = 조작 확인용 짧은 버전 (동의 → 과업 → AQ1 → MC → 종료). 본조사는 false
  MINUTES: "6",        // 안내문의 소요 시간(분)

  REWARD: "$1.20",         // 안내문에 들어갈 보상 금액. 예: "£1.50"  (비워 두면 "[amount]"로 보임)

  // Prolific에서 스터디를 만들 때 발급되는 주소. 비워 두면 Prolific으로 이동하지 않는다.
  PROLIFIC_COMPLETE_URL: "https://app.prolific.com/submissions/complete?cc=CY86Z58W",
  PROLIFIC_SCREENOUT_URL: "https://app.prolific.com/submissions/complete?cc=CC7RF0N7",
  PROLIFIC_NOCONSENT_URL: "https://app.prolific.com/submissions/complete?cc=C183WER0"
};
