import type { Metadata } from "next";
import Link from "next/link";

import { SITE } from "@/constants/site";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button-variants";

export const metadata: Metadata = buildMetadata({
  title: "의견 보내기",
  description:
    "글에서 발견한 오류나 다른 해결 방법을 아리에게 메일로 알려 주세요.",
  path: "/guestbook",
});

export default function GuestbookPage() {
  return (
    <Container className="py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">의견 보내기</h1>
      <p className="mt-5 max-w-xl leading-relaxed break-keep">
        글에서 틀린 내용을 찾았거나 같은 문제를 다르게 해결했다면 알려 주세요.
        글 주소와 사용한 환경을 함께 적어 주시면 확인하기 쉽습니다. 짧은 인사도
        반갑습니다.
      </p>
      <p className="text-muted-foreground mt-3 max-w-xl leading-relaxed break-keep">
        버튼을 누르면 메일 앱이 열립니다. 보내 주신 내용은 사이트에 공개되지
        않습니다.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          className={buttonVariants()}
          href={`mailto:${SITE.email}?subject=${encodeURIComponent("[Ari.dev] 글을 읽고 남기는 의견")}`}
        >
          메일로 의견 보내기
        </a>
        <Link className={buttonVariants({ variant: "outline" })} href="/blog">
          블로그 글 찾기
        </Link>
      </div>
    </Container>
  );
}
