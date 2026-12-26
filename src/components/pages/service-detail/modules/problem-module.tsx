import type { Section } from "../service-detail-types";
import { Eyebrow } from "@/components/ui";

export function ProblemModule({
  kind,
  title,
  items,
}: Section & { kind: "problem" | "readiness" | "exposure" }) {
  if (kind === "readiness")
    return (
      <section className="grid gap-8 lg:grid-cols-[2fr_3fr]">
        <div>
          <Eyebrow>Readiness check</Eyebrow>
          <h2 className="typography-h2 text-balance">{title}</h2>
          <p className="mt-6 max-w-sm">
            Check what you can demonstrate today. Start with the first
            unanswered question.
          </p>
        </div>
        <fieldset className="divide-y divide-border-strong border-y border-border-strong">
          <legend className="sr-only">{title}</legend>
          {items.map(([name, body]) => (
            <label key={name} className="flex cursor-pointer gap-5 py-5">
              <input
                type="checkbox"
                className="mt-1 size-6 shrink-0 accent-primary"
              />
              <span>
                <strong className="typography-h5 block">{name}</strong>
                {body}
              </span>
            </label>
          ))}
        </fieldset>
      </section>
    );
  if (kind === "exposure")
    return (
      <section>
        <Eyebrow>Exposure map</Eyebrow>
        <h2 className="typography-h2">{title}</h2>
        <ol className="mt-10 grid lg:grid-cols-5">
          {items.map(([name, body], i) => (
            <li
              key={name}
              className="relative border-primary pb-6 pl-8 last:border-transparent max-lg:ml-2 max-lg:border-l lg:border-t lg:pt-8 lg:pr-6 lg:pl-0"
            >
              <span
                aria-hidden
                className="absolute -left-2 size-4 rounded-full bg-primary ring-4 ring-mineral lg:-top-2 lg:left-0"
              />
              <h3 className="typography-h5">
                {i + 1}. {name}
              </h3>
              <p className="mt-3">{body}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  return (
    <section className="grid gap-10 lg:grid-cols-2">
      <div>
        <Eyebrow>The business problem</Eyebrow>
        <h2 className="typography-h2 max-w-[16ch]">{title}</h2>
      </div>
      <dl>
        {items.map(([name, body]) => (
          <div
            key={name}
            className="grid gap-2 border-t border-border-strong py-5 sm:grid-cols-[1fr_2fr]"
          >
            <dt className="font-semibold text-primary">{name}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
