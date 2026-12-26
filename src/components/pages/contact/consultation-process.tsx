import { Eyebrow } from "@/components/ui";
import { consultationProcessContent } from "@/content/contact";

export function ConsultationProcess() {
  return (
    <section
      aria-labelledby="consultation-process-title"
      className="py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-[54ch]">
        <Eyebrow>{consultationProcessContent.eyebrow}</Eyebrow>
        <h2
          id="consultation-process-title"
          className="typography-h2 mt-3 text-balance text-foreground"
        >
          {consultationProcessContent.heading}
        </h2>
      </div>

      <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-8">
        {consultationProcessContent.steps.map((step) => (
          <li
            key={step.index}
            className="max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-x-4"
          >
            <span
              aria-hidden="true"
              className="typography-label row-span-2 flex items-center gap-4 text-primary max-md:flex-col after:grow after:bg-border-strong max-md:after:w-px md:after:h-px"
            >
              <span className="grid size-10 place-items-center rounded-full bg-surface-inverse text-foreground-inverse md:size-11">
                {step.index}
              </span>
            </span>
            <h3 className="typography-h5 mt-1 text-balance text-foreground md:mt-5">
              {step.title}
            </h3>
            <p className="typography-body mt-2 text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
