import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteContainer } from "@/components/ui";

export function MissionSection() {
  return (
    <section className="section">
      <SiteContainer className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
        <div>
          <p className="eyebrow">WHY WE’RE HERE</p>
          <h2 className="m-0 max-w-[420px]">
            Make the useful thing possible.
          </h2>
        </div>
        <div className="text-muted">
          <p className="type-body-lede! mb-4 text-ink-soft!">
            Businesses don’t need more software to manage. They need thoughtful
            tools that remove friction, support good decisions and grow with the
            people who use them.
          </p>
          <p className="mb-4">
            That’s the work we want to do: understand the real problem, make a
            considered plan and build a solution your team can trust. We stay
            close to the people doing the work, keep progress visible and leave
            you better equipped than when we started.
          </p>
          <Link className="text-link mt-1 inline-flex" href="/process">
            The way we work <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </SiteContainer>
    </section>
  );
}
