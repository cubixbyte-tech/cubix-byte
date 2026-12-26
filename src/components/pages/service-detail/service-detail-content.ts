import { pilots } from "@/content/service-pilots";
import { servicePages } from "./content";

export function serviceDetail(slug: string) {
  const service = servicePages.get(slug);
  if (!service) return;
  const pilot = pilots[slug];
  return { service, pilot, metadata: pilot?.metadata ?? service };
}
