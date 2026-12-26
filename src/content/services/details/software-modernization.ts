import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Modernize a live platform in controlled steps. Isolate fragile dependencies, preserve business rules and plan a reversible transition.",
  outcome: "Replace one dependency at a time",
  problem: "Nobody wants to touch the old code",
  context:
    "A pricing change affects an overnight export that nobody knew was still in use. A rewrite risks losing the same hidden behavior.",
  capabilities: [
    ["Dependency mapping", "Identify readers, writers and scheduled jobs."],
    ["Behavior checks", "Turn existing edge cases into repeatable tests."],
    [
      "Incremental migration",
      "Move a bounded workflow behind a stable interface.",
    ],
  ],
  process: [
    "Capture production behavior",
    "Compare parallel outputs",
    "Switch one workflow with a rollback path",
  ],
  uses: [
    "A distributor replaces a batch inventory feed.",
    "A finance team moves reconciliation out of a legacy desktop tool.",
  ],
  technology: [
    "Compatibility boundaries",
    "Keep old consumers working while the new interface evolves. Compare both versions against the same input.",
  ],
  example:
    "A replacement invoice calculator runs in shadow mode. Differences in rounding are reviewed before the new result reaches customers.",
  faq: [
    [
      "Is a full rewrite necessary?",
      "Only consider it after comparing the cost of isolating risky modules with rebuilding and validating their behavior.",
    ],
    [
      "How do we decide what moves first?",
      "Choose an area with recurring change requests, measurable output and a boundary that can be reversed.",
    ],
  ],
  solution: "enterprise-management-systems",
  industry: "fintech",
  related: "software-quality-assurance",
  cta: "Choose the first system boundary to change.",
  diagram: ["layers", "Legacy", "Adapter", "New service"],
} satisfies ServiceNarrative;
