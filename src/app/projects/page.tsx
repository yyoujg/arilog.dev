import type { Metadata } from "next";

import { getAllStacks, getProjectShowcase } from "@/lib/projects";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { FeaturedProjects } from "@/components/project/featured-projects";
import { ProjectCard } from "@/components/project/project-card";
import { StackFilter } from "@/components/project/stack-filter";

export const metadata: Metadata = buildMetadata({
  title: "프로젝트",
  description:
    "호텔 예약과 결제, 운영 도구, 디자인 시스템을 만든 과정과 개인 프로젝트의 실험 결과를 모았습니다.",
  path: "/projects",
});

export default function ProjectsPage() {
  const { featured, remaining } = getProjectShowcase();
  const stacks = getAllStacks();
  const companyProjects = remaining.filter((p) => p.category === "company");
  const personalProjects = remaining.filter((p) => p.category === "personal");

  return (
    <Container className="py-7 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight">프로젝트</h1>
      <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed break-keep">
        예약·결제와 호텔 운영 화면에서 해결한 문제, 직접 만든 서비스의 검증
        결과를 정리했습니다.
      </p>
      <div className="mt-6">
        <StackFilter stacks={stacks} />
      </div>

      {featured.length > 0 && (
        <section className="mt-8 md:mt-10" aria-labelledby="featured-projects">
          <h2
            id="featured-projects"
            className="text-xl font-bold tracking-tight"
          >
            대표 프로젝트
          </h2>
          <FeaturedProjects projects={featured} />
        </section>
      )}
      {[
        { title: "그 외 회사 프로젝트", items: companyProjects },
        { title: "그 외 개인 프로젝트", items: personalProjects },
      ].map(
        ({ title, items }) =>
          items.length > 0 && (
            <section className="mt-12" key={title}>
              <h2 className="text-xl font-bold tracking-tight">{title}</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          ),
      )}
    </Container>
  );
}
