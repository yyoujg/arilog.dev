import Link from "next/link";

import { RESUME } from "@/constants/resume";
import { SITE } from "@/constants/site";
import { buttonVariants } from "@/components/ui/button-variants";
import { GithubIcon } from "@/components/common/brand-icons";

export function Hero() {
  return (
    <section className="grid items-center gap-10 pt-12 pb-6 sm:pt-20 sm:pb-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12">
      <div>
        <p className="text-muted-foreground font-semibold">
          {RESUME.name} · {RESUME.title}
        </p>
        {/* LCP 요소: 이 h1 텍스트. 큰 이미지를 두지 않아 즉시 페인트된다. */}
        <h1 className="mt-3 max-w-3xl text-3xl leading-snug font-bold tracking-tight break-keep sm:text-4xl sm:leading-snug">
          결제 응답이 끊겨도 <br />
          <span className="whitespace-nowrap">두 번</span> 결제하지 않게
          만듭니다
        </h1>
        <p className="text-muted-foreground mt-4 max-w-2xl leading-relaxed break-keep">
          결과를 모를 때는 다시 결제하는 대신 예약 상태부터 조회하도록
          구현했습니다. 숙박·레저 예약 서비스와 호텔 운영 시스템의 프론트엔드를
          개발합니다.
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
      </div>
      <PaymentFlow />
    </section>
  );
}

function PaymentFlow() {
  const box = "rounded-lg border px-4 py-3 break-keep";
  const line = <div aria-hidden className="bg-border mx-auto h-5 w-px" />;
  return (
    <figure className="text-sm">
      <div className={`${box} border-dashed text-center font-semibold`}>
        결제 응답이 끊김
      </div>
      {line}
      <div className={`${box} bg-primary text-primary-foreground text-center`}>
        <strong>예약 상태 조회</strong>
        <span className="block">최대 두 번</span>
      </div>
      <div className="grid grid-cols-2 gap-3 text-center">
        <div>
          {line}
          <div className={`${box} h-[calc(100%-1.25rem)]`}>
            <span className="text-muted-foreground block">결과 확인됨</span>
            <strong>완료·취소 안내</strong>
          </div>
        </div>
        <div>
          {line}
          <div className={`${box} h-[calc(100%-1.25rem)]`}>
            <span className="text-muted-foreground block">확인 안 됨</span>
            <strong>예약 내역 안내</strong>
          </div>
        </div>
      </div>
      <figcaption className="text-muted-foreground mt-4 text-center leading-relaxed break-keep">
        어느 경우에도 예약을 다시 등록하지 않습니다.
        <br />
        모의 서버를 쓴 Playwright 테스트로 확인했습니다.
      </figcaption>
    </figure>
  );
}
