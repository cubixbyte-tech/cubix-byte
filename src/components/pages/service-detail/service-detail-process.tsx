import { Eyebrow } from "@/components/ui";
import type { ServiceProps } from "@/content/services/details";
export function ServiceDetailProcess({ service }: ServiceProps) {
  const journey = service.diagram[0] === "interface";
  return (
    <section
      data-surface="inverse"
      className={`rounded-lg bg-forest p-6 text-ivory md:p-12 ${journey ? "grid gap-8 lg:grid-cols-[2fr_3fr]" : ""}`}
    >
      <div>
        <Eyebrow light>Delivery approach</Eyebrow>
        <h2 className="typography-h3">
          {journey
            ? "From first interaction to release"
            : "How the work unfolds"}
        </h2>
      </div>
      <ol className={journey ? "space-y-6" : "mt-10 grid gap-7 md:grid-cols-3"}>
        {service.process.map((step, i) => (
          <li key={step} className="border-t border-jade pt-4">
            <span className="typography-label text-jade">Step 0{i + 1}</span>
            <p className="typography-body-large mt-3 text-ivory">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
