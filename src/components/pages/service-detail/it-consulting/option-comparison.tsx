"use client";

import { useState } from "react";
import { ArrowDownRight, Compass, Layers, PackageCheck, Hammer } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { optionCases } from "@/content/services/details/it-consulting";

const icons = [Layers, PackageCheck, Hammer];

export function OptionComparison() {
  const [selected, setSelected] = useState(0);
  const scenario = optionCases[selected];
  return (
    <section id="options" className="scroll-mt-28 border-y border-border-strong py-10 lg:py-14">
      <div className="grid gap-6 md:grid-cols-2">
        <div><Eyebrow>Illustrative decision studio</Eyebrow><h2 className="typography-h2">One decision, three credible paths.</h2></div>
        <p className="self-end max-w-xl">Compare extending, buying and building a customer portal as the business priority changes. The example is not a recommendation for a particular company.</p>
      </div>
      <div role="group" aria-label="Decision priority" className="my-8 flex flex-wrap gap-2">
        {optionCases.map(({ label }, i) => <Button key={label} variant={i === selected ? "primary" : "outline"} aria-pressed={i === selected} onClick={() => setSelected(i)}>{label}</Button>)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="flex gap-4 rounded-lg bg-mineral p-5"><Compass aria-hidden className="size-7 shrink-0 text-primary" /><p className="font-semibold">{scenario.focus}</p></div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {scenario.options.map(([name, body], i) => {
            const Icon = icons[i];
            return <article key={name} className="min-w-0 rounded-lg border border-border bg-surface p-6">
              <ArrowDownRight aria-hidden className="mb-4 size-5 text-primary" />
              <Icon aria-hidden className="size-10 text-primary" />
              <h3 className="typography-h4 mt-5">{name}</h3><p className="mt-3">{body}</p>
            </article>;
          })}
        </div>
        <div data-surface="inverse" className="mt-6 rounded-lg bg-surface-inverse p-6 text-ivory"><p className="typography-label text-jade">Evidence before commitment</p><p className="mt-2 font-semibold">{scenario.evidence}</p></div>
      </div>
    </section>
  );
}
