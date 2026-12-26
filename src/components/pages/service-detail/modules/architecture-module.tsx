import type { Section } from "@/content/services/types";
import { ArrowDown } from "lucide-react";
export function ArchitectureModule({ title, items }: Section) {
  return (
    <section className="grid items-center gap-10 bg-mineral p-6 md:p-12 lg:grid-cols-2">
      <h2 className="typography-h2 text-balance">{title}</h2>
      <ol>
        {items.map(([name, body], i) => (
          <li key={name}>
            {i > 0 && <ArrowDown className="my-3 text-primary" aria-hidden />}
            <h3 className="typography-h5">{name}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
