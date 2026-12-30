import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { getAllPosts } from "@/lib/mdx";
import { getProjectShowcase } from "@/lib/projects";
import { RESUME } from "@/constants/resume";
import { FEATURED_POSTS, SITE } from "@/constants/site";
import { buildMetadata, personLd } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { Hero } from "@/components/home/hero";
import { PostCard } from "@/components/blog/post-card";
import { FeaturedProjects } from "@/components/project/featured-projects";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "프론트엔드 개발자 아리의 작업 기록",
  description: SITE.description,
  path: "/",
});

function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <Link
        href={href}
        className="text-muted-foreground hover:text-foreground -my-2 inline-flex items-center gap-1 py-2 text-sm"
      >
        <span className="sr-only">{title} </span>더 보기{" "}
        <ArrowRightIcon className="size-4" />
      </Link>
    </div>
  );
}

export default function HomePage() {
  const posts = getAllPosts();
  const featuredPosts = FEATURED_POSTS.flatMap(
    (slug) => posts.find((post) => post.slug === slug) ?? [],
  );
  const { featured } = getProjectShowcase();

  return (
    <Container>
      <JsonLd data={personLd()} />
      <Hero />

      {featured.length > 0 && (
        <section className="py-10 sm:py-12">
          <SectionHeader title="대표 프로젝트" href="/projects" />

          <FeaturedProjects projects={featured} />
        </section>
      )}

      {featuredPosts.length > 0 && (
        <section className="py-12">
          <SectionHeader title="주요 글" href="/blog" />
          <div className="mt-2">
            {featuredPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      <section className="py-12">
        <SectionHeader title="사용 기술" href="/uses" />
        <div className="mt-6 space-y-3">
          {RESUME.skills.map((group) => (
            <div
              key={group.category}
              className="flex flex-col gap-1 sm:flex-row"
            >
              <h3 className="text-muted-foreground w-28 shrink-0 text-sm">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge variant="muted">{item}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
