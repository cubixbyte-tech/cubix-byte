import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { ButtonLink, Eyebrow, SiteContainer } from "@/components/ui";

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-white bg-[image:radial-gradient(ellipse_at_75%_34%,rgba(226,236,255,0.55),transparent_34%)] pt-14 pb-0 sm:pt-[78px]">
      <SiteContainer>
        <div className="grid min-h-[420px] grid-cols-1 items-center gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-[26px]">
          <div className="relative z-10 pb-0 lg:pb-[22px]">
            <Eyebrow>
              <span className="eyebrow-dot" /> YOUR PRACTICAL SOFTWARE PARTNER
            </Eyebrow>
            <h1 className="mb-0 text-[clamp(45px,12vw,67px)] leading-[1.02] font-semibold tracking-[-0.045em] text-[#0b0f19] sm:text-[clamp(44px,6.2vw,72px)]">
              Better software.
              <br />
              <span className="text-[#2563eb]">Less guesswork.</span>
            </h1>
            <p className="mt-[17px] mb-[22px] max-w-[550px] text-[15px] leading-[1.72] text-[#5a6679] sm:mt-6 sm:mb-7 sm:text-[17px]">
              We help growing businesses turn slow, manual work into simple
              software that gets results—without the jargon or runaway scope.
            </p>
            <div className="flex flex-col items-stretch gap-[11px] min-[421px]:flex-row min-[421px]:flex-wrap min-[421px]:items-center">
              <ButtonLink href="/contact">
                Request a Private Consultation{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/process" variant="outline">
                See How We’d Approach Your Project
              </ButtonLink>
            </div>
            <div className="mt-[25px] flex flex-wrap items-center gap-[9px] text-[11px] font-semibold text-[#536176] max-[420px]:text-[9px]">
              <span className="inline-flex h-[19px] w-[19px] items-center justify-center rounded-full bg-[#e9f7f1] text-[#10b981]">
                <Check size={14} aria-hidden="true" />
              </span>
              <span>Clear scope up front</span>
              <i className="mx-[3px] h-[3px] w-[3px] rounded-full bg-[#99a5b7]" />
              <span>Weekly working demos</span>
            </div>
          </div>
          <div className="relative mx-auto flex min-h-[290px] w-full items-center justify-center sm:min-h-[345px] lg:min-h-[450px]">
            <div className="w-full max-w-[520px] [perspective:900px]">
              <Image
                className="block h-auto w-full max-w-[620px] scale-[1.04] drop-shadow-[0_24px_30px_rgba(15,23,42,0.16)] transition-transform duration-300 ease-out motion-reduce:transition-none sm:scale-[1.08] lg:scale-[1.14]"
                src="/agency-hero.svg"
                alt="Isometric illustration of CubixByte's software engineering services"
                width={920}
                height={680}
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
        <div className="mt-7 border-t border-[#edf0f5] py-[19px] md:flex md:min-h-[88px] md:items-center md:justify-between md:gap-[25px] md:py-0">
          <span className="whitespace-nowrap text-[10px] font-semibold text-[#8994a5]">
            A good fit for teams who are
          </span>
          <div className="mt-3 flex flex-wrap justify-start gap-x-[22px] gap-y-[10px] md:mt-0 md:flex-1 md:justify-between">
            {["Growing quickly", "Stretched by manual work", "Building a new product", "Ready to modernize"].map((item) => (
              <span className="text-[10px] font-semibold text-[#536176] sm:text-[11px]" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
