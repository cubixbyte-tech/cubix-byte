import { Code2, Compass, Layers, Workflow } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { companyPeopleContent } from "@/content/company";

const capabilityIcons = {
  engineering: Code2,
  strategy: Compass,
  design: Layers,
  delivery: Workflow,
} as const;

export function CompanyLeadership() {
  return (
    <section
      id="leadership"
      aria-labelledby="company-leadership-title"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[58ch]">
        <Eyebrow>{companyPeopleContent.eyebrow}</Eyebrow>
        <h2
          id="company-leadership-title"
          className="typography-h2 mt-3 text-balance text-foreground"
        >
          {companyPeopleContent.heading}
        </h2>
        <p className="typography-body-large mt-4 text-muted-foreground">
          {companyPeopleContent.description}
        </p>
      </div>

      <ul className="mt-12 divide-y divide-border border-y border-border-strong">
        {companyPeopleContent.capabilities.map(({ id, title, description }) => {
          const Icon = capabilityIcons[id];
          return (
            <li
              key={id}
              className="grid gap-4 py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex items-center gap-4 sm:col-span-5">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-md bg-surface-muted text-primary"
                >
                  <Icon size={20} />
                </span>
                <h3 className="typography-h4 text-foreground">{title}</h3>
              </div>
              <p className="typography-body text-muted-foreground sm:col-span-7">
                {description}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
