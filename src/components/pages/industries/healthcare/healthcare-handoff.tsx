"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { healthcare } from "@/content/industries/healthcare";

export function HealthcareHandoff() {
  const [active, setActive] = useState(0);
  const stage = healthcare.handoffs[active];
  return (
    <section data-surface="inverse" className="rounded-xl bg-surface-inverse p-6 text-foreground-inverse sm:p-10 lg:p-12">
      <Eyebrow light>Illustrative workflow · no real patient data</Eyebrow>
      <h2 className="typography-h2 mt-4 max-w-[24ch]">Follow one appointment from request to follow-up.</h2>
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <ol className="space-y-3" aria-label="Appointment stages">
          {healthcare.handoffs.map((item, i) => (
            <li key={item.title}>
              <button type="button" aria-pressed={active === i} onClick={() => setActive(i)} className={`flex min-h-12 w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors ${active === i ? "border-white bg-white text-foreground" : "border-white/40 text-white hover:bg-white/10"}`}>
                <span className="typography-label">{String(i + 1).padStart(2, "0")}</span>
                <span className="typography-body flex-1 font-semibold">{item.title}</span>
                {active === i && <ArrowRight size={18} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ol>
        <div className="rounded-lg bg-background p-5 text-foreground sm:p-7" aria-live="polite" aria-atomic="true">
          <p className="typography-label text-primary">{stage.actor}</p>
          <h3 className="typography-h3 mt-3">{stage.title}</h3>
          <p className="typography-body mt-4 text-muted-foreground">{stage.detail}</p>
          <div className="mt-6 flex items-center gap-2 border-y border-border py-4">
            <CheckCircle2 size={20} className="shrink-0 text-primary" aria-hidden="true" />
            <p className="typography-body-small font-semibold">{stage.next}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button variant="outline" disabled={active === 0} onClick={() => setActive(active - 1)}>Previous</Button>
            <Button disabled={active === healthcare.handoffs.length - 1} onClick={() => setActive(active + 1)}>Next stage</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
