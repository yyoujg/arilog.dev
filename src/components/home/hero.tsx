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
        결제창이 닫혔는데, 다시 결제해도 될까요?
      </p>
      <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed break-keep">
        숙박 예약 서비스에서 결제 결과를 알 수 없을 때는 재결제를 권하는 대신
        상태부터 조회하도록 바꿨습니다. 예약하는 고객과 호텔 운영자가 겪는
        문제를 어떻게 재현하고 고쳤는지 기록합니다.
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
