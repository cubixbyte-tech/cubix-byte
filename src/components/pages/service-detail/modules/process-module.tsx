import type { Section } from "../service-detail-types";
import { Eyebrow } from "@/components/ui";
export function ProcessModule({
  title,
  items,
  kind,
}: Section & { kind: "process" | "ownership" | "scenario" }) {
  return (
    <section className="grid gap-10 lg:grid-cols-2">
      <div>
        <Eyebrow>
          {kind === "scenario"
            ? "Incident rehearsal"
            : kind === "ownership"
              ? "Operating model"
              : "Delivery"}
        </Eyebrow>
        <h2 className="typography-h2 max-w-[17ch]">{title}</h2>
      </div>
      <ol>
        {items.map(([name, body], i) => (
          <li
            key={name}
            className="relative ml-5 border-l border-primary pb-8 pl-9 last:border-transparent last:pb-0"
          >
            <span
              aria-hidden
              className="typography-label absolute top-0 -left-5 grid size-10 place-items-center rounded-full bg-forest text-jade"
            >
              0{i + 1}
            </span>
            <h3 className="typography-h5">{name}</h3>
            <p className="mt-2">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
