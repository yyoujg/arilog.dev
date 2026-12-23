import type { ProjectMeta } from "@/types/project";
import { ProjectCard } from "@/components/project/project-card";

export function FeaturedProjects({ projects }: { projects: ProjectMeta[] }) {
  const company = projects.filter((p) => p.category === "company");
  const personal = projects.filter((p) => p.category === "personal");
  return (
    <div className="mt-4 space-y-7 sm:mt-6">
      {company.length > 0 && (
        <div
          role="group"
          aria-label="회사 프로젝트"
          className="grid gap-6 md:grid-cols-3"
        >
          {company.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
      {personal.length > 0 && (
        <div
          role="group"
          aria-label="개인 프로젝트"
          className="grid gap-6 sm:grid-cols-2"
        >
          {personal.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
