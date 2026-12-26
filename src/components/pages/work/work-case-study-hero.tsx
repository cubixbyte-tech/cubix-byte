import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteContainer, Eyebrow } from "@/components/ui";

export function WorkCaseStudyHero({
  category,
  title,
  description,
}: {
  category: string;
  title: string;
  description: string;
}) {
  return (
    <section
      aria-labelledby="work-case-study-title"
      className="relative isolate mx-[calc(50%_-_50vw)] -mt-[var(--layout-section-spacing)] mb-10 bg-deep-forest text-foreground-inverse md:mb-14"
    >
      <SiteContainer className="py-10 md:py-14 lg:py-16">
        <div className="mb-8 md:mb-10">
          <Link
            href="/work"
            className="group/back inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-foreground-inverse underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring-inverse"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="text-accent motion-safe:transition-transform motion-safe:duration-normal motion-safe:ease-standard motion-reduce:transition-none motion-safe:group-hover/back:-translate-x-0.5"
            />
            Back to Work
          </Link>
        </div>

        <header>
          <Eyebrow light>{category}</Eyebrow>
          <h1
            id="work-case-study-title"
            className="typography-h1 mb-5 max-w-[20ch] text-balance text-foreground-inverse"
          >
            {title}
          </h1>
          <p className="typography-body-large layout-measure text-pretty text-mineral">
            {description}
          </p>
        </header>
      </SiteContainer>
    </section>
  );
}
