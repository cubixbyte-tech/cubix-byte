"use client";

import { useState } from "react";
import { ShieldCheck, UserRound, LockKeyhole, FileCheck2 } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { accessCases } from "@/content/services/details/cybersecurity";

export function AccessReview() {
  const [selected, setSelected] = useState(0);
  const record = accessCases[selected];
  return (
    <section id="access-review" className="scroll-mt-28 rounded-xl bg-mineral p-6 sm:p-10 lg:p-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Eyebrow>Illustrative access register</Eyebrow>
          <h2 className="typography-h2 text-balance">Should this account still have access?</h2>
          <p className="mt-4">Review three fictional identities. A security decision depends on the owner, business purpose and scope, not just the account name.</p>
          <div role="group" aria-label="Identity to review" className="mt-6 grid gap-2">
            {accessCases.map(({ label }, i) => <Button key={label} variant={selected === i ? "primary" : "outline"} aria-pressed={i === selected} onClick={() => setSelected(i)} className="justify-start"><UserRound aria-hidden className="size-4" />{label}</Button>)}
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true" className="min-w-0 rounded-xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-3 border-b border-border pb-5"><LockKeyhole aria-hidden className="size-6 shrink-0 text-primary" /><h3 className="typography-h4">{record.role}</h3></div>
          <dl className="divide-y divide-border">
            {[["Sponsor", record.sponsor], ["Assignment expiry", record.expiry], ["Permission", record.access]].map(([name,value]) => <div key={name} className="grid gap-1 py-4 sm:grid-cols-2"><dt className="text-muted-foreground">{name}</dt><dd className="font-semibold">{value}</dd></div>)}
          </dl>
          <div className="mt-4 rounded-lg bg-mineral p-4">
            <div className="flex items-center gap-3 font-semibold"><ShieldCheck aria-hidden className="size-5 shrink-0 text-primary" />{record.status}</div>
            <p className="mt-2">{record.reason}</p>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><FileCheck2 aria-hidden className="size-4 shrink-0" /> No actual account is accessed or changed.</p>
        </div>
      </div>
    </section>
  );
}
