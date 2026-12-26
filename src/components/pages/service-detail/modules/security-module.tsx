import { Check } from "lucide-react";
import type { Section } from "@/content/services/types";
export function SecurityModule({ title, items }: Section) {
  return (
    <section className="border-y border-border-strong py-10">
      <h2 className="typography-h3">{title}</h2>
      <dl className="mt-8 space-y-6">
        {items.map(([name, body]) => (
          <div key={name} className="grid gap-2 md:grid-cols-[1fr_2fr]">
            <dt className="flex items-center gap-3 font-semibold">
              <Check aria-hidden className="size-5 text-primary" />
              {name}
            </dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
