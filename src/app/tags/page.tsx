import type { Metadata } from "next";
import Link from "next/link";

import { getAllTags } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = buildMetadata({
  title: "태그별 글",
  description: "기술과 문제 유형을 태그로 나눠 글을 찾을 수 있습니다.",
  path: "/tags",
});

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <Container className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">태그별 글</h1>
      <p className="text-muted-foreground mt-3">
        사용한 기술이나 겪은 문제로 글을 찾을 수 있습니다. 숫자는 글의
        개수입니다.
      </p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t.name}>
            <Link
              href={`/tags/${encodeURIComponent(t.name)}`}
              className="bg-muted text-muted-foreground hover:text-foreground rounded-md px-3 py-1.5 text-sm transition-colors"
            >
              #{t.name}
              <span className="ml-1.5 text-xs opacity-70">{t.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
