"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ChevronDownIcon, SlidersHorizontalIcon } from "lucide-react";

import type { CountItem } from "@/types/post";
import { cn } from "@/lib/utils";

// 한 프로젝트에만 쓴 기술은 필터에서 뺀다(페이지 자체는 유지).
// 쿼리스트링이 아니라 /projects/stack/[stack] 정적 라우트로 이동하는 링크형 필터.
export function StackFilter({
  stacks,
  active,
}: {
  stacks: CountItem[];
  active?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const filterId = useId();
  return (
    <>
      <button
        type="button"
        className="border-border hover:bg-muted flex min-h-11 w-full items-center gap-2 rounded-xl border px-4 text-sm font-medium md:hidden"
        aria-expanded={expanded}
        aria-controls={filterId}
        onClick={() => setExpanded(!expanded)}
      >
        <SlidersHorizontalIcon aria-hidden="true" className="size-4" />
        기술 스택 필터
        <span className="text-muted-foreground ml-auto truncate">
          {active ?? "전체"}
        </span>
        <ChevronDownIcon
          aria-hidden="true"
          className={cn("size-4 shrink-0", expanded && "rotate-180")}
        />
      </button>
      <nav
        id={filterId}
        aria-label="스택 필터"
        className={cn(
          "flex-wrap gap-2 md:mt-0 md:flex",
          expanded ? "mt-3 flex" : "hidden",
        )}
      >
        <FilterLink href="/projects" label="전체" active={!active} />
        {stacks
          .filter((s) => s.count > 1 || s.name === active)
          .map((s) => (
            <FilterLink
              key={s.name}
              href={`/projects/stack/${encodeURIComponent(s.name)}`}
              label={`${s.name} (${s.count})`}
              active={active === s.name}
            />
          ))}
      </nav>
    </>
  );
}

function FilterLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full border px-3 py-2 text-sm transition-colors md:py-1",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </Link>
  );
}
