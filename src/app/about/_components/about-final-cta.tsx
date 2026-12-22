import { ArrowUpRight } from "lucide-react";
import { ButtonLink, SiteContainer } from "@/components/ui";

export function AboutFinalCta() {
  return (
    <section className="overflow-hidden bg-[linear-gradient(108deg,#0b1930,#122853)] py-[60px] text-white max-md:py-[46px]">
      <SiteContainer className="flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
        <div>
          <p className="eyebrow eyebrow-light">LET’S MAKE SOMETHING USEFUL</p>
          <h2>Tell us what you’re working on.</h2>
        </div>
        <ButtonLink href="/contact" variant="light">
          Tell Us About Your Plans <ArrowUpRight size={17} aria-hidden="true" />
        </ButtonLink>
      </SiteContainer>
    </section>
  );
}
