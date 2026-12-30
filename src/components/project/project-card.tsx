import Link from "next/link";
import Image from "next/image";
import { ExternalLinkIcon } from "lucide-react";

import { PROJECT_QUESTIONS } from "@/constants/site";
import type { ProjectMeta } from "@/types/project";
import { buttonVariants } from "@/components/ui/button-variants";
import { Badge } from "@/components/ui/badge";
import { GithubIcon } from "@/components/common/brand-icons";

// 전체 스택은 상세 화면에 있다. 카드에서는 앞의 세 개만 보여 준다.
const STACK_LIMIT = 3;

export function ProjectCard({
  project,
  priority = false,
}: {
  project: ProjectMeta;
  // first-fold(홈 featured 첫 카드)에서만 true. LCP 요소를 즉시 로드한다.
  priority?: boolean;
}) {
  const question =
    project.category === "company"
      ? PROJECT_QUESTIONS[project.slug]
      : undefined;
  const hiddenStack = project.stack.length - STACK_LIMIT;
  return (
    <article className="border-border bg-card group flex flex-col overflow-hidden rounded-xl border">
      <Link href={`/projects/${project.slug}`} className="block">
        {question ? (
          <div className="bg-muted/70 flex flex-col gap-2 border-b p-5 md:min-h-32 md:justify-between">
            <span className="text-muted-foreground text-xs">{question[0]}</span>
            <p className="text-lg leading-snug font-semibold tracking-tight text-balance break-keep">
              {question[1]}
            </p>
          </div>
        ) : (
          <div className="bg-muted relative aspect-[16/9] overflow-hidden">
            <Image
              src={project.thumbnail}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
              className="object-cover transition-transform group-hover:scale-105"
              // Next 16은 next/image의 priority를 deprecated. above-the-fold LCP는
              // loading="eager" + fetchPriority="high"로 즉시·우선 로드한다.
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
            />
          </div>
        )}
        <div className="p-5">
          <p className="text-muted-foreground text-xs">{project.period}</p>
          <h2 className="group-hover:text-primary mt-1 text-lg font-semibold tracking-tight break-keep transition-colors">
            {project.title}
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed break-keep">
            {project.summary}
          </p>
        </div>
      </Link>

      <div className="mt-auto flex flex-col gap-4 px-5 pb-5">
        <ul className="flex flex-wrap items-center gap-1.5">
          {project.stack.slice(0, STACK_LIMIT).map((s) => (
            <li key={s}>
              <Badge variant="outline">{s}</Badge>
            </li>
          ))}
          {hiddenStack > 0 && (
            <li className="text-muted-foreground px-1 py-0.5 text-xs">
              외 {hiddenStack}개
            </li>
          )}
        </ul>
        {(project.github || project.demo) && (
          <div className="flex gap-2">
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
      </div>
    </article>
  );
}
