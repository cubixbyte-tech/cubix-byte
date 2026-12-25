import {
  CodeXml,
  Workflow,
  Cloud,
  Layers,
  Users,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { serviceCategories } from "@/config/navigation";
import { capabilities } from "@/content/homepage";
import { TextLink } from "./text-link";

const capabilityIcons = [
  CodeXml,
  Workflow,
  Cloud,
  Layers,
  Users,
  ChartNoAxesColumnIncreasing,
];
export function HomeCapabilities() {
  return (
    <section id="capabilities" className="py-12 md:py-20 xl:py-24 scroll-mt-20">
      <Eyebrow>Capabilities</Eyebrow>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5 md:mb-10">
        <h2 className="typography-h2 mt-3 max-w-[20ch] text-balance">The parts that make the whole work</h2>
        <ButtonLink href="/services" variant="outline">
          Explore all services
        </ButtonLink>
      </div>
      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {serviceCategories.map(({ label, items }, index) => {
          const Icon = capabilityIcons[index];
          return (
            <div
              key={label}
              className="flex flex-col items-start bg-surface p-6 xl:p-8"
            >
              <Icon aria-hidden="true" className="mb-5 size-11 rounded-md bg-surface-muted p-2 text-primary" />
              <h3 className="typography-h5">{label}</h3>
              <p className="typography-body mt-3 mb-6 grow text-muted-foreground">
                {capabilities[label]}
              </p>
              <TextLink href={items[0].href}>{items[0].label}</TextLink>
            </div>
          );
        })}
      </div>
    </section>
  );
}
