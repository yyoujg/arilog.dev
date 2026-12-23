import type { Metadata } from "next";
import Link from "next/link";

import { SITE } from "@/constants/site";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button-variants";

export const metadata: Metadata = buildMetadata({
  title: "연락처",
  description:
    "프론트엔드 개발자 아리에게 채용이나 협업, 기술 글에 관해 연락하는 방법입니다.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold tracking-tight">연락처</h1>
      <p className="mt-5 max-w-xl leading-relaxed break-keep">
        채용이나 협업에 관한 이야기는 메일로 보내 주세요. 어떤 서비스에서 어떤
        역할을 맡을 사람을 찾고 계신지 알려 주시면 도움이 됩니다.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a className={buttonVariants()} href={`mailto:${SITE.email}`}>
          아리에게 메일 쓰기
        </a>
        <a
          className={buttonVariants({ variant: "outline" })}
          href={SITE.github}
        >
          GitHub 프로필
        </a>
      </div>
      <section className="border-border mt-12 max-w-xl border-t pt-8">
        <h2 className="text-lg font-semibold">어떤 일을 맡았는지 궁금하다면</h2>
        <p className="text-muted-foreground mt-3 leading-relaxed">
          <Link className="underline underline-offset-4" href="/resume">
            이력서
          </Link>
          에는 프로젝트마다 맡은 일을,{" "}
          <Link className="underline underline-offset-4" href="/projects">
            프로젝트 상세
          </Link>
          에는 문제를 재현하고 해결한 과정을 정리했습니다.
        </p>
      </section>
    </Container>
  );
}
