import Image from "next/image";
import { SiteContainer } from "@/components/ui";

export function WorkHero() {
  return (
    <section className="relative isolate mx-[calc(50%_-_50vw)] -mt-[var(--layout-section-spacing)] -mb-[var(--layout-section-spacing)] bg-deep-forest text-foreground-inverse [anchor-name:--ribbon-hero]">
      <SiteContainer className="py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-12">
          <div className="min-w-0">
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
          </div>

          <div className="relative mx-auto w-full max-w-[540px] overflow-hidden rounded-xl lg:mx-0 lg:ml-auto lg:max-w-none">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/work/hero-artwork.jpg"
                alt="Workflow automation, analytics dashboard, and mobile monitoring interfaces"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, (min-width: 640px) 540px, 100vw"
                className="object-contain object-center mix-blend-lighten lg:object-right"
              />
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
