import type { PageCtaProps } from "@/components/shared/page-cta";
import type { ServiceSlug } from "./registry";

type Pair = [string, string];

/** The transitional narrative used by unfinished detail pages. */
export type ServiceNarrative = {
  heroImage?: { src: `/${string}`; alt: string };
  description: string;
  problem: string;
  outcome: string;
  context: string;
  capabilities: [Pair, Pair, Pair];
  process: [string, string, string];
  uses: Pair;
  technology: Pair;
  example: string;
  faq: [Pair, Pair];
  solution: string;
  industry: string;
  related: ServiceSlug;
  cta: string;
  diagram: ["workflow" | "interface" | "layers", string, string, string];
};

export type HeroVisual = "review" | "perimeter";
export type Section = { title: string; items: Pair[] };
export type ServiceFaq = { heading?: Pair; items: Pair[] };

// Only the data-driven pilot sections use this vocabulary. Bespoke compositions
// import their own sections rather than adding special cases to this union.
export type ServiceModule =
  | (Section & {
      kind:
        | "readiness"
        | "exposure"
        | "workflow"
        | "capabilities"
        | "uses"
        | "architecture"
        | "security"
        | "risk"
        | "scenario"
        | "evaluation"
        | "controls"
        | "ownership"
        | "response";
    })
  | ({ kind: "faq" } & ServiceFaq);

export type ServiceExperience = {
  structuredData?: "Service";
  heroVisual:
    | HeroVisual
    | {
        heading: string;
        emphasis: string;
        image: { src: `/${string}`; alt: string };
        primary: string;
        secondary: string;
        sections: Pair[];
      };
  description: string;
  metadata: { title: string; description: string };
  cta: string;
  action: string;
  closing?: Pick<PageCtaProps, "eyebrow" | "description" | "secondaryAction">;
};

export type Pilot = ServiceExperience & { modules: ServiceModule[] };
