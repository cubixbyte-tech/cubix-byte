"use client";
import { useState } from "react";
import { scenarios } from "@/content/services/details/business-communication-voip";
import { ArrowDown, PhoneCall } from "lucide-react";
export function CallRouting(){
 const [selected,setSelected]=useState(0);const scenario=scenarios[selected];
 return <section id="capabilities" className="grid scroll-mt-28 gap-8 rounded-xl bg-surface-inverse p-5 text-ivory sm:p-10 lg:grid-cols-[1fr_1fr]" data-surface="inverse">
  <div><p className="typography-label text-jade">Interactive call-flow study</p><h2 className="typography-h2 mt-3">The next ring should have a purpose.</h2><p className="mt-4 text-mineral">Choose a situation to see an illustrative dispatch routing rule. Real configuration depends on the selected provider and approved workflow.</p><fieldset className="mt-6 space-y-2"><legend className="mb-3 font-semibold">Incoming call scenario</legend>{scenarios.map((s,i)=><label key={s.name} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-mineral/30 p-3 has-checked:border-jade"><input type="radio" name="call-scenario" checked={selected===i} onChange={()=>setSelected(i)} className="accent-jade"/>{s.name}</label>)}</fieldset></div>
  <div aria-live="polite" className="rounded-lg border border-mineral/30 bg-forest p-5"><PhoneCall aria-hidden className="mx-auto mb-4 size-8 text-jade"/><ol>{scenario.steps.map((step,i)=><li key={step} className="text-center">{i>0&&<ArrowDown aria-hidden className="mx-auto my-2 size-5 text-jade"/>}<div className="rounded-md border border-mineral/30 p-3 text-sm font-semibold">{step}</div></li>)}</ol><p className="mt-5 text-sm text-mineral">{scenario.outcome}</p></div>
 </section>;
}
