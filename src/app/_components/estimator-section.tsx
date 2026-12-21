import Link from "next/link";
import { ArrowRight, Check, Workflow } from "lucide-react";
import { Estimator } from "./estimator";
import { Eyebrow, SiteContainer } from "@/components/ui";

export function EstimatorSection() {
  return (
    <section className="bg-[#f7f9fc] py-[69px] sm:py-[82px] lg:py-24" id="project-estimator">
      <SiteContainer>
        <div className="grid items-start gap-6 md:grid-cols-[0.8fr_1fr] md:gap-[38px] lg:gap-[78px]">
          <div className="pt-0 md:pt-[22px]">
            <Eyebrow>START WITH THE BASICS</Eyebrow>
            <h2 className="mb-0 text-[37px] leading-[1.1] font-bold tracking-[-0.035em] text-[#0b0f19] sm:text-[clamp(35px,4vw,48px)]">
              A few details.
              <br />A much clearer next step.
            </h2>
            <p className="mt-[18px] mb-[27px] max-w-[410px] text-base leading-relaxed text-[#334155]">
              Tell us what you’re thinking. We’ll help you work out what to do
              first and whether we’re the right team.
            </p>
            <div className="mb-[18px] flex items-center gap-[11px]">
              <span className="grid h-[35px] w-[35px] shrink-0 place-items-center rounded-[10px] bg-[#e8f7f0] text-[#10b981]">
                <Check size={16} aria-hidden="true" />
              </span>
              <span className="grid gap-[2px]">
                <b className="text-[11px] text-[#0b0f19]">
                  A real person, not a sales funnel.
                </b>
                <small className="text-[10px] text-[#334155]">
                  Expect a reply within four business hours.
                </small>
              </span>
            </div>
            <div className="flex max-w-[365px] gap-[11px] border-t border-[#e2e8f0] pt-[17px]">
              <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] bg-[#edf2ff] text-[#315ed0]">
                <Workflow size={19} aria-hidden="true" />
              </span>
              <span className="grid gap-[3px]">
                <b className="text-[11px] text-[#0b0f19]">Prefer to talk?</b>
                <small className="text-[10px] leading-relaxed text-[#334155]">
                  Choose a preferred time; we’ll confirm availability by email.
                </small>
                <Link
                  className="mt-[5px] inline-flex items-center gap-[5px] text-[10px] font-bold text-[#2563eb]"
                  href="/contact"
                >
                  Request a Private Consultation{" "}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </span>
            </div>
          </div>
          <Estimator />
        </div>
      </SiteContainer>
    </section>
  );
}
