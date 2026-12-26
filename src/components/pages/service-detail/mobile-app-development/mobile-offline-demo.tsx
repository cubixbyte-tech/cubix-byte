"use client";

import { useState } from "react";
import { Camera, Check, Cloud, CloudOff, ClipboardCheck, Wifi } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { offlineStages } from "@/content/services/details/mobile-app-development";

export function MobileOfflineDemo() {
  const [stage, setStage] = useState(0);
  const current = offlineStages[stage];
  const NetworkIcon = stage === 0 ? CloudOff : Wifi;
  return (
    <section id="offline" data-surface="inverse" className="relative isolate grid scroll-mt-24 items-center gap-10 py-12 text-ivory before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse lg:grid-cols-[1fr_1fr] lg:py-16">
      <div>
        <Eyebrow light>Illustrative field inspection</Eyebrow>
        <h2 className="typography-h2">The connection can drop.<br /><span className="text-jade">The work shouldn’t.</span></h2>
        <p className="typography-body mt-5 text-mineral">Try three states of an offline-first inspection. A local draft and a server-confirmed record are not the same thing.</p>
        <div role="group" aria-label="Choose connection state" className="mt-7 flex flex-wrap gap-2">
          {offlineStages.map((item, i) => <Button key={item.name} variant={stage === i ? "light" : "quiet"} aria-pressed={stage === i} className={stage === i ? "" : "border border-jade/50 text-ivory hover:bg-forest"} onClick={() => setStage(i)}>{item.name}</Button>)}
        </div>
        <div aria-live="polite" className="mt-7 border-l-2 border-jade pl-4">
          <p className="typography-h4 text-jade">{current.status}</p><p className="typography-body mt-2 text-mineral">{current.detail}</p>
        </div>
      </div>
      <figure className="grid min-w-0 justify-items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div aria-hidden="true" className="w-full max-w-[17rem] rounded-3xl border-4 border-border-strong bg-ivory p-4 text-foreground">
          <div className="mx-auto mb-4 h-2 w-14 rounded-full bg-forest" />
          <div className="flex items-center justify-between gap-2 text-xs font-semibold"><span>Inspection 024</span><span className="flex items-center gap-1 text-primary"><NetworkIcon size={14} />{current.network}</span></div>
          <div className="mt-5 rounded-lg bg-mineral p-4"><ClipboardCheck className="size-10 text-primary" /><p className="typography-h5 mt-3">Site inspection</p><p className="text-xs text-muted-foreground">Equipment check</p></div>
          <div className="mt-4 flex items-center gap-2 border-b border-border py-3 text-sm"><Check className="size-4 text-primary" /> Checklist complete</div>
          <div className="flex items-center gap-2 border-b border-border py-3 text-sm"><Camera className="size-4 text-primary" /> Photo attached</div>
          <div className="mt-5 flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-3 text-center text-sm font-semibold text-white">{stage === 2 ? <Check size={16} /> : <Cloud size={16} />}{current.status}</div>
        </div>
        <div aria-hidden="true" className="w-full max-w-[12rem] rounded-lg border border-jade/50 bg-forest p-4 text-center">
          <Cloud className="mx-auto size-8 text-jade" /><p className="mt-2 font-semibold">Server</p><p className="mt-2 text-sm text-mineral">{current.remote}</p>
        </div>
        <figcaption className="text-xs text-mineral sm:col-span-2">Concept demonstration · no data is transmitted.</figcaption>
      </figure>
    </section>
  );
}
