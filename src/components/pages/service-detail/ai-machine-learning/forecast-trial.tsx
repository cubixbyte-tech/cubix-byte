"use client";

import { useState } from "react";
import { Button, Eyebrow } from "@/components/ui";
import { samples } from "@/content/services/details/ai-machine-learning";

export function ForecastTrial() {
  const [index, setIndex] = useState(0);
  const sample = samples[index];
  const bars = [
    ["Last week’s rule", sample.rule],
    ["Model forecast", sample.model],
    ["Actual tickets", sample.actual],
  ] as const;

  return (
    <section id="trial" data-surface="inverse"
      className="grid scroll-mt-28 items-center gap-10 rounded-xl bg-surface-inverse p-6 text-ivory sm:p-10 lg:grid-cols-2 lg:p-14">
      <div>
        <Eyebrow light>Simulated support desk</Eyebrow>
        <h2 className="typography-h2">Does the forecast beat last week’s rule?</h2>
        <p className="mt-5 text-mineral">Compare two fictional weeks. The desk uses the previous week’s volume to plan staffing.</p>
        <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Test week">
          {samples.map(({ label }, i) => (
            <Button key={label} variant={i === index ? "light" : "quiet"}
              className={i === index ? "" : "border-mineral text-ivory hover:bg-forest"}
              aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</Button>
          ))}
        </div>
      </div>
      <figure aria-live="polite" aria-atomic="true" className="grid min-w-0 gap-5">
        {bars.map(([name, value], i) => (
          <div key={name}>
            <div className="flex justify-between gap-3"><span>{name}</span><strong>{value}</strong></div>
            <div aria-hidden className="mt-2 h-3 rounded-full bg-mineral/15">
              <div className={i === 1 ? "h-full rounded-full bg-jade" : "h-full rounded-full bg-mineral"}
                style={{ width: value + "%" }} />
            </div>
          </div>
        ))}
        <figcaption className="border-t border-mineral/30 pt-5">
          <strong>Tickets missed by the forecast · {Math.abs(sample.actual - sample.model)}</strong>
          <p className="mt-2 text-mineral">{sample.note}</p>
        </figcaption>
      </figure>
    </section>
  );
}
