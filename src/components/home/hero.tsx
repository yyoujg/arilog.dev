import Link from "next/link";

import { RESUME } from "@/constants/resume";
import { SITE } from "@/constants/site";
import { buttonVariants } from "@/components/ui/button-variants";
import { GithubIcon } from "@/components/common/brand-icons";

export function Hero() {
  return (
    <section className="pt-12 pb-6 sm:pt-20 sm:pb-10">
      <p className="text-muted-foreground font-semibold">
        {RESUME.name} · {RESUME.title}
      </p>
      {/* LCP 요소: 이 h1 텍스트. 큰 이미지를 두지 않아 즉시 페인트된다. */}
      <h1 className="mt-3 max-w-3xl text-3xl leading-snug font-bold tracking-tight break-keep sm:text-4xl sm:leading-snug">
        결제나 저장이 실패해도 <br />
        다음에 <span className="whitespace-nowrap">할 일을</span>{" "}
        <span className="whitespace-nowrap">알 수 있는</span> 화면을 만듭니다
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed break-keep">
        숙박·레저 예약 서비스와 호텔 운영 시스템을 개발하고 있습니다. 결제
        응답이 끊기거나 저장이 거절되는 문제를 겪으며 원인을 어떻게 찾고
        고쳤는지 이 블로그에 기록합니다.
      </p>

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
