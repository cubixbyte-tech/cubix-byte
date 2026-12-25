import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { TextLink } from "./text-link";
import { heading } from "./styles";

export function HomeFinalCta() {
  return (
    <section className="border-t border-border pt-(--layout-section-spacing)">
      <Eyebrow>Start with the real challenge</Eyebrow>
      <h2 className={heading}>
        What would you change if your systems could keep up?
      </h2>
      <div className="flex flex-wrap items-center gap-6">
        <ButtonLink href="/contact">
          Start a project <ArrowUpRight aria-hidden="true" size={18} />
        </ButtonLink>
        <TextLink href="/contact">Contact us</TextLink>
      </div>
    </section>
  );
}
