import { PilotGraphic } from "./pilot-graphic";
import type { Pilot } from "../service-detail-types";
import Image from "next/image";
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
import type { ServicePageData, ServiceProps } from "../content";

function DecisionDiagram({ service }: ServiceProps) {
  const [variant, ...labels] = service.diagram;
  return (
    <figure
      className="mx-auto w-full max-w-md text-ivory"
      data-surface="inverse"
    >
      <figcaption className="typography-label mb-8 flex items-center justify-center gap-2 text-mineral">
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

type HeroProps = ServiceProps & {
  pilot?: Pilot;
  image?: ServicePageData["heroImage"];
};

export function ServiceDetailHero({
  service,
  pilot,
  image = service.heroImage,
}: HeroProps) {
  const split = service.title.includes(" & ")
    ? service.title.lastIndexOf(" & ") + 1
    : service.title.lastIndexOf(" ") + 1;

  return (
    <section
      data-surface="inverse"
      className="relative isolate -mt-(--layout-section-spacing) mb-16 text-foreground-inverse before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse"
    >
      <div className="grid items-center gap-12 py-14 md:grid-cols-[1.1fr_1fr] md:gap-6 md:py-20 lg:py-16">
        <div className="min-w-0">
          <Link
            href="/services"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-mineral hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All services
          </Link>
          <Eyebrow light>{service.category}</Eyebrow>
          <h1 className="typography-h1 max-w-[16ch] text-balance [overflow-wrap:anywhere] max-[375px]:typography-h2 md:max-lg:typography-h2">
            {service.title.slice(0, split)}
            <span className="text-jade">{service.title.slice(split)}</span>
          </h1>
          <p className="typography-body-large mt-6 max-w-[46ch] text-mineral">
            {pilot?.description ?? service.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="light">
              Start a project <ArrowUpRight size={17} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              variant="quiet"
              href={pilot ? "#service-guide" : "#related"}
              className="text-ivory hover:bg-forest"
            >
              {pilot ? "Explore the approach" : "Explore related services"}{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
        {image ? (
          <div className="relative aspect-[5/4]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1440px) 614px, (min-width: 768px) 46vw, 100vw"
              className="object-contain"
            />
          </div>
        ) : (
          <div className="relative isolate grid items-center md:aspect-[5/4]">
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 bg-radial from-jade/20 to-transparent to-70%"
            />
            {pilot ? (
              <PilotGraphic visual={pilot.heroVisual} />
            ) : (
              <DecisionDiagram service={service} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
