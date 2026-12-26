"use client";

import { useState } from "react";
import { ArrowDown, Database, ListFilter, Truck } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { figures } from "@/content/services/details/data-engineering-analytics";

export function MetricTrace() {
  const [index, setIndex] = useState(0);
  const { events, duplicates, late, note } = figures[index];
  const total = events - duplicates;
  return (
    <section id="lineage" className="scroll-mt-28">
      <Eyebrow>Sample delivery report</Eyebrow>
      <h2 className="typography-h2">Trace a delivery count back to its scans.</h2>
      <div role="group" aria-label="Feed condition" className="my-6 flex flex-wrap gap-2">
        {figures.map(({ label }, i) => (
          <Button key={label} variant={index === i ? "primary" : "outline"}
            aria-pressed={index === i} onClick={() => setIndex(i)}>{label}</Button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2" aria-live="polite" aria-atomic="true">
        <ol className="rounded-xl border border-border bg-white p-6 sm:p-9">
          <li className="flex items-center gap-3"><Database aria-hidden className="shrink-0 text-primary" />Completed scans<strong className="ml-auto">{events}</strong></li>
          <li className="my-5">
            <ArrowDown aria-hidden className="mb-5 text-primary" />
            <div className="flex items-center gap-3"><ListFilter aria-hidden className="shrink-0 text-primary" />Repeated IDs<strong className="ml-auto">−{duplicates}</strong></div>
          </li>
          <li className="flex items-center gap-3 border-t border-border pt-5"><Truck aria-hidden className="shrink-0 text-primary" />Unique scans<strong className="ml-auto">{total}</strong></li>
        </ol>
        <div className="rounded-xl bg-mineral p-6 sm:p-9">
          <p className="typography-label">Today’s completed deliveries</p>
          <p className="typography-h2 my-4">{late ? "On hold" : total}</p>
          <p>{note}</p>
        </div>
      </div>
    </section>
  );
}
