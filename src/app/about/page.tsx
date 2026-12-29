import type { Metadata } from "next";
import Link from "next/link";

import { RESUME } from "@/constants/resume";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { Timeline } from "@/components/about/timeline";

export const metadata: Metadata = buildMetadata({
  title: "소개",
  description: RESUME.summary,
  path: "/about",
});

const INTRO = [
  "2023년 5월부터 숙박 예약과 결제, 호텔 운영 화면을 개발해 온 아리입니다. 예약하는 고객과 그 예약을 관리하는 운영자 양쪽의 화면을 맡았습니다.",
  "고객에게는 결제가 끝났는지가 중요하고, 운영자에게는 여러 객실 중 어느 객실이 저장되지 않았는지가 중요합니다. 그래서 오류 문구를 정하기 전에 서버가 어디까지 처리했는지, 화면에서 무엇을 다시 확인할 수 있는지부터 살핍니다.",
];

const STRENGTHS = [
  {
    label: "결제 응답이 오지 않을 때",
    value:
      "결제를 다시 요청하지 않고 상태만 최대 두 번 조회합니다. 결과를 확정할 수 없다면 예약 내역을 확인하도록 안내합니다.",
    href: "/projects/multitenant-booking-saas",
  },
  {
    label: "같은 객실을 연달아 저장할 때",
    value:
      "두 번째 저장이 실패하는 상황을 재현했습니다. 조회 응답은 초, 저장 응답은 마이크로초 단위로 수정 시각을 보내는 것이 원인이었습니다. 백엔드에 전달해 두 응답의 단위를 통일했습니다.",
    href: "/projects/ops-backoffice-concurrency",
  },
  {
    label: "번들 크기가 지나치게 작을 때",
    value:
      "크기 검사에서 실제 컴포넌트가 불러오는 코드가 빠져 있었습니다. 진입 파일뿐 아니라 의존 코드도 함께 재도록 바꿨습니다.",
    href: "/blog/posts/size-limit-bundle-measurement-gap",
  },
];

const METRICS = [
  {
    label: "예약 화면 · 개발망 데스크톱",
    value: "화면 밀림 0.440 → 0.074",
    detail:
      "레저 상세 화면의 로딩 영역을 실제 갤러리 크기에 맞췄습니다. 변경 전후 각 3회 측정한 CLS 중앙값입니다.",
    href: "/blog/posts/cls-skeleton-box-mismatch",
  },
  {
    label: "머니터미 · 모바일 모의 환경",
    value: "탭 키 입력 37회 → 0회",
    detail:
      "코스를 열 때 현재 학습 단계로 초점을 옮겼습니다. 이미 다른 곳에 초점이 있다면 그대로 둡니다.",
    href: "/projects/moneytermi",
  },
  {
    label: "FQA · 예약 데모",
    value: "시나리오 통과 1개 → 6개",
    detail:
      "데모에 넣은 결함 8개를 고친 뒤 같은 시나리오를 다시 실행했습니다. 재제출과 새로고침 후 결제 요청 횟수도 확인했습니다.",
    href: "/projects/fqa",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-xl font-bold tracking-tight">{children}</h2>;
}

export default function AboutPage() {
  return (
    <Container className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        프론트엔드 개발자 아리
      </h1>

      <div className="mt-10 space-y-12">
        <section>
          <SectionTitle>예약 서비스와 운영 도구를 만듭니다</SectionTitle>
          <div className="space-y-4">
            {INTRO.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle>문제를 발견한 순간</SectionTitle>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STRENGTHS.map((item) => (
              <div
                key={item.label}
                className="border-border rounded-lg border p-4"
              >
                <dt className="text-sm font-semibold">{item.label}</dt>
                <dd className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {item.value}
                  <Link
                    className="mt-3 block underline underline-offset-4"
                    href={item.href}
                  >
                    해결 과정 보기
                    <span className="sr-only">: {item.label}</span>
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <SectionTitle>수정 전후를 비교한 기록</SectionTitle>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="border-border rounded-lg border p-4"
              >
                <dt className="text-muted-foreground text-sm">
                  {metric.label}
                </dt>
                <dd className="mt-1">
                  <Link
                    className="font-semibold underline underline-offset-4"
                    href={metric.href}
                  >
                    {metric.value}
                  </Link>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {metric.detail}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <SectionTitle>경력</SectionTitle>
          <Timeline items={RESUME.experience} />
          <Link
            href="/resume"
            className="text-muted-foreground hover:text-foreground mt-2 inline-block text-sm underline underline-offset-4 transition-colors"
          >
            프로젝트별 담당 업무 보기 →
          </Link>
        </section>
      </div>
    </Container>
  );
}
