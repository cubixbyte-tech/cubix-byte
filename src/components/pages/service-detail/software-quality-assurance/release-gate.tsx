"use client";

import { useState } from "react";
import { CheckCircle2, CircleHelp, XCircle } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { releaseCases, gateChecks } from "@/content/services/details/software-quality-assurance";

export function ReleaseGate() {
  const [selected, setSelected] = useState(0);
  const scenario = releaseCases[selected];
  return (
    <section id="release-gate" className="grid scroll-mt-28 items-start gap-8 lg:grid-cols-[1fr_1.35fr]">
      <div>
        <Eyebrow>Illustrative QA dashboard</Eyebrow>
        <h2 className="typography-h2">When is a release ready?</h2>
        <p className="mt-4">A fictional reservation system has four agreed checks. Explore three results and see why one failed or unknown check can change the release decision.</p>
        <div role="group" aria-label="Test result scenario" className="mt-6 grid gap-2">
          {releaseCases.map(({ label }, i) => <Button key={label} variant={selected === i ? "primary" : "outline"} aria-pressed={selected === i} onClick={() => setSelected(i)} className="justify-start">{label}</Button>)}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="min-w-0 rounded-xl border border-border bg-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-5">
          <div><p className="typography-label text-muted-foreground">Test run / sample</p><h3 className="typography-h3 mt-2">Reservation checkout</h3></div>
          <p className="font-semibold">{scenario.results.filter((r) => r === "Pass").length} / {gateChecks.length} passed</p>
        </div>
        <ul className="divide-y divide-border">
          {gateChecks.map((check, i) => {
            const result = scenario.results[i];
            const Icon = result === "Pass" ? CheckCircle2 : result === "Fail" ? XCircle : CircleHelp;
            return <li className="flex items-center justify-between gap-3 py-4" key={check}><span>{check}</span><span className="flex shrink-0 items-center gap-2 font-semibold"><Icon aria-hidden className={result === "Pass" ? "size-5 text-primary" : "size-5 text-foreground"} />{result}</span></li>;
          })}
        </ul>
        <div data-surface="inverse" className="mt-4 rounded-lg bg-surface-inverse p-5 text-ivory"><p className="typography-label text-jade">Release recommendation</p><p className="typography-h4 mt-2">{scenario.decision}</p><p className="mt-2 text-mineral">{scenario.note}</p></div>
      </div>
    </section>
  );
}
