import type { Metadata } from "next";
import Link from "next/link";

import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = buildMetadata({
  title: "사용 도구",
  description:
    "예약 화면을 만들고 결제 요청, 화면 밀림, 접근성, 패키지 크기를 확인할 때 쓴 도구와 사례입니다.",
  path: "/uses",
});

const TOOLS = [
  [
    "Next.js · React · TypeScript",
    "예약 화면 구성",
    "시설 목록에서 고른 날짜와 인원, 객실 수를 서버에서 검증해 예약 화면의 초기값으로 넘겼습니다.",
    "/projects/multitenant-booking-saas",
  ],
  [
    "Playwright · axe-core",
    "브라우저 동작과 접근성",
    "예약 데모에서 새로고침 전후의 결제 요청을 세고, 이름이 없어 찾을 수 없던 닫기 버튼을 고친 뒤 버튼 이름으로 다시 조작했습니다.",
    "/projects/fqa",
  ],
  [
    "Lighthouse",
    "화면 밀림 원인 추적",
    "레저 상세 화면이 뜰 때 어디가 움직이는지 확인하고, 로딩 영역을 실제 갤러리 크기에 맞추기 전후로 같은 조건에서 비교했습니다.",
    "/blog/posts/cls-skeleton-box-mismatch",
  ],
  [
    "Storybook · tsup · size-limit",
    "공통 컴포넌트 배포",
    "컴포넌트의 상태별 화면을 확인하고 패키지를 빌드했습니다. 번들 크기를 잴 때는 진입 파일이 불러오는 코드도 포함했습니다.",
    "/projects/design-system",
  ],
  [
    "Supabase · PostgreSQL · Vitest",
    "학습 기록과 보상",
    "머니터미에서 퀴즈 점수와 미션 진행도를 서버에서 계산했습니다. 단위 테스트와 별도로 데이터베이스 세션 20개에서 같은 답안을 동시에 제출해 봤습니다.",
    "/projects/moneytermi",
  ],
  [
    "Node.js · ReadableStream · TextDecoder",
    "스트리밍 연결 복구",
    "한글이 바이트 중간에서 끊겨도 원문이 복원되는지, 연결이 끊겼을 때 마지막으로 받은 이벤트 다음부터 이어지는지 확인했습니다.",
    "/projects/sse-streaming",
  ],
] as const;

export default function UsesPage() {
  return (
    <Container className="py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">사용 도구</h1>
      <p className="text-muted-foreground mt-3">
        어떤 문제에 어떤 도구를 썼는지 사례별로 모았습니다.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {TOOLS.map(([tools, title, body, href]) => (
          <section key={title} className="border-border rounded-xl border p-5">
            <h2 className="font-semibold">
              <Link href={href} className="underline underline-offset-4">
                {title}
              </Link>
            </h2>
            <p className="text-muted-foreground mt-2 text-sm">{tools}</p>
            <p className="mt-3 text-sm leading-relaxed break-keep">{body}</p>
          </section>
        ))}
      </div>
    </Container>
  );
}
