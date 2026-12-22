import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { MiniDashboard, SiteContainer } from "@/components/ui";

const outcomes = [
  "One shared view of live work",
  "Role-based access for each team",
  "Helpful AI with people in control",
];

export function CaseStudySection() {
  return (
    <section className="overflow-hidden bg-white bg-[image:linear-gradient(110deg,#f7faff,#fff_60%)] py-[69px] sm:py-[82px] lg:py-24">
      <SiteContainer>
        <div className="grid items-center gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:gap-[50px]">
          <div>
            <p className="eyebrow mb-[15px] text-[10px] leading-[1.4] font-bold tracking-[0.14em] text-muted">
              <span className="mr-[7px] inline-block h-[7px] w-[7px] rounded-full bg-[#25c6e8] align-[1px] shadow-[0_0_12px_rgba(36,200,236,0.6)]" />
              PRODUCT WALKTHROUGH
            </p>
            <h2 className="type-section-title mb-0 text-ink">
              Meet NexusOps.
              <br />
              <span className="text-[#2059d7]">Operations, in focus.</span>
            </h2>
            <p className="mt-5 mb-0 max-w-[410px] type-body text-ink-soft">
              A closer look at how a connected workspace can bring requests,
              teams and everyday decisions into one clear view.
            </p>
            <ul className="my-[23px] grid list-none gap-[11px] p-0">
              {outcomes.map((item) => (
                <li
                  className="flex items-center gap-[9px] text-sm font-semibold text-ink-soft"
                  key={item}
                >
                  <Check size={17} className="shrink-0 text-success" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              className="inline-flex items-center gap-2 text-[13px] font-bold text-brand transition-colors hover:text-brand-hover"
              href="/showcase"
            >
              Inspect the NexusOps Product Preview{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-[13px] border border-[#dfe6f1] bg-white shadow-[0_24px_54px_rgba(18,44,91,0.12)]">
            <MiniDashboard />
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
