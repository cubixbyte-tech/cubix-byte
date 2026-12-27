import { Eyebrow } from "@/components/ui";
import type { IndustryProfile } from "@/content/industries/types";

export type Exhibit = IndustryProfile["exhibit"];
export function ExhibitIntro({ exhibit, light = false }: { exhibit: Exhibit; light?: boolean }) {
  return <div><Eyebrow light={light}>Illustrative scenario</Eyebrow><h2 className="typography-h2 mt-4 max-w-[29ch] text-balance">{exhibit.title}</h2><p className={`typography-body mt-4 max-w-[65ch] ${light ? "text-foreground-inverse" : "text-muted-foreground"}`}>{exhibit.description}</p></div>;
}
