"use client";

import { useState } from "react";
import { Building2, Check, LockKeyhole, UsersRound, Download } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { planModes } from "@/content/services/details/saas-development";

export function WorkspaceDemo() {
  const [mode, setMode] = useState(0);
  const selected = planModes[mode];
  return (
    <section id="workspace" className="grid items-center gap-8 scroll-mt-24 rounded-xl bg-surface-muted p-5 sm:p-8 lg:grid-cols-[.8fr_1.2fr] lg:p-12">
      <div>
        <Eyebrow>Illustrative product rules</Eyebrow>
        <h2 className="typography-h2">One product, different <span className="text-primary">permissions.</span></h2>
        <p className="typography-body mt-4">Explore how a subscription plan and a workspace role can affect what the same user-facing product permits.</p>
        <div role="group" aria-label="Illustrative subscription and membership" className="mt-6 flex flex-wrap gap-2">
          {planModes.map((item, i) => <Button key={item.name} size="compact" variant={i === mode ? "primary" : "outline"} aria-pressed={i === mode} onClick={() => setMode(i)}>{item.name}</Button>)}
        </div>
        <p className="mt-5 border-l-2 border-primary pl-4 text-sm" aria-live="polite">{selected.explanation}</p>
      </div>
      <figure className="min-w-0 overflow-hidden rounded-xl border border-border bg-white shadow-md">
        <div className="grid gap-4 border-b border-border bg-ivory p-4 sm:grid-cols-2">
          <div className="flex items-center gap-3"><Building2 className="size-8 shrink-0 text-primary" aria-hidden /><div><p className="text-xs text-muted-foreground">Selected workspace</p><p className="font-semibold">{selected.workspace}</p></div></div>
          <div className="flex flex-wrap items-center gap-2 text-sm sm:justify-end"><span className="rounded-full bg-mineral px-3 py-1">{selected.name.split(" · ")[0]}</span><span className="rounded-full border border-border px-3 py-1">{selected.role}</span></div>
        </div>
        <div className="p-4 sm:p-6">
          <h3 className="typography-h5">Workspace access</h3>
          {[{ label: "Scheduled exports", icon: Download, enabled: selected.exports }, { label: "Manage members", icon: UsersRound, enabled: selected.members }].map(({label, icon: Icon, enabled}) => (
            <div key={label} className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border p-3">
              <span className="flex items-center gap-2 font-semibold text-sm"><Icon className="size-5 shrink-0 text-primary" aria-hidden />{label}</span>
              <span className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${enabled ? "bg-mineral text-primary" : "bg-ivory text-muted-foreground"}`}>{enabled ? <Check size={14} aria-hidden /> : <LockKeyhole size={14} aria-hidden />}{enabled ? "Allowed" : "Restricted"}</span>
            </div>
          ))}
          <div className="mt-5 flex items-center gap-3 rounded-md bg-ivory p-3 text-sm"><LockKeyhole size={18} className="shrink-0 text-primary" aria-hidden /><span>Another fictional workspace remains outside this account’s access.</span></div>
        </div>
        <figcaption className="border-t border-border p-3 text-center text-xs text-muted-foreground">Concept only · real authorization must be enforced on the server.</figcaption>
      </figure>
    </section>
  );
}
