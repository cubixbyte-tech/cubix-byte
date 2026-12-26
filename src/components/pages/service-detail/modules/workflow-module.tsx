import { ArrowRight } from "lucide-react";
import type { Section } from "@/content/services/types";
export function WorkflowModule({
  title,
  items,
  kind,
}: Section & { kind: "workflow" | "response" | "controls" }) {
  return (
    <section
      data-surface="inverse"
      className="relative isolate py-16 text-ivory before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse"
    >
      <h2 className="typography-h3 text-balance">{title}</h2>
      <ol
        className={
          kind === "controls"
            ? "mt-10 grid gap-3"
            : "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        }
      >
        {items.map(([name, body], i) => (
          <li
            key={name}
            className={
              kind === "controls"
                ? "grid gap-3 border-l-4 border-jade bg-forest p-5 sm:grid-cols-[1fr_2fr] sm:even:ml-10"
                : "border-t border-jade/60 pt-5"
            }
          >
            <h3 className="typography-h5 flex items-center gap-3 text-jade">
              <span className="typography-label">0{i + 1}</span>
              {name}
              {i < items.length - 1 && kind !== "controls" && (
                <ArrowRight
                  aria-hidden
                  className="ml-auto hidden size-5 lg:block"
                />
              )}
            </h3>
            <p
              className={
                kind === "controls" ? "text-mineral" : "mt-3 text-mineral"
              }
            >
              {body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
