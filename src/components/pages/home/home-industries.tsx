import { Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { industries } from "@/config/navigation";
import { contexts } from "@/content/homepage";
import { TextLink } from "./text-link";
import { section, heading } from "./styles";

export function HomeIndustries() {
  return (
    <section className={section}>
      <Eyebrow>Industries</Eyebrow>
      <h2 className={heading}>Designed for real environments</h2>
      <ul className="mb-8 grid gap-x-12 md:grid-cols-2">
        {industries.map(({ label, href }) => (
          <li key={href} className="border-t border-border">
            <details className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-3 py-4 font-semibold md:py-5 md:text-lg">
                {label}
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-normal motion-safe:ease-standard motion-reduce:transition-none"
                />
              </summary>
              <p className="typography-body mb-3 text-foreground">
                {contexts[href]}
              </p>
              <div className="pb-5">
                <TextLink href={href}>{`Explore ${label}`}</TextLink>
              </div>
            </details>
          </li>
        ))}
      </ul>
      <TextLink href="/industries">Explore all industries</TextLink>
    </section>
  );
}
