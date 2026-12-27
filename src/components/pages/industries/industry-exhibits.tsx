"use client";

import { useState } from "react";
import { CircleAlert, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui";
import { ExhibitIntro, type Exhibit } from "./exhibit-intro";

export function FinanceDecision({ exhibit }: { exhibit: Exhibit }) {
  const [active, setActive] = useState(1);
  return <section className="grid gap-8 rounded-xl bg-surface-inverse p-6 text-foreground-inverse sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
    <ExhibitIntro exhibit={exhibit} light />
    <div className="min-w-0 rounded-lg bg-background p-5 text-foreground sm:p-7">
      <div className="flex items-center justify-between gap-3 border-b border-border-strong pb-4"><span className="typography-label">Payment review · case 018</span><CircleAlert className="shrink-0 text-primary" size={19} aria-hidden="true" /></div>
      <ul className="mt-3 divide-y divide-border">{exhibit.items.map((item,i)=><li key={item.label}><button aria-pressed={active===i} onClick={()=>setActive(i)} className="grid min-h-12 w-full grid-cols-[1fr_auto] items-center gap-2 py-3 text-left typography-body-small"><span className={active===i?"font-semibold text-primary":"font-medium"}>{item.label}</span><span className="text-muted-foreground">{item.value}</span></button></li>)}</ul>
      <div className="mt-5 rounded-lg bg-surface-muted p-4" aria-live="polite"><p className="typography-body font-semibold">{exhibit.items[active].value}</p><p className="typography-body-small mt-2 text-foreground">{exhibit.items[active].detail}</p></div>
    </div>
  </section>;
}

export function RetailAvailability({ exhibit }: { exhibit: Exhibit }) {
  const [reserved,setReserved]=useState(3);
  const available=12-reserved-2;
  return <section className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
    <ExhibitIntro exhibit={exhibit}/>
    <div className="rounded-xl border border-border bg-surface p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3"><span className="typography-label">Inventory · example SKU</span><span className="typography-body-small text-muted-foreground">No live stock</span></div>
      <div className="mt-6 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg bg-surface-muted p-3"><p className="typography-h3">12</p><p className="typography-caption text-muted-foreground">On hand</p></div>
        <div className="rounded-lg bg-surface-muted p-3"><p className="typography-h3">{reserved}</p><p className="typography-caption text-muted-foreground">Reserved</p></div>
        <div className="rounded-lg bg-surface-muted p-3"><p className="typography-h3">2</p><p className="typography-caption text-muted-foreground">Held</p></div>
      </div>
      <div aria-hidden="true" className="mt-5 grid grid-cols-12 gap-1">{Array.from({length:12},(_,i)=><div key={i} className={`h-7 rounded-sm ${i<available?"bg-primary":i<available+reserved?"bg-foreground":"border border-border-strong bg-surface-muted"}`}/> )}</div>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4" aria-live="polite"><div><p className="typography-label text-muted-foreground">Available to promise</p><p className="typography-display text-primary">{available}</p></div><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={()=>setReserved(Math.max(0,reserved-1))} disabled={reserved===0}>Release one</Button><Button onClick={()=>setReserved(Math.min(10,reserved+1))} disabled={reserved===10}>Reserve one</Button></div></div>
      <p className="typography-body-small mt-3 text-muted-foreground">Change the illustrative reservation count to see the remaining quantity.</p>
    </div>
  </section>;
}

export function TravelChange({ exhibit }: { exhibit: Exhibit }) {
  const [showChange,setShowChange]=useState(false);
  return <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"><ExhibitIntro exhibit={exhibit}/><div className="rounded-xl border border-border bg-surface p-5 sm:p-7"><div className="flex items-center justify-between gap-4 border-b border-border pb-4"><p className="typography-label">Reservation · example</p><span className="typography-body-small text-primary">Original confirmed</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2">{exhibit.items.slice(0,2).map((item,i)=><div key={item.label} className={`rounded-lg border p-4 ${i===0?"border-border-strong bg-surface-muted":"border-border"}`}><p className="typography-label text-muted-foreground">{item.label}</p><h3 className="typography-h4 mt-2">{item.value}</h3><p className="typography-body-small mt-3 text-muted-foreground">{item.detail}</p></div>)}</div><div className="mt-5" aria-live="polite"><p className="typography-body font-semibold">{showChange?exhibit.items[2].value:exhibit.items[3].value}</p><p className="typography-body-small mt-2 text-muted-foreground">{showChange?exhibit.items[2].detail:exhibit.items[3].detail}</p></div><Button className="mt-5" variant="outline" onClick={()=>setShowChange(!showChange)}>{showChange?"Return to confirmed booking":"Review requested change"}</Button></div></section>;
}

export function TenantBoundary({ exhibit }: { exhibit: Exhibit }) {
  const [selected,setSelected]=useState(0);
  return <section className="rounded-xl border border-border bg-surface-muted p-6 sm:p-10"><ExhibitIntro exhibit={exhibit}/><div className="mt-8 grid gap-5 lg:grid-cols-2"><div className="space-y-3">{exhibit.items.map((item,i)=><button key={item.label} onClick={()=>setSelected(i)} aria-pressed={selected===i} className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-lg border p-4 text-left typography-body-small ${selected===i?"border-primary bg-background font-semibold":"border-border-strong bg-surface"}`}><span>{item.label}</span><span className="text-right">{item.value}</span></button>)}</div><div className="flex flex-col justify-center rounded-lg bg-surface p-7" aria-live="polite"><ShieldCheck size={38} className="text-primary" aria-hidden="true"/><p className="typography-label mt-5 text-muted-foreground">Access decision</p><h3 className="typography-h3 mt-2">{exhibit.items[selected].value}</h3><p className="typography-body mt-4 text-muted-foreground">{exhibit.items[selected].detail}</p></div></div></section>;
}
