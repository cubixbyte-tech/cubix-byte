import { ArrowUpRight, Check } from "lucide-react";
import { ButtonLink, Eyebrow, SiteContainer } from "@/components/ui";

const deliverables = [
  "Clear first-release scope",
  "Clickable experience direction",
  "Delivery plan and estimate",
  "No obligation to continue",
];

export function SprintSection() {
  return (
    <section className="bg-white py-[69px] sm:py-[82px] lg:py-24">
      <SiteContainer>
        <div className="grid items-center gap-6 rounded-[18px] border border-[#e1e9f5] bg-[#f8faff] bg-[image:radial-gradient(ellipse_at_2%_5%,#e9f1ff,transparent_33%)] px-[18px] py-[23px] min-[421px]:grid-cols-[62px_1fr] min-[421px]:gap-[15px] min-[761px]:grid-cols-[75px_1fr] min-[761px]:gap-[25px] min-[761px]:px-8 min-[761px]:py-8 lg:grid-cols-[96px_1fr_0.76fr] lg:gap-[35px] lg:px-11 lg:py-[39px]">
          <div className="flex h-[58px] w-[58px] flex-col items-center justify-center rounded-full border border-[#d3def1] bg-white text-[#1654d7] shadow-[0_8px_25px_rgba(27,75,161,0.08)] min-[761px]:h-[70px] min-[761px]:w-[70px] lg:h-[82px] lg:w-[82px] max-[420px]:hidden">
            <span className="text-2xl leading-none font-bold tracking-[-0.06em] min-[761px]:text-[31px]">
              2
            </span>
            <small className="mt-1 text-center text-[6px] leading-tight font-extrabold tracking-[0.1em] min-[761px]:text-[7px]">
              WEEK
              <br />
              SPRINT
            </small>
          </div>
          <div>
            <Eyebrow>A LOW-RISK WAY TO START</Eyebrow>
            <h2 className="mb-0 text-[26px] leading-[1.12] font-bold tracking-[-0.035em] text-[#0b0f19] sm:text-[clamp(27px,3vw,38px)]">
              Get a plan you can actually use.
            </h2>
            <p className="mt-[14px] mb-[19px] max-w-[530px] text-[11px] leading-relaxed text-[#334155] sm:text-[13px]">
              In two focused weeks, we’ll turn the big idea into a prioritised
              product blueprint—with user journeys, a tested direction and a
              delivery estimate.
            </p>
            <ButtonLink
              href="/contact"
              className="min-h-11 px-4 max-[420px]:w-full max-[420px]:px-2 max-[420px]:text-[10px]"
            >
              Ask about a Blueprint Sprint{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="grid grid-cols-1 gap-3 border-t border-[#dce5f2] pt-[18px] min-[421px]:col-span-2 min-[761px]:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:gap-3 lg:border-t-0 lg:border-l lg:py-1 lg:pl-[31px]">
            <Eyebrow>YOU’LL LEAVE WITH</Eyebrow>
            {deliverables.map((item) => (
              <span
                className="flex items-center gap-2 text-[11px] font-semibold text-[#526179]"
                key={item}
              >
                <Check size={17} className="shrink-0 text-[#10b981]" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
