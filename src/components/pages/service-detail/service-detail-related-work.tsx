import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import type { ServiceProps } from "@/content/services/details";
export function ServiceDetailRelatedWork({ service }: ServiceProps) {
  return (
    <section
      id="related"
      className="grid scroll-mt-24 gap-10 py-16 md:py-24 lg:grid-cols-[1.3fr_1fr]"
    >
      <div className="rounded-lg bg-surface-muted p-7 md:p-10">
        <Eyebrow>Illustrative example</Eyebrow>
        <h2 className="typography-h3 mb-5">
          {service.diagram.slice(1).join(" → ")}
        </h2>
        <p className="typography-body text-foreground">{service.example}</p>
      </div>
      <div>
        <h2 className="typography-h4 mb-5">Related paths</h2>
        {[
          service.related,
          service.solution,
          service.industry,
          { label: "Explore our work", href: "/work" },
        ].map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center justify-between gap-4 border-t border-border-strong py-4 font-semibold hover:underline"
          >
            {label}
            <ArrowUpRight
              className="size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
