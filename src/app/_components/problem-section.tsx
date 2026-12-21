import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow, SiteContainer } from "@/components/ui";

const problems = [
  {
    number: "01",
    title: "Too much manual work",
    text: "Give good people time back by simplifying the repeatable work.",
  },
  {
    number: "02",
    title: "Tools that don’t connect",
    text: "Bring your systems together so information moves where it should.",
  },
  {
    number: "03",
    title: "A product stuck on paper",
    text: "Make the next decision with a real plan, a usable prototype and clear priorities.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-[69px] sm:py-[82px] lg:pt-16 lg:pb-[90px]">
      <SiteContainer>
        <div className="grid items-start gap-[18px] md:grid-cols-[1fr_0.8fr] md:gap-[75px]">
          <div>
            <Eyebrow>THE WORK SHOULD FEEL EASIER</Eyebrow>
            <h2 className="mb-0 max-w-[530px] text-[clamp(32px,3.8vw,44px)] leading-[1.1] font-bold tracking-[-0.035em] text-[#0b0f19]">
              When the tools get in the way, growth gets harder.
            </h2>
          </div>
          <div>
            <p className="mb-[14px] text-[13px] leading-relaxed text-[#334155] sm:text-sm">
              Spreadsheets that no one trusts. Repetitive work that eats up the
              week. A product idea that never gets past the planning stage.
            </p>
            <p className="mb-[14px] text-[13px] leading-relaxed text-[#334155] sm:text-sm">
              You don’t need technology for its own sake. You need the right
              thing built well, with a team that understands the business behind
              it.
            </p>
            <Link
              className="mt-2 inline-flex items-center gap-2 text-[13px] font-bold text-[#2563eb] transition-colors hover:text-[#1d4ed8]"
              href="/process"
            >
              See our straightforward approach{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="mt-[29px] grid grid-cols-1 gap-[10px] sm:mt-[49px] sm:grid-cols-3 sm:gap-4">
          {problems.map(({ number, title, text }) => (
            <article
              className="min-h-0 rounded-[14px] border border-[#e6eaf0] bg-gradient-to-br from-white to-[#fbfcfe] p-[18px] sm:min-h-[193px] sm:px-6 sm:py-[23px]"
              key={number}
            >
              <span className="text-[10px] font-bold tracking-[0.12em] text-[#95a1b3]">
                {number}
              </span>
              <h3 className="mt-[14px] mb-[5px] text-[17px] leading-snug font-semibold tracking-tight text-[#0b0f19] sm:mt-7 sm:mb-2">
                {title}
              </h3>
              <p className="mb-0 text-xs leading-relaxed text-[#64748b]">
                {text}
              </p>
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
