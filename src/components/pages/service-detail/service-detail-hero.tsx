import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Circle,
  Layers3,
} from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import type { ServiceProps } from "./content";

function DecisionDiagram({ service }: ServiceProps) {
  const [variant, ...labels] = service.diagram;
  return (
    <figure
      className="rounded-lg bg-surface-inverse p-6 text-ivory md:p-9"
      data-surface="inverse"
    >
      <figcaption className="typography-label mb-8 flex items-center gap-2 text-mineral">
        <span className="size-2 rounded-full bg-jade" />
        Illustrative{" "}
        {variant === "interface"
          ? "user journey"
          : variant === "layers"
            ? "system layers"
            : "workflow"}
      </figcaption>
      {variant === "interface" ? (
        <div className="mx-auto max-w-xs rounded-lg bg-ivory p-4 text-foreground">
          <div
            aria-hidden="true"
            className="mb-5 flex gap-1 border-b border-border pb-3"
          >
            {[1, 2, 3].map((n) => (
              <span key={n} className="size-2 rounded-full bg-primary" />
            ))}
          </div>
          {labels.map((label, i) => (
            <div
              key={label}
              className="flex items-center gap-3 border-b border-border py-3 font-semibold last:border-0"
            >
              {i === 2 ? (
                <Circle aria-hidden="true" className="size-5 text-primary" />
              ) : (
                <Check aria-hidden="true" className="size-5 text-primary" />
              )}
              {label}
              <span className="ml-auto typography-label">0{i + 1}</span>
            </div>
          ))}
        </div>
      ) : variant === "layers" ? (
        <ol className="space-y-3">
          {labels.map((label, i) => (
            <li
              key={label}
              className="flex items-center gap-4 rounded-md border border-jade/60 bg-forest p-4 font-semibold first:mr-10 last:ml-10 even:mx-5"
            >
              <Layers3 className="text-jade" aria-hidden="true" />
              {label}
              <span className="ml-auto typography-label text-mineral">
                0{i + 1}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="mx-auto max-w-xs">
          {labels.map((label, i) => (
            <li key={label} className="flex flex-col items-center">
              {i > 0 && (
                <span className="h-6 border-l border-dashed border-jade" />
              )}
              <div className="flex w-full items-center justify-between gap-3 rounded-md border border-jade/60 bg-forest px-5 py-3 font-semibold">
                <span className="typography-label text-jade">0{i + 1}</span>
                {label}
                <span className="size-2 rounded-full bg-jade" />
              </div>
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}

export function ServiceDetailHero({ service }: ServiceProps) {
  return (
    <section className="-mt-6 pb-16">
      <Link
        href="/services"
        className="mb-10 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        All services
      </Link>
      <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0">
          <Eyebrow>{service.category}</Eyebrow>
          <h1 className="typography-h1 text-balance [overflow-wrap:anywhere]">
            {service.title}
          </h1>
          <p className="typography-body-large my-6 max-w-xl text-foreground">
            {service.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact">
              Start a project <ArrowUpRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink variant="outline" href="#related">
              Explore related services{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
        <DecisionDiagram service={service} />
      </div>
    </section>
  );
}
