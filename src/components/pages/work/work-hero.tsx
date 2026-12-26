import { SiteContainer } from "@/components/ui";

export function WorkHero() {
  return (
    <section className="relative isolate mx-[calc(50%_-_50vw)] -mt-[var(--layout-section-spacing)] -mb-[var(--layout-section-spacing)] bg-deep-forest text-foreground-inverse [anchor-name:--ribbon-hero]">
      <SiteContainer className="py-12 md:py-16 lg:py-20">
        <h1 className="typography-h1 mb-6 max-w-[24ch] text-balance">
          <span className="block text-foreground-inverse">From Manual</span>
          <span className="block text-foreground-inverse">Workflows to</span>
          <span className="block text-jade">Dependable Software</span>
        </h1>
        <p className="typography-body-large max-w-[65ch] text-pretty text-mineral">
          Every system we build begins with a practical bottleneck—slow
          handoffs, manual tracking, or records spread across disconnected
          tools. CubixByte replaces those routines with reliable web, AI, and
          automation software engineered to hold up in daily operations.
        </p>
      </SiteContainer>
    </section>
  );
}
