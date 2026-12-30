import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ExternalLinkIcon } from "lucide-react";
import { notFound } from "next/navigation";

import {
  getAllProjects,
  getProjectBySlug,
  getProjectShowcase,
} from "@/lib/projects";
import { buildMetadata, techArticleLd } from "@/lib/seo";
import { buttonVariants } from "@/components/ui/button-variants";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { GithubIcon } from "@/components/common/brand-icons";
import { MdxRenderer } from "@/components/blog/mdx-renderer";
import { JsonLd } from "@/components/seo/json-ld";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    ogType: "article",
  });
}

export default async function ProjectPage(
  props: PageProps<"/projects/[slug]">,
) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { featured, remaining } = getProjectShowcase();
  const projects = [...featured, ...remaining];
  const next =
    projects[
      (projects.findIndex((p) => p.slug === slug) + 1) % projects.length
    ];

  return (
    <Container className="py-8 md:py-12">
      <JsonLd data={techArticleLd(project)} />
      <article className="mx-auto max-w-3xl">
        <header className="border-border mb-8 border-b pb-8">
          <p className="text-muted-foreground text-sm">{project.period}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          <p className="text-muted-foreground mt-3 text-lg">
            {project.summary}
          </p>
          <dl className="mt-4 text-sm">
            <div className="flex gap-2">
              <dt className="text-muted-foreground">역할</dt>
              <dd>{project.role}</dd>
            </div>
          </dl>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <li key={s}>
                <Badge variant="outline">{s}</Badge>
              </li>
            ))}
          </ul>
          {(project.github || project.demo) && (
            <div className="mt-5 flex gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  <GithubIcon className="size-4" /> GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  <ExternalLinkIcon className="size-4" /> 데모 보기
                </a>
              )}
            </div>
          )}
        </header>

        <div className="prose">
          <MdxRenderer source={project.content} />
        </div>

        <nav
          aria-label="다른 프로젝트"
          className="border-border mt-12 border-t pt-8"
        >
          <Link
            href={`/projects/${next.slug}`}
            className="border-border hover:bg-muted flex items-center justify-between gap-4 rounded-lg border p-4 transition-colors"
          >
            <span>
              <span className="text-muted-foreground text-sm">
                다음 프로젝트
              </span>
              <span className="mt-1 block font-semibold break-keep">
                {next.title}
              </span>
            </span>
            <ArrowRightIcon className="size-4 shrink-0" />
          </Link>
          <Link
            href="/projects"
            className="text-muted-foreground hover:text-foreground mt-3 inline-block py-2 text-sm underline underline-offset-4"
          >
            전체 프로젝트 보기
          </Link>
        </nav>
      </article>
    </Container>
  );
}
