import { ArrowRight, Check } from "lucide-react";
import { ButtonLink, SiteContainer } from "@/components/ui";

export function BlueprintSprintSection() {
  return (
    <section className="bg-night-deep py-16 text-white lg:py-24">
      <SiteContainer className="grid items-center gap-8 lg:grid-cols-[1fr_0.8fr] lg:gap-[75px]">
        <div>
          <p className="eyebrow eyebrow-light">START SMALL, LEARN FAST</p>
          <h2 className="type-section-title-compact mb-0 max-w-[550px] text-white">
            Try the working rhythm before a bigger commitment.
          </h2>
          <p className="my-4 max-w-[530px] type-body text-slate-300">
            Our two-week Blueprint Sprint gives you a concrete plan, a usable
            experience direction and a delivery estimate. You choose whether to
            continue.
          </p>
          <ButtonLink href="/contact" variant="light" size="compact">
            Explore the Blueprint Sprint{" "}
            <ArrowRight size={17} aria-hidden="true" />
          </ButtonLink>
        </div>
        <div className="grid gap-3 border-t border-slate-700 pt-5 lg:gap-[15px] lg:border-t-0 lg:border-l lg:py-1 lg:pl-9">
          <span className="flex items-center gap-2.5 type-body text-slate-200">
            <Check className="shrink-0 text-emerald-300" size={17} aria-hidden="true" />
            A clear product goal
          </span>
          <span className="flex items-center gap-2.5 type-body text-slate-200">
            <Check className="shrink-0 text-emerald-300" size={17} aria-hidden="true" />
            A focused first-release scope
          </span>
          <span className="flex items-center gap-2.5 type-body text-slate-200">
            <Check className="shrink-0 text-emerald-300" size={17} aria-hidden="true" />
            A prototype to react to
          </span>
          <span className="flex items-center gap-2.5 type-body text-slate-200">
            <Check className="shrink-0 text-emerald-300" size={17} aria-hidden="true" />
            A decision you can make with confidence
          </span>
        </div>
      </SiteContainer>
    </section>
  );
}
