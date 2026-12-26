export type HeroVisual = "record" | "review" | "perimeter";
type Pair = [string, string];
export type Section = { title: string; items: Pair[] };
export type ServiceModule =
  | (Section & {
      kind:
        | "problem"
        | "readiness"
        | "exposure"
        | "workflow"
        | "capabilities"
        | "process"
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
  | { kind: "faq"; items: Pair[] };
export type Pilot = {
  heroVisual: HeroVisual;
  description: string;
  metadata: { title: string; description: string };
  modules: ServiceModule[];
  cta: string;
  action: string;
};
