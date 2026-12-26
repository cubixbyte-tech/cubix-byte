import { Eyebrow } from "@/components/ui";
import type { ServiceProps } from "@/content/services/details";
export function ServiceDetailProblem({ service }: ServiceProps) {
  return (
    <section className="rounded-lg bg-surface-muted p-6 md:p-12">
      <Eyebrow>The business problem</Eyebrow>
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
        <h2 className="typography-h3 text-balance">{service.problem}</h2>
        <p className="typography-body-large text-foreground">
          {service.context}
        </p>
      </div>
    </section>
  );
}
