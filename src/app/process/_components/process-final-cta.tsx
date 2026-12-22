import { ArrowUpRight, LifeBuoy } from "lucide-react";
import { ButtonLink, SiteContainer } from "@/components/ui";

export function ProcessFinalCta() {
  return (
    <section className="section">
      <SiteContainer className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <span className="grid size-[46px] shrink-0 place-items-center rounded-[13px] border border-brand-border bg-brand-tint text-brand-hover">
          <LifeBuoy size={22} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="eyebrow mb-1.5">THINGS CHANGE. WE PLAN FOR THAT.</p>
          <h2 className="type-card-title mb-0 text-ink">
            Want to see whether the approach fits?
          </h2>
          <p className="mb-0 mt-1 type-body text-ink-soft">
            We’ll talk through your timeline, budget and what’s already in
            place—then recommend a sensible next step.
          </p>
        </div>
        <ButtonLink href="/contact" className="sm:shrink-0">
          Request a Private Consultation{" "}
          <ArrowUpRight size={17} aria-hidden="true" />
        </ButtonLink>
      </SiteContainer>
    </section>
  );
}
