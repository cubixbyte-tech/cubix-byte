import { Eyebrow } from "@/components/ui";
import type { ServiceProps } from "@/content/services/details";
export function ServiceDetailUseCases({ service }: ServiceProps) {
  return (
    <section className="py-16 md:py-24">
      <Eyebrow>Practical use cases</Eyebrow>
      <h2 className="typography-h3 mb-8">Where this fits</h2>
      <ul className="grid gap-5 md:grid-cols-2">
        {service.uses.map((example, i) => (
          <li
            key={example}
            className="rounded-lg border border-border bg-surface p-7 md:p-10"
          >
            <span className="typography-label text-muted-foreground">
              Scenario 0{i + 1}
            </span>
            <p className="typography-h4 mt-4 max-w-[30ch] text-pretty text-foreground">
              {example}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
