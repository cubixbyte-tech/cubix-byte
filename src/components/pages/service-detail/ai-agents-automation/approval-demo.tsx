"use client";

import { useRef, useState } from "react";
import { Check, CirclePause } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { paths } from "@/content/services/details/ai-agents-automation";

type Stage = keyof typeof paths;

export function ApprovalDemo() {
  const [stage, setStage] = useState<Stage>("review");
  const result = useRef<HTMLHeadingElement>(null);
  function transition(next: Stage) {
    setStage(next);
    result.current?.focus({ preventScroll: true });
  }
  const complete = stage === "approved" || stage === "reconciled";
  const approved = complete || stage === "timeout";
  const done = [true, stage !== "missing", approved, complete];
  return (
    <section id="approval" data-surface="inverse"
      className="relative isolate scroll-mt-28 py-14 text-ivory before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse">
      <Eyebrow light>Dispatch simulation</Eyebrow>
      <h2 className="typography-h2">A customer asks to move delivery to Friday.</h2>
      <p className="mt-4 text-mineral">Try the coordinator’s decision. All actions stay in this example.</p>
      <ol className="my-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {["Read request", "Find order", "Get approval", "Confirm update"].map((label, i) => (
          <li key={label} className="flex items-center gap-3 border-t border-mineral/40 pt-4">
            {done[i] ? <Check aria-hidden className="text-jade" /> : <CirclePause aria-hidden />}
            <span className="sr-only">{done[i] ? "Complete" : "Incomplete"}</span>{label}
          </li>
        ))}
      </ol>
      <div className="grid items-center gap-5 rounded-lg bg-forest p-5 sm:p-8 lg:grid-cols-2">
        <div role="status" aria-atomic="true">
          <h3 ref={result} tabIndex={-1} className="typography-h4 text-jade">{paths[stage][0]}</h3>
          <p className="mt-3 text-mineral">{paths[stage][1]}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {stage === "review" && <>
            <Button variant="light" onClick={() => transition("approved")}>Approve change</Button>
            <Button variant="light" onClick={() => transition("declined")}>Decline</Button>
            <Button variant="quiet" className="border-mineral text-ivory hover:bg-surface-inverse"
              onClick={() => transition("missing")}>Try missing ID</Button>
            <Button variant="quiet" className="border-mineral text-ivory hover:bg-surface-inverse"
              onClick={() => transition("timeout")}>Approve with timeout</Button>
          </>}
          {stage === "timeout" && <Button variant="light" onClick={() => transition("reconciled")}>Check dispatch record</Button>}
          {stage !== "review" && <Button variant="light" onClick={() => transition("review")}>Start again</Button>}
        </div>
      </div>
    </section>
  );
}
