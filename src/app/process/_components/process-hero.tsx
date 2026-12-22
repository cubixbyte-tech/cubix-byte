import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Eyebrow, SiteContainer } from "@/components/ui";

export function ProcessHero() {
  return (
    <section className="page-hero">
      <SiteContainer className="page-hero-inner">
        <Eyebrow>HOW WE WORK</Eyebrow>
        <h1 className="type-page-title">
          Clear steps.
          <br />
          No hidden surprises.
        </h1>
        <p>
          We make the work visible from the first conversation to launch—so you
          can make good decisions without chasing updates.
        </p>
        <div className="flex flex-wrap items-center gap-[11px] max-[420px]:flex-col max-[420px]:items-stretch">
          <ButtonLink href="/contact" className="max-[420px]:w-full">
            Plan your first step <ArrowUpRight size={17} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            href="/services"
            variant="outline"
            className="max-[420px]:w-full"
          >
            Explore services
          </ButtonLink>
        </div>
      </SiteContainer>
    </section>
  );
}
