"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Database, Server, Shuffle } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { transitionStages } from "@/content/services/details/software-modernization";

export function MigrationPreview() {
  const [stage,setStage]=useState(0);
  const current=transitionStages[stage];
  return (
    <section id="transition" className="scroll-mt-24 rounded-xl bg-surface-muted p-5 sm:p-8 lg:p-12">
      <div className="grid items-end gap-6 lg:grid-cols-[1fr_.9fr]"><div><Eyebrow>Illustrative phased migration</Eyebrow><h2 className="typography-h2">Change the implementation. <span className="text-primary">Keep the contract.</span></h2></div><p className="typography-body">Follow one invoice-calculation capability through an incremental transition. The consumer interface remains stable while the system behind it changes.</p></div>
      <div role="group" aria-label="Migration stage" className="mt-6 flex flex-wrap gap-2">{transitionStages.map((item,i)=><Button key={item.name} variant={stage===i?"primary":"outline"} aria-pressed={stage===i} onClick={()=>setStage(i)}>{item.name}</Button>)}</div>
      <figure className="mt-6 grid gap-4 rounded-xl border border-border bg-white p-4 sm:p-7">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-ivory p-4"><Database className="size-7 shrink-0 text-primary" aria-hidden /><div><p className="text-xs text-muted-foreground">Stable consumer contract</p><p className="font-semibold">Invoice request</p></div></div>
        <div className="flex items-center justify-center gap-2 text-sm text-primary"><ArrowDown size={18} aria-hidden /><Shuffle size={18} aria-hidden /><span>Routes to: {current.route}</span></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={`rounded-lg border p-4 ${stage<2?"border-primary bg-mineral/40":"border-border bg-ivory"}`}><Server className="size-8 text-primary" aria-hidden /><p className="mt-3 font-semibold">Existing system</p><p className="mt-1 text-sm">{current.old}</p></div>
          <div className={`rounded-lg border p-4 ${stage===2?"border-primary bg-mineral/40":"border-border bg-ivory"}`}><Server className="size-8 text-primary" aria-hidden /><p className="mt-3 font-semibold">New service</p><p className="mt-1 text-sm">{current.next}</p></div>
        </div>
        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-primary"><ArrowRight size={18} aria-hidden /> Same expected invoice response</div>
        <p className="border-t border-border pt-4 text-sm text-muted-foreground" aria-live="polite">{current.detail}</p>
        <figcaption className="text-xs text-muted-foreground">Concept only · no real traffic is routed and no data is migrated.</figcaption>
      </figure>
    </section>
  );
}
