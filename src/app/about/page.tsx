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
  "안녕하세요. 프론트엔드 개발자 아리입니다. 2023년 5월부터 React와 Next.js로 숙박·레저 예약 서비스와 호텔 운영 시스템을 개발하고 있습니다.",
  "예약하는 고객의 화면과 그 예약을 관리하는 운영자의 화면을 모두 맡았습니다. 기획에 정해지지 않은 동작이 있으면 대안을 제안해 정하고, 저장 오류는 다시 일어나는 조건을 찾아 백엔드 개발자에게 전달합니다.",
  "결제나 저장이 중간에 실패해도 무엇이 처리됐고 무엇이 남았는지 화면만 보고 알 수 있게 만드는 일을 중요하게 생각합니다.",
];

const STRENGTHS = [
  {
    label: "결과를 알 수 없는 상황까지 챙기는 예외 처리",
    value:
      "결제 응답이 끊기면 다시 결제하지 않고 예약 상태를 최대 두 번 조회합니다. 그래도 알 수 없으면 예약 내역을 확인하도록 안내합니다.",
    href: "/projects/multitenant-booking-saas",
  },
  {
    label: "증상보다 원인을 먼저 찾는 문제 해결",
    value:
      "연달아 저장하면 두 번째 요청이 거절되는 원인이 조회와 저장 응답의 시각 단위 차이임을 찾았습니다. 백엔드에 전달해 단위를 통일했습니다.",
    href: "/projects/ops-backoffice-concurrency",
  },
  {
    label: "복잡한 운영 정책을 화면으로 옮기는 구현",
    value:
      "호텔 운영 어드민의 프론트엔드를 혼자 맡아 화면 30개 이상을 만들었습니다. 선택한 정책에 필요한 입력란만 보이도록 했습니다.",
    href: "/projects/ops-admin-standalone",
  },
  {
    label: "AI가 만든 화면을 브라우저에서 확인하는 검수",
    value:
      "빌드가 통과해도 화면을 직접 열어 모양과 콘솔 오류를 봅니다. AI에게는 확인하지 못한 항목을 따로 적게 합니다.",
    href: "/blog/posts/ai-cannot-see-the-render",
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
    label: "FQA · BlogKit 적용",
    value: "시나리오 통과 2개 → 5개",
    detail:
      "직접 운영하는 썸네일 도구에서 쓴 문구가 사라지는 문제 등 결함 3건을 고친 뒤 같은 시나리오 5개를 다시 실행했습니다.",
    href: "/projects/fqa",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-xl font-bold tracking-tight">{children}</h2>;
}

export default function AboutPage() {
  return (
    <Container className="py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        프론트엔드 개발자 아리
      </h1>

      <div className="mt-10 space-y-12">
        <section>
          <SectionTitle>예약 서비스와 호텔 운영 화면을 만듭니다</SectionTitle>
          <div className="space-y-4">
            {INTRO.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed break-keep">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle>핵심 강점</SectionTitle>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {STRENGTHS.map((item) => (
              <div
                key={item.label}
                className="border-border rounded-lg border p-4"
              >
                <dt className="font-semibold break-keep">{item.label}</dt>
                <dd className="text-muted-foreground mt-2 text-sm leading-relaxed break-keep">
                  {item.value}
                  <Link
                    className="mt-3 block underline underline-offset-4"
                    href={item.href}
                  >
                    자세히 보기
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
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed break-keep">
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
