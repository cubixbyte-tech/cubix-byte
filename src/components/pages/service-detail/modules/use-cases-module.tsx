import type { Section } from "@/content/services/types";
import { Eyebrow } from "@/components/ui";
export function UseCasesModule({ title, items }: Section) {
  return (
    <section>
      <Eyebrow>Practical examples</Eyebrow>
      <h2 className="typography-h3">{title}</h2>
      <dl className="mt-8 grid gap-8 md:grid-cols-3">
        {items.map(([name, body]) => (
          <div className="border-t border-primary pt-5" key={name}>
            <dt className="typography-h5">{name}</dt>
            <dd className="mt-3">{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
