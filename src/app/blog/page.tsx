import type { Metadata } from "next";
import Link from "next/link";

import { getAllPosts, getAllCategories } from "@/lib/mdx";
import { BLOG_DESCRIPTION, POSTS_PER_PAGE } from "@/constants/blog";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { PostCard } from "@/components/blog/post-card";
import { CategoryFilter } from "@/components/blog/category-filter";
import { Pagination } from "@/components/blog/pagination";

export const metadata: Metadata = buildMetadata({
  title: "기술 블로그",
  description: BLOG_DESCRIPTION,
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const pagePosts = posts.slice(0, POSTS_PER_PAGE);

  return (
    <Container className="py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">기술 블로그</h1>
      <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed break-keep">
        {BLOG_DESCRIPTION}
      </p>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        <Link className="py-1 underline underline-offset-4" href="/categories">
          분야별로 보기
        </Link>
        <Link className="py-1 underline underline-offset-4" href="/tags">
          태그별로 보기
        </Link>
        <a className="py-1 underline underline-offset-4" href="/rss.xml">
          새 글 구독(RSS)
        </a>
      </div>
      <div className="mt-6">
        <CategoryFilter categories={categories} />
      </div>
      <div className="mt-8">
        {pagePosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
      <Pagination currentPage={1} totalPages={totalPages} />
    </Container>
  );
}
