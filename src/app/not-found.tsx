import Link from "next/link";

import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button-variants";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-32 text-center">
      <p className="text-muted-foreground text-sm font-semibold">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="text-muted-foreground mt-4">
        주소가 바뀌었거나 없는 페이지입니다. 찾던 글은 블로그에서 검색해 보세요.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/blog" className={buttonVariants()}>
          블로그 보기
        </Link>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          홈으로
        </Link>
      </div>
    </Container>
  );
}
