import Link from "next/link";
import {
  ArrowUpRight,
  CodeXml,
  Workflow,
  Cloud,
  Layers,
  UsersRound,
  ChartNoAxesCombined,
} from "lucide-react";
import { serviceCategories } from "@/config/navigation";
import { Eyebrow } from "@/components/ui";
import { categoryNotes } from "./content";

const icons = [
  CodeXml,
  Workflow,
  Cloud,
  Layers,
  UsersRound,
  ChartNoAxesCombined,
];
export function ServicesCapabilityMap() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-24 [anchor-name:--ribbon-middle]"
    >
      <Eyebrow>Capability map</Eyebrow>
      <h2 className="typography-h2 mb-10">Six ways we help</h2>
      {serviceCategories.map(({ label, items }, index) => {
        const Icon = icons[index];
        return (
          <div
            key={label}
            className="grid gap-5 border-t border-border-strong py-8 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-10"
          >
            <h3 className="typography-h4 flex items-start gap-4">
              <Icon
                className="mt-1 size-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              {label}
            </h3>
            <p className="typography-body max-w-[48ch] text-foreground">
              {categoryNotes[label]}
            </p>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 font-semibold hover:underline"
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
