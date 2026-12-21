import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Eyebrow, SiteContainer } from "@/components/ui";

export function FinalCta() {
  return (
    <section className="overflow-hidden bg-[#0b1930] bg-[image:linear-gradient(108deg,#0b1930,#122853)] py-[46px] text-white sm:py-[60px]">
      <SiteContainer>
        <div className="flex flex-col items-start justify-between gap-[25px] md:flex-row md:items-center">
          <div>
            <Eyebrow light>READY WHEN YOU ARE</Eyebrow>
            <h2 className="mb-0 max-w-[620px] text-[clamp(30px,4vw,43px)] leading-[1.1] font-bold tracking-[-0.035em] text-white">
              Let’s make the next step a good one.
            </h2>
          </div>
          <ButtonLink href="/contact" variant="light">
            Tell Us About Your Plans{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </ButtonLink>
        </div>
      </SiteContainer>
    </section>
  );
}
