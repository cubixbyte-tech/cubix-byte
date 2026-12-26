"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { CalendarDays, CheckCircle2, Clock, ArrowLeft } from "lucide-react";

const times = ["09:00", "10:30", "14:00"];

export function JourneyPrototype() {
  const [time, setTime] = useState(times[0]);
  const [review, setReview] = useState(false);
  return (
    <section id="prototype" className="grid scroll-mt-28 items-center gap-8 rounded-xl bg-mineral p-5 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="typography-label text-muted-foreground">Interactive design study</p>
        <h2 className="typography-h2 mt-3">A decision, not a guessing game.</h2>
        <p className="mt-4">Try choosing and reviewing an appointment. A clear time zone, an explicit next step and a reversible decision make this illustrative journey easier to understand.</p>
        <ul className="mt-6 space-y-3 text-sm">
          {["Visible availability before commitment", "Context retained during review", "An edit path without starting over"].map((item) => <li key={item} className="flex items-center gap-2"><CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden />{item}</li>)}
        </ul>
      </div>
      <div className="overflow-hidden rounded-xl border border-border-strong bg-white shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b border-border p-4"><span className="flex items-center gap-2 font-semibold"><CalendarDays aria-hidden size={18} /> Appointment</span><span className="text-sm text-muted-foreground">Demo only</span></div>
        <div className="p-5 sm:p-8">
          <div className="mb-5 flex items-center gap-3 text-sm"><span className={review ? "text-muted-foreground" : "font-semibold text-primary"}>Choose time</span><span aria-hidden>→</span><span className={review ? "font-semibold text-primary" : "text-muted-foreground"}>Review</span></div>
          <div aria-live="polite"><h3 className="typography-h4">{review ? "Review your selection" : "Tuesday, 12 January"}</h3><p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><Clock size={16} aria-hidden />{review ? time + " · 30 minutes · UTC" : "30-minute appointments · UTC"}</p></div>
          {!review ? <fieldset className="mt-6"><legend className="mb-3 text-sm font-semibold">Available times</legend><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{times.map((t) => <label key={t} className="flex cursor-pointer items-center gap-2 rounded-md border border-border-strong p-3 has-checked:border-primary has-checked:bg-mineral"><input type="radio" name="demo-time" checked={time === t} onChange={() => setTime(t)} className="accent-primary" />{t}</label>)}</div><p className="mt-3 text-sm text-muted-foreground">12:00 unavailable — choose an alternative.</p></fieldset> : <p className="mt-6 rounded-md bg-mineral p-4">Your time is selected. This demonstration does not create a booking.</p>}
          <Button onClick={() => setReview(!review)} className="mt-6 w-full">{review ? <><ArrowLeft size={16} aria-hidden /> Edit time</> : "Review appointment"}</Button>
        </div>
      </div>
    </section>
  );
}
