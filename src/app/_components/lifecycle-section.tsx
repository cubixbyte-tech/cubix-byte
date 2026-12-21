import { ArrowRight, Braces, Check, Layers3, Sparkles } from "lucide-react";
import { ButtonLink, Eyebrow, SiteContainer } from "@/components/ui";

const stages = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn how your business works, who needs help and what success means.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Shape",
    description:
      "We agree on the problem, design the first experience and set a realistic plan.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Build",
    description:
      "We make steady progress in short cycles, showing working software each week.",
    icon: Braces,
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We launch with care, learn from real use and help you decide what comes next.",
    icon: Check,
    positive: true,
  },
];

export function LifecycleSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b0f19] py-[69px] text-white sm:py-[82px] lg:py-24">
      <div
        className="pointer-events-none absolute -top-[170px] -right-[125px] h-[400px] w-[400px] rounded-full border border-blue-500/15 shadow-[0_0_0_52px_rgba(42,123,246,0.025),0_0_0_104px_rgba(42,123,246,0.02)]"
        aria-hidden="true"
      />
      <SiteContainer className="relative">
        <div className="max-w-[900px]">
          <Eyebrow light>A CLEAR PATH FROM IDEA TO IMPACT</Eyebrow>
          <h2 className="mb-0 text-[clamp(32px,4vw,48px)] leading-[1.1] font-bold tracking-[-0.035em] text-white">
            Good work, without the mystery.
          </h2>
          <p className="mt-4 mb-0 max-w-[750px] text-base leading-relaxed text-[#9cadc5]">
            You’ll know what we’re solving, what comes next and how we’ll
            measure progress.
          </p>
        </div>
        <div className="my-[35px] grid grid-cols-2 gap-x-[13px] gap-y-[18px] min-[761px]:my-[55px] min-[761px]:grid-cols-4 min-[761px]:gap-6">
          {stages.map(({ number, title, description, icon: Icon, positive }) => (
            <article
              className="relative min-h-[176px] border-t border-[#243248] px-0 pt-[21px] sm:px-[14px] sm:pb-[5px]"
              key={number}
            >
              <span className="absolute top-5 right-0 text-[10px] text-[#687993]">
                {number}
              </span>
              <div
                className={`grid h-[39px] w-[39px] place-items-center rounded-[11px] border bg-[#111f33] ${positive ? "border-[#175343] text-[#51d6a5]" : "border-[#293d5b] text-[#76a3ff]"}`}
              >
                <Icon size={20} aria-hidden="true" />
              </div>
              <h3 className="mt-[22px] mb-2 text-base font-semibold tracking-tight text-white">
                {title}
              </h3>
              <p className="mb-0 max-w-[240px] text-[11px] leading-relaxed text-[#9aa8bb] sm:text-xs">
                {description}
              </p>
            </article>
          ))}
        </div>
        <ButtonLink href="/process" variant="light">
          See How We’d Approach Your Project{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </ButtonLink>
      </SiteContainer>
    </section>
  );
}
