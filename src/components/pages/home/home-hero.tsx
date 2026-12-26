import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PageTitle } from "@/components/shared/page-shell";
import { ButtonLink } from "@/components/ui";

export function HomeHero() {
  return (
    <section className="pb-16 md:pb-24 lg:pb-(--layout-section-spacing) [anchor-name:--ribbon-hero]">
      <PageTitle>
        <span className="block max-w-[18ch] text-balance">
          Build the systems{" "}
          <span className="md:block">
            your <span className="text-primary">next chapter</span>
          </span>{" "}
          depends on
        </span>
      </PageTitle>
      <p className="typography-body-large max-w-xl text-pretty">
        CubixByte brings software engineering, AI and product design together to
        connect the work your teams do with the products your customers use.
      </p>
      <div className="mt-8 flex flex-wrap gap-3 max-sm:[&>a]:w-full sm:gap-4">
        <ButtonLink href="/start-a-project">
          Start a project <ArrowUpRight aria-hidden="true" size={18} />
        </ButtonLink>
        <ButtonLink href="#capabilities" variant="outline">
          Explore capabilities <ArrowDown aria-hidden="true" size={18} />
        </ButtonLink>
      </div>
    </section>
  );
}
