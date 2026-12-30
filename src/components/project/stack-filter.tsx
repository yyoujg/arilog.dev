import type { CountItem } from "@/types/post";
import { FilterNav } from "@/components/common/filter-nav";

export function StackFilter({
  stacks,
  active,
}: {
  stacks: CountItem[];
  active?: string;
}) {
  return (
    <FilterNav
      label="스택 필터"
      toggleLabel="기술 스택 필터"
      allHref="/projects"
      basePath="/projects/stack"
      items={stacks}
      active={active}
    />
  );
}
