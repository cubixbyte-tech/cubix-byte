import { Eyebrow } from "@/components/ui";
import { companyProcessContent } from "@/content/company";

export function CompanyProcess() {
  return (
    <section
      id="process"
      aria-labelledby="company-process-title"
      className="relative isolate -mb-(--layout-section-spacing) scroll-mt-24 py-16 before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-muted/50 sm:py-20"
    >
      <div className="max-w-[58ch]">
        <Eyebrow>{companyProcessContent.eyebrow}</Eyebrow>
        <h2
          id="company-process-title"
          className="typography-h2 mt-3 text-balance text-foreground"
        >
          {companyProcessContent.heading}
        </h2>
        <p className="typography-body-large mt-4 text-muted-foreground">
          {companyProcessContent.description}
        </p>
      </div>

      <ol className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {companyProcessContent.stages.map((stage) => (
          <li
            key={stage.index}
            className="max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-x-4"
          >
            <span
              aria-hidden="true"
              className="typography-label row-span-2 flex items-center gap-4 text-primary max-md:flex-col after:grow after:bg-border-strong max-md:after:w-px md:after:h-px"
            >
              <span className="grid size-10 place-items-center rounded-full bg-surface-inverse text-foreground-inverse md:size-12">
                {stage.index}
              </span>
            </span>
            <h3 className="typography-h5 mt-1 mb-2 text-balance text-foreground md:mt-5 xl:min-h-[2.6em]">
              {stage.title}
            </h3>
            <p className="typography-body text-muted-foreground">
              {stage.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
