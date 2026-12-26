"use client";

import { useState } from "react";
import { CalendarDays, Check, Monitor, Smartphone } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";

/** A visual explanation, not a live booking form. */
export function WebResponsivePreview() {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  const mobile = view === "mobile";
  return (
    <section id="responsive" className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-[.75fr_1.25fr]">
      <div>
        <Eyebrow>Responsive experience</Eyebrow>
        <h2 className="typography-h2">One journey.<br /><span className="text-primary">Different screens.</span></h2>
        <p className="typography-body mt-5 max-w-lg">A booking journey should remain understandable on a wide monitor or a small phone. Change the preview to see how layout can adapt without changing the task.</p>
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose preview size">
          <Button variant={mobile ? "outline" : "primary"} aria-pressed={!mobile} onClick={() => setView("desktop")}><Monitor size={18} aria-hidden /> Desktop</Button>
          <Button variant={mobile ? "primary" : "outline"} aria-pressed={mobile} onClick={() => setView("mobile")}><Smartphone size={18} aria-hidden /> Mobile</Button>
        </div>
        <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">{mobile ? "Mobile: the booking steps stack in reading order." : "Desktop: availability and session details sit side by side when space allows."}</p>
      </div>
      <figure className="min-w-0 rounded-xl bg-surface-muted p-4 sm:p-8">
        <div className={`mx-auto overflow-hidden rounded-xl border border-border-strong bg-white shadow-md motion-safe:transition-[max-width] duration-normal ${mobile ? "max-w-[18rem]" : "max-w-full"}`} aria-hidden="true">
          <div className="flex items-center gap-2 border-b border-border bg-ivory px-4 py-3">
            {[0,1,2].map(n => <span key={n} className="size-2 rounded-full bg-primary/60" />)}
            <span className="ml-2 truncate text-xs text-muted-foreground">studio / appointments</span>
          </div>
          <div className="p-4 sm:p-6">
            <div className="mb-5 border-b border-border pb-4"><span className="typography-label text-primary">Design consultation</span><p className="typography-h4 mt-2">Reserve a time.</p></div>
            <div className={`grid gap-4 ${mobile ? "" : "sm:grid-cols-[1.15fr_.85fr]"}`}>
              <div className="rounded-md border border-border p-3">
                <div className="flex items-center gap-2 text-sm font-semibold"><CalendarDays size={16} className="text-primary" /> Available dates</div>
                <div className="mt-4 grid grid-cols-5 gap-1">
                  {[15,16,17,18,19,22,23,24,25,26].map(day => <span key={day} className={`grid aspect-square place-items-center rounded text-xs ${day === 23 ? "bg-primary text-white" : "bg-mineral/55"}`}>{day}</span>)}
                </div>
              </div>
              <div className="flex flex-col justify-between gap-4 rounded-md bg-ivory p-3">
                <div><p className="text-sm font-semibold">23 · 10:30</p><p className="mt-1 text-xs text-muted-foreground">30 minute session</p></div>
                <div className="flex items-center gap-2 rounded bg-mineral p-2 text-xs font-semibold"><Check size={14} className="shrink-0 text-primary" /> Time selected</div>
              </div>
            </div>
          </div>
        </div>
        <figcaption className="mt-4 text-center text-xs text-muted-foreground">Illustrative booking layout · not a live booking system</figcaption>
      </figure>
    </section>
  );
}
