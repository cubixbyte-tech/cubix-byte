import { Eyebrow } from "@/components/ui";
import type { ServiceProps } from "@/content/services/details";
export function ServiceDetailTechnology({ service }: ServiceProps) {
  return (
    <section className="grid gap-6 border-y border-border-strong py-10 md:grid-cols-2">
      <div>
        <Eyebrow>Technical decisions</Eyebrow>
        <h2 className="typography-h3">{service.technology[0]}</h2>
      </div>
      <p className="typography-body-large self-center text-foreground">
        {service.technology[1]}
      </p>
    </section>
  );
}
