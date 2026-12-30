import Link from "next/link";

import { RESUME } from "@/constants/resume";
import { SITE } from "@/constants/site";
import { buttonVariants } from "@/components/ui/button-variants";
import { Badge } from "@/components/ui/badge";
import { GithubIcon } from "@/components/common/brand-icons";

// 핵심 스택(히어로 노출용). 전체는 /about, /resume 참고.
const CORE_STACK = ["React", "Next.js", "TypeScript", "Playwright"];

export function Hero() {
  return (
    <section className="py-14 sm:py-20">
      {/* LCP 요소: 이 h1 텍스트. 큰 이미지를 두지 않아 즉시 페인트된다. */}
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {RESUME.name}
      </h1>
      <p className="text-muted-foreground mt-3 text-xl">{RESUME.title}</p>
      <p className="mt-5 max-w-2xl text-xl leading-relaxed font-semibold break-keep sm:text-2xl">
        결제나 저장이 실패해도 다음에 할 일을 알 수 있는 화면을 만듭니다
      </p>
      <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed break-keep">
        숙박·레저 예약 서비스와 호텔 운영 시스템을 개발하고 있습니다. 결제
        응답이 끊기거나 저장이 거절되는 문제를 겪으며 원인을 어떻게 찾고
        고쳤는지 이 블로그에 기록합니다.
      </p>

      <ul className="mt-6 flex flex-wrap gap-1.5">
        {CORE_STACK.map((s) => (
          <li key={s}>
            <Badge variant="muted">{s}</Badge>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/resume" className={buttonVariants()}>
          이력서 보기
        </Link>
        <Link
          href="/projects/multitenant-booking-saas"
          className={buttonVariants({ variant: "outline" })}
        >
          예약·결제 사례
        </Link>
        <a
          href={SITE.github}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "outline" })}
        >
          <GithubIcon className="size-4" /> GitHub
        </a>
      </div>
    </section>
  );
}
