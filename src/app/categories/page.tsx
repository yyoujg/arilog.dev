import type { Metadata } from "next";
import Link from "next/link";

import { getAllCategories } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";

export const metadata: Metadata = buildMetadata({
  title: "분야별 글",
  description:
    "트러블슈팅, CI/CD, 디자인 시스템 등 분야별로 글을 찾을 수 있습니다.",
  path: "/categories",
});

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <Container className="py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">분야별 글</h1>
      <p className="text-muted-foreground mt-3">
        글은 한 분야에만 들어 있습니다. 숫자는 글의 개수입니다.
      </p>
      <ul className="mt-8 flex flex-wrap gap-3">
        {categories.map((c) => (
          <li key={c.name}>
            <Link
              href={`/categories/${encodeURIComponent(c.name)}`}
              className="border-border hover:bg-muted flex items-center gap-2 rounded-lg border px-4 py-2"
            >
              <span className="font-semibold">{c.name}</span>
              <span className="text-muted-foreground text-sm">{c.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
