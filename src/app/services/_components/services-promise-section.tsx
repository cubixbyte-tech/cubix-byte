import { ArrowRight } from "lucide-react";
import { ButtonLink, Eyebrow, SiteContainer } from "@/components/ui";

export function ServicesPromiseSection() {
  return (
    <section className="bg-ink py-16 text-white lg:py-24">
      <SiteContainer className="grid gap-6 lg:grid-cols-[1fr_0.8fr_auto] lg:items-center lg:gap-10">
        <div>
          <Eyebrow light>NOT SURE WHICH SERVICE FITS?</Eyebrow>
          <h2 className="type-section-title mb-0">
            Start with the challenge. We’ll help shape the work.
          </h2>
        </div>
        <p className="mb-0 type-body text-slate-300">
          We’ll help you choose a first step that matches your goals, budget and
          timing. If a smaller solution is enough, we’ll say so.
        </p>
        <ButtonLink
          href="/contact"
          variant="light"
          className="justify-self-start"
        >
          Request a Private Consultation{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </ButtonLink>
      </SiteContainer>
    </section>
  );
}
