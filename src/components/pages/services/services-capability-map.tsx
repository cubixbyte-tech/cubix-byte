import Link from "next/link";
import {
  ArrowUpRight,
  CodeXml,
  Workflow,
  Cloud,
  Layers,
  UsersRound,
  ChartNoAxesCombined,
  Headset,
  type LucideIcon,
} from "lucide-react";
import { serviceCategories } from "@/config/navigation";
import { Eyebrow } from "@/components/ui";
import { categoryNotes } from "@/content/services/overview";
import type { ServiceCategoryId } from "@/content/services/registry";

const icons: Record<ServiceCategoryId, LucideIcon> = {
  "software-engineering": CodeXml,
  "ai-automation": Workflow,
  "cloud-security-strategy": Cloud,
  "product-experience": Layers,
  "engineering-delivery": UsersRound,
  "digital-growth": ChartNoAxesCombined,
  "business-operations-support": Headset,
};
export function ServicesCapabilityMap() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-24 [anchor-name:--ribbon-middle]"
    >
      <Eyebrow>Capability map</Eyebrow>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="typography-h2">Our areas of expertise</h2>
        <p className="typography-body text-muted-foreground">Explore each service in detail.</p>
      </div>
      {serviceCategories.map(({ id, label, items }) => {
        const Icon = icons[id];
        return (
          <div
            key={id}
            id={id}
            className="grid scroll-mt-28 gap-5 border-t border-border-strong py-8 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-10"
          >
            <h3 className="typography-h4 flex items-start gap-4">
              <Icon
                className="mt-1 size-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              {label}
            </h3>
            <p className="typography-body max-w-[48ch] text-foreground">
              {categoryNotes[id]}
            </p>
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center justify-between gap-3 py-2 font-semibold hover:text-primary hover:underline"
                  >
                    {item.label}
                    <ArrowUpRight
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
