"use client";

import { useState } from "react";
import { ArrowRight, GitBranch, Server, Activity, ShieldCheck } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { releaseScenarios } from "@/content/services/details/cloud-devops";

export function ReleaseSimulator() {
  const [selected, setSelected] = useState(0);
  const scenario = releaseScenarios[selected];
  const stages = [
    { icon: GitBranch, label: "Build", state: "Verified artifact" },
    { icon: ShieldCheck, label: "Stage", state: scenario.tests },
    { icon: Server, label: "Canary", state: scenario.traffic },
    { icon: Activity, label: "Observe", state: scenario.signal },
  ];
  return (
    <section id="release" data-surface="inverse" className="scroll-mt-28 rounded-xl bg-surface-inverse p-6 text-ivory sm:p-10 lg:p-14">
      <Eyebrow light>Illustrative deployment</Eyebrow>
      <h2 className="typography-h2 max-w-[25ch]">A green build is only the start.</h2>
      <p className="mt-4 max-w-2xl text-mineral">A fictional booking platform introduces a change to a small traffic segment. Select a signal to see the next decision.</p>
      <div role="group" aria-label="Deployment signal" className="my-8 flex flex-wrap gap-2">
        {releaseScenarios.map(({ label }, i) => <Button key={label} aria-pressed={i === selected} onClick={() => setSelected(i)} variant={i === selected ? "light" : "quiet"} className={i === selected ? "" : "border-mineral text-ivory hover:bg-forest"}>{label}</Button>)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map(({ icon: Icon, label, state }, i) => <li key={label} className="relative min-w-0 rounded-lg border border-mineral/30 bg-forest p-5">
            <Icon aria-hidden className="size-7 text-jade" />
            <h3 className="typography-h5 mt-4">{label}</h3><p className="mt-2 break-words text-mineral">{state}</p>
            {i < stages.length - 1 && <ArrowRight aria-hidden className="absolute -right-4 top-1/2 z-10 hidden size-5 -translate-y-1/2 text-jade lg:block" />}
          </li>)}
        </ol>
        <div className="mt-8 grid gap-3 border-t border-mineral/30 pt-6 md:grid-cols-[1fr_2fr]">
          <div><p className="typography-label text-mineral">Next decision</p><p className="typography-h3 mt-2 text-jade">{scenario.decision}</p></div>
          <p className="self-center text-mineral">{scenario.next}</p>
        </div>
      </div>
    </section>
  );
}
