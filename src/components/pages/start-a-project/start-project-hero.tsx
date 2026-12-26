import { Eyebrow } from "@/components/ui";
import { startProjectHeroContent } from "@/content/start-a-project";

export function StartProjectHero() {
  return (
    <section
      aria-labelledby="start-project-hero-title"
      data-surface="inverse"
      className="relative isolate -mt-(--layout-section-spacing) py-16 text-foreground-inverse before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse sm:py-20 lg:py-24"
    >
      <div className="max-w-[56rem]">
        <Eyebrow light>{startProjectHeroContent.eyebrow}</Eyebrow>
        <h1
          id="start-project-hero-title"
          className="typography-display mt-5 text-balance text-foreground-inverse"
        >
          <span className="block">{startProjectHeroContent.headingStart}</span>
          <span className="mt-1 block text-accent">
            {startProjectHeroContent.headingAccent}
          </span>
        </h1>
        <p className="typography-body-large mt-7 max-w-[46ch] text-mineral">
          {startProjectHeroContent.description}
        </p>
      </div>
    </section>
  );
}
