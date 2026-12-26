import { Eyebrow } from "@/components/ui";
import type { Section } from "@/content/services/types";
export function CapabilityModule({ title, items }: Section) {
  return (
    <section className="grid gap-8 lg:grid-cols-[2fr_3fr]">
      <div>
        <Eyebrow>Capabilities</Eyebrow>
        <h2 className="typography-h2 text-balance">{title}</h2>
      </div>
      <dl>
        {items.map(([name, body]) => (
          <div
            key={name}
            className="grid gap-3 border-t border-border-strong py-5 md:grid-cols-[2fr_3fr]"
          >
            <dt className="typography-h5">{name}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
