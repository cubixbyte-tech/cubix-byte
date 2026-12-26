import { Eyebrow } from "@/components/ui";
import { projectNextStepsContent } from "@/content/start-a-project";

export function ProjectNextSteps() {
  return (
    <section
      aria-labelledby="project-next-steps-title"
      className="relative isolate -mb-(--layout-section-spacing) py-14 before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-muted/50 sm:py-16"
    >
      <div className="max-w-[54ch]">
        <Eyebrow>{projectNextStepsContent.eyebrow}</Eyebrow>
        <h2
          id="project-next-steps-title"
          className="typography-h2 mt-3 text-balance text-foreground"
        >
          {projectNextStepsContent.heading}
        </h2>
      </div>

      <ol className="mt-10 grid gap-8 border-t border-border-strong pt-10 md:grid-cols-3 md:gap-10">
        {projectNextStepsContent.steps.map((step) => (
          <li key={step.index} className="space-y-2.5">
            <p className="typography-label text-primary">{step.index}</p>
            <h3 className="typography-h4 text-foreground">{step.title}</h3>
            <p className="typography-body text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
