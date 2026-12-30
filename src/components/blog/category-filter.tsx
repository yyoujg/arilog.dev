import type { CountItem } from "@/types/post";
import { FilterNav } from "@/components/common/filter-nav";

export function CategoryFilter({
  categories,
  active, // 현재 카테고리. 없으면 "전체"
}: {
  categories: CountItem[];
  active?: string;
}) {
  return (
    <FilterNav
      label="카테고리 필터"
      toggleLabel="분야 필터"
      allHref="/blog"
      basePath="/categories"
      items={categories}
      active={active}
    />
  );
}
