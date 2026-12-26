import { Eyebrow } from "@/components/ui";
import type { ServiceProps } from "@/content/services/details";
export function ServiceDetailCapabilities({ service }: ServiceProps) {
  return (
    <section className="py-16 md:py-24">
      <Eyebrow>Recommended capabilities</Eyebrow>
      <h2 className="typography-h2 mb-10 max-w-[23ch] text-balance">
        {service.outcome}
      </h2>
      <div
        className={
          service.diagram[0] === "layers"
            ? "divide-y divide-border-strong"
            : "grid gap-7 md:grid-cols-3"
        }
      >
        {service.capabilities.map(([label, copy], i) => (
          <div
            key={label}
            className={
              service.diagram[0] === "layers"
                ? "grid gap-4 py-6 md:grid-cols-[auto_1fr_2fr]"
                : "space-y-3 border-t border-primary pt-5"
            }
          >
            <span className="typography-label text-primary">0{i + 1}</span>
            <h3 className="typography-h4 text-balance">{label}</h3>
            <p className="typography-body text-foreground">{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
