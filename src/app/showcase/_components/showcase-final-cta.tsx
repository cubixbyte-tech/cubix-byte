import { ArrowUpRight } from "lucide-react";
import { ButtonLink, SiteContainer } from "@/components/ui";

export function ShowcaseFinalCta() {
  return (
    <section className="overflow-hidden bg-[linear-gradient(108deg,#0b1930,#122853)] py-[46px] text-white sm:py-[60px]">
      <SiteContainer className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center sm:gap-[25px]">
        <div>
          <p className="eyebrow eyebrow-light">HAVE A WORKFLOW IN MIND?</p>
          <h2 className="type-section-title-compact mb-0 max-w-[620px] text-white">
            Let’s sketch a better way to work.
          </h2>
        </div>
        <ButtonLink href="/contact" variant="light">
          Tell Us About Your Plans <ArrowUpRight size={17} aria-hidden="true" />
        </ButtonLink>
      </SiteContainer>
    </section>
  );
}
