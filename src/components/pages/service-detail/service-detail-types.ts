export type HeroVisual = "review" | "perimeter";
type Pair = [string, string];
export type Section = { title: string; items: Pair[] };
export type ServiceModule =
  | {
      kind:
        | "problem"
        | "approach"
        | "simulation"
        | "process"
        | "applications"
        | "technology"
        | "safeguards"
        | "collaborations";
    }
  | { kind: "capabilities" | "architecture"; explorer: true }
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
  | { kind: "related"; slugs: string[] }
  | { kind: "faq"; heading?: [string, string]; items: Pair[] };
export type Pilot = {
  structuredData?: "Service";
  heroVisual:
    | HeroVisual
    | {
        heading: string;
        emphasis: string;
        image: { src: `/${string}`; alt: string };
        primary: string;
        secondary: string;
        sections: [string, string][];
      };
  description: string;
  metadata: { title: string; description: string };
  modules: ServiceModule[];
  cta: string;
  action: string;
  closing?: Pick<
    import("@/components/shared/page-cta").PageCtaProps,
    "eyebrow" | "description" | "secondaryAction"
  >;
};
