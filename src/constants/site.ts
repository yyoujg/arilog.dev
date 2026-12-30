export const SITE = {
  name: "Ari.dev",
  title: "Ari.dev",
  description:
    "프론트엔드 개발자 아리의 작업 기록. 숙박 예약과 결제, 호텔 운영 화면을 만들며 겪은 문제와 해결 과정을 기록합니다.",
  url: "https://arilog.dev",
  author: "Ari",
  email: "andn1026@gmail.com",
  github: "https://github.com/yyoujg",
} as const;

export const FEATURED_PROJECTS = {
  company: [
    "multitenant-booking-saas",
    "ops-backoffice-concurrency",
    "design-system",
  ],
  personal: ["moneytermi", "fqa"],
} as const;

// 홈에 보여 줄 글. 순서대로 표시한다.
export const FEATURED_POSTS = [
  "posts/payment-booking-consistency",
  "posts/design-system-css-cascade-source",
  "posts/cls-skeleton-box-mismatch",
] as const;

export const PROJECT_QUESTIONS: Readonly<
  Record<string, readonly [string, string]>
> = {
  "multitenant-booking-saas": [
    "예약 · 결제",
    "승인은 됐는데 예약이 안 됐다면?",
  ],
  "ops-backoffice-concurrency": [
    "동시 수정",
    "혼자 수정했는데 왜 두\u00a0번째 저장이 안 될까?",
  ],
  "design-system": [
    "공통 컴포넌트",
    "공통 스타일을 추가하자 왜 큰 화면에서만 깨졌을까?",
  ],
  "b2c-legacy-refactor": [
    "웹뷰 인증",
    "앱과 웹의 로그인 상태가 다르면 어떻게 맞출까?",
  ],
  "b2c-renewal-membership": [
    "멤버십",
    "기업회원 자격이 끝나는 날은 어디서 정할까?",
  ],
  "booking-calendar-timezone": [
    "날짜 계산",
    "체크아웃하는 날도 객실이 비어 있어야 할까?",
  ],
  "crs-admin-inventory-redesign": [
    "상품 조회",
    "호텔을 고르기 전에 객실부터 찾을 수 있을까?",
  ],
  "ops-admin-standalone": [
    "운영 정책",
    "예약 조건이 달라지면 어떤 입력란을 보여 줄까?",
  ],
  "portal-admin-migration": [
    "화면 이관",
    "운영 앱 여섯 개가 공유할 코드는 어디에 둘까?",
  ],
  "voucher-policy-schema": [
    "할인 조건",
    "이 바우처가 결제 화면에 보이는 이유는 뭘까?",
  ],
};
