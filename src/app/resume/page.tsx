import type { Metadata } from "next";
import Link from "next/link";

import { RESUME } from "@/constants/resume";
import { SITE } from "@/constants/site";
import { getAllProjects } from "@/lib/projects";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { ResumePrintButton } from "@/components/resume/resume-print-button";

export const metadata: Metadata = buildMetadata({
  title: "이력서",
  description: RESUME.summary,
  path: "/resume",
});

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-border mb-5 border-b pb-2 text-xl font-bold tracking-tight">
      {children}
    </h2>
  );
}

function ProjectList({
  projects,
}: {
  projects: ReturnType<typeof getAllProjects>;
}) {
  return (
    <div className="space-y-6">
      {projects.map((p) => (
        <div key={p.slug} className="break-inside-avoid">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="font-bold">
              <Link href={`/projects/${p.slug}`} className="hover:underline">
                {p.title}
              </Link>
            </h3>
            <span className="text-muted-foreground text-sm">{p.period}</span>
          </div>
          <p className="text-muted-foreground text-sm">{p.role}</p>
          <p className="mt-1 text-sm leading-relaxed print:leading-5">
            {p.summary}
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <li key={s}>
                <Badge variant="outline">{s}</Badge>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function ResumePage() {
  const personalProjects = getAllProjects().filter(
    (p) => p.category === "personal",
  );

  const experienceGroups = RESUME.experience.reduce<
    { company: string; items: typeof RESUME.experience }[]
  >((groups, exp) => {
    const last = groups[groups.length - 1];
    if (last?.company === exp.company) {
      last.items.push(exp);
    } else {
      groups.push({ company: exp.company, items: [exp] });
    }
    return groups;
  }, []);

  return (
    <Container className="resume-root max-w-4xl py-8 md:py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{RESUME.name}</h1>
          <p className="text-muted-foreground mt-1">{RESUME.title}</p>
          <p className="mt-3 max-w-prose break-keep">{RESUME.summary}</p>
          <div className="text-muted-foreground mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <a href={`mailto:${SITE.email}`} className="hover:text-foreground">
              {SITE.email}
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              {SITE.github.replace(/^https?:\/\//, "")}
            </a>
          </div>
        </div>
        <ResumePrintButton />
      </header>

      <div className="mt-12 space-y-14">
        <section>
          <SectionTitle>기술 스택</SectionTitle>
          <dl className="space-y-2">
            {RESUME.skills.map((group) => (
              <div
                key={group.category}
                className="flex flex-col gap-1 sm:flex-row"
              >
                <dt className="text-muted-foreground w-28 shrink-0 text-sm">
                  {group.category}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item} variant="muted">
                      {item}
                    </Badge>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <SectionTitle>경력</SectionTitle>
          <p className="text-muted-foreground mb-5 text-sm">
            2023년 5월부터 한 회사에서 맡은 프로젝트를 주요 업무부터 적었습니다.
            기간이 겹치는 업무는 함께 진행했습니다. 문제의 원인과 해결 과정은{" "}
            <Link href="/projects" className="underline underline-offset-4">
              프로젝트
            </Link>
            에 자세히 적었습니다.
          </p>
          <div className="space-y-8">
            {experienceGroups.map((group, gi) => (
              <div key={gi}>
                <h3 className="break-after-avoid font-bold">{group.company}</h3>
                <div className="border-border mt-4 space-y-6 border-l pl-5">
                  {group.items.map((exp, i) => (
                    <div key={i} className="break-inside-avoid">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <p className="font-semibold print:text-sm">
                          {exp.role}
                        </p>
                        <span className="text-muted-foreground text-sm">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed print:space-y-1 print:leading-5">
                        {exp.description.map((d, j) => (
                          <li key={j} className="break-words break-keep">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle>개인 프로젝트</SectionTitle>
          <ProjectList projects={personalProjects} />
        </section>

        {RESUME.education.length > 0 && (
          <section>
            <SectionTitle>교육</SectionTitle>
            <div className="space-y-4">
              {RESUME.education.map((edu, i) => (
                <div
                  key={i}
                  className="flex break-inside-avoid flex-wrap items-baseline justify-between gap-x-3"
                >
                  <div>
                    <h3 className="font-bold">{edu.school}</h3>
                    <p className="text-muted-foreground text-sm">
                      {edu.degree}
                    </p>
                  </div>
                  <span className="text-muted-foreground text-sm">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {RESUME.certifications.length > 0 && (
          <section>
            <SectionTitle>자격증</SectionTitle>
            <ul className="space-y-2">
              {RESUME.certifications.map((cert, i) => (
                <li
                  key={i}
                  className="flex break-inside-avoid flex-wrap items-baseline justify-between gap-x-3"
                >
                  <span className="font-bold">
                    {cert.name}{" "}
                    <span className="text-muted-foreground font-normal">
                      · {cert.issuer}
                    </span>
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {cert.date}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Container>
  );
}
