"use client";

import { useState } from "react";
import { PackageCheck, CreditCard, Truck } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { commerceStages } from "@/content/services/details/ecommerce-development";

export function CommerceOrderDemo() {
  const [stage,setStage] = useState(0);
  const selected = commerceStages[stage];
  return (
    <section id="order" data-surface="inverse" className="relative isolate scroll-mt-24 py-12 text-ivory before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse lg:py-16">
      <Eyebrow light>Illustrative order lifecycle</Eyebrow>
      <h2 className="typography-h2 max-w-3xl">A purchase changes more than <span className="text-jade">the checkout screen.</span></h2>
      <p className="typography-body mt-4 max-w-2xl text-mineral">Follow one fictional order through inventory, payment and fulfillment. Notice which records change and when.</p>
      <div role="group" aria-label="Order lifecycle stage" className="mt-7 grid grid-cols-2 gap-2 md:grid-cols-4">{commerceStages.map((item,i)=><Button key={item.name} variant={stage===i?"light":"quiet"} aria-pressed={stage===i} onClick={()=>setStage(i)} className={stage===i?"":"border border-jade/50 text-ivory hover:bg-forest"}>{item.name}</Button>)}</div>
      <figure className="mt-7 rounded-xl border border-jade/40 bg-forest p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-mineral/30 pb-4"><p className="font-semibold">Sample order · CB-018</p><span className="typography-label text-jade">{selected.name}</span></div>
        <div className="grid gap-4 py-6 md:grid-cols-3">{[{title:"Inventory",value:selected.stock,Icon:PackageCheck},{title:"Payment",value:selected.payment,Icon:CreditCard},{title:"Fulfillment",value:selected.fulfillment,Icon:Truck}].map(({title,value,Icon})=><div key={title} className="rounded-md border border-jade/30 p-4"><Icon className="size-8 text-jade" strokeWidth={1.5} aria-hidden /><p className="mt-4 text-sm text-mineral">{title}</p><p className="mt-1 font-semibold text-ivory">{value}</p></div>)}</div>
        <p className="border-t border-mineral/30 pt-4 text-mineral" aria-live="polite">{selected.detail}</p>
        <figcaption className="mt-4 text-xs text-mineral">Concept simulation · no order, payment or stock is changed.</figcaption>
      </figure>
    </section>
  );
}
