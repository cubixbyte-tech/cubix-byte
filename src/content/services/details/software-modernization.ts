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

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Software modernization",
    emphasis: "without starting from zero.",
    image: { src: "/services/software-modernization/hero.webp", alt: "An existing graphite system connected by a continuous jade path to new modular mineral components." },
    primary: "Review your existing system", secondary: "Explore modernization options",
    sections: [["What to change", "capabilities"], ["Transition demo", "transition"], ["Migration readiness", "migration"], ["FAQs", "faq"]],
  },
  description: "Keep valuable business rules and working processes while addressing fragile dependencies, unsupported technology and risky releases. Start with evidence and move in reversible, measurable steps.",
  metadata: { title: "Software Modernization Services", description: "Modernize legacy applications with CubixByte: assessment, refactoring, replatforming, incremental migration, integration, testing and release planning." },
  cta: "What would you change if your system could change safely?", action: "Review your existing system",
  closing: { description: "Bring a fragile workflow, an aging platform or a release you cannot afford to get wrong." },
} satisfies import("../types").ServiceExperience;

export const modernizationSignals = [
  ["Every release feels risky", "Changes are coupled to unrelated behavior; testing and deployment need manual coordination."],
  ["The stack is difficult to maintain", "Unsupported dependencies, operational workarounds or missing observability limit predictable changes."],
  ["Business data is trapped", "Duplicated records, brittle exports and inaccessible interfaces make new products or workflows hard to connect."],
] as const;
export const modernizationOptions = [
  { name: "Retain", fit: "The system reliably serves its users and changes are infrequent.", change: "Patch, monitor and document the existing system." },
  { name: "Refactor", fit: "Behavior is valuable but the code is costly to modify.", change: "Improve internal structure and tests without changing the external contract." },
  { name: "Replatform", fit: "Hosting, runtime or framework is the primary constraint.", change: "Move the workload, verify dependencies and preserve expected behavior." },
  { name: "Replace", fit: "A bounded capability no longer meets the business need.", change: "Build its replacement and migrate traffic or data only after validation." },
] as const;
export const transitionStages = [
  { name: "Before", route: "Existing system", old: "Invoice calculation · active", next: "Replacement not serving requests", detail: "First map the original inputs, outputs and downstream consumers. Capture representative cases, including exceptions." },
  { name: "Parallel", route: "Existing system", old: "Invoice calculation · active", next: "Replacement · shadow comparison", detail: "Run the replacement on equivalent inputs without making its results authoritative. Investigate discrepancies, including rounding or missing records." },
  { name: "Cutover", route: "New service", old: "Previous path · rollback candidate", next: "Replacement · active", detail: "Switch the bounded capability once acceptance criteria are satisfied. A rollback must account for any writes since cutover; it is not automatically safe." },
] as const;
export const migrationEvidence = [
  ["Inventory & dependency map", "Identify data owners, integrations, schedules, runtime constraints and critical business workflows."],
  ["Behavior & data validation", "Capture baseline outcomes, migration counts, reconciliation rules and representative exception cases."],
  ["Cutover & recovery plan", "Set acceptance thresholds, backup and recovery tests, rollback triggers, release windows and responsible owners."],
  ["Operating handover", "Agree monitoring, incident handling, source and environment access and decommissioning criteria."],
] as const;
export const modernizationFaq: [string,string][] = [
  ["Does modernization require a complete rewrite?", "Not necessarily. Compare retaining, refactoring, replatforming and replacing specific capabilities against business value, technical risk and the effort to verify behavior."],
  ["Can we continue operating during the change?", "A staged migration can reduce disruption, but continuity requirements depend on data writes, interfaces, release windows and rollback feasibility. We plan and test those dependencies first."],
  ["How do you protect existing data?", "Scope backup, mapping, migration rehearsals, reconciliation and access checks. Define how writes are handled during cutover and whether reversal is practical."],
  ["What if our documentation is incomplete?", "Review code, runtime observations, integrations and real workflows with their owners. Record unknowns as risks rather than assuming behavior."],
  ["How do we choose the first area to modernize?", "Prioritize measurable business problems with a clear boundary, representative tests and an attainable release or reversal plan."],
  ["Can you improve the platform without changing its UI?", "Yes, where the existing interface meets user needs. A refactor or replatform may preserve the external contract; user-facing redesign can be scoped separately."],
];
