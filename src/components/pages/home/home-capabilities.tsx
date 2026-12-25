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
import { heading } from "./styles";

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
    <section id="capabilities" className="py-16 md:py-24 scroll-mt-20">
      <Eyebrow>Capabilities</Eyebrow>
      <h2 className={heading}>The parts that make the whole work</h2>
      <div className="mb-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {serviceCategories.map(({ label, items }, index) => {
          const Icon = capabilityIcons[index];
          return (
            <div
              key={label}
              className="flex flex-col items-start bg-surface p-6 xl:p-8"
            >
              <Icon aria-hidden="true" className="mb-5 size-8 text-primary" />
              <h3 className="typography-h5">{label}</h3>
              <p className="typography-body my-4 grow text-muted-foreground">
                {capabilities[label]}
              </p>
              <TextLink href={items[0].href}>{items[0].label}</TextLink>
            </div>
          );
        })}
      </div>
      <ButtonLink href="/services" variant="outline">
        Explore all services
      </ButtonLink>
    </section>
  );
}
