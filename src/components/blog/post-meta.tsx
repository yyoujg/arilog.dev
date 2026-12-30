import Link from "next/link";

import { cn } from "@/lib/utils";

interface PostMetaProps {
  date: string; // YYYY-MM-DD
  workedAt?: string; // YYYY-MM
  readingTime?: number;
  category?: string;
  className?: string;
}

export function PostMeta({
  date,
  workedAt,
  readingTime,
  category,
  className,
}: PostMetaProps) {
  return (
    <div
      className={cn(
        "text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1 text-sm",
        className,
      )}
    >
      <span>
        {workedAt && "작성 "}
        <time dateTime={date}>{date.replace(/-/g, ".")}</time>
      </span>
      {workedAt && (
        <>
          <span aria-hidden>·</span>
          <span>
            작업 <time dateTime={workedAt}>{workedAt.replace("-", ".")}</time>
          </span>
        </>
      )}
      {readingTime !== undefined && (
        <>
          <span aria-hidden>·</span>
          <span>{readingTime}분 읽기</span>
        </>
      )}
      {category && (
        <>
          <span aria-hidden>·</span>
          <Link
            href={`/categories/${encodeURIComponent(category)}`}
            className="hover:text-foreground transition-colors"
          >
            {category}
          </Link>
        </>
      )}
    </div>
  );
}
