import type { ServiceNarrative, ServiceExperience, Section } from "../types";

export const narrative = {
  description:
    "Build dependable data pipelines and reporting definitions so teams can trace a number back to the events that produced it.",
  outcome: "Explain how a figure was calculated",
  problem: "Two reports disagree on revenue",
  context:
    "Finance counts paid invoices while sales counts signed deals. Both charts say revenue, and neither explains the difference.",
  capabilities: [
    ["Source mapping", "Identify system owners and refresh schedules."],
    [
      "Metric definitions",
      "Record exclusions, time zones and aggregation rules.",
    ],
    ["Quality checks", "Detect missing rows and unexpected changes."],
  ],
  process: [
    "Reconcile a disputed figure",
    "Build a traceable transformation",
    "Test late and corrected records",
  ],
  uses: [
    "A retailer tracks refunds by sales channel.",
    "A logistics team compares promised and actual delivery times.",
  ],
  technology: [
    "Data contracts",
    "Specify required fields, acceptable delays and the response to a source change before scheduling a pipeline.",
  ],
  example:
    "A late refund updates the original sales period. The report shows when the adjustment arrived and which figure changed.",
  faq: [
    [
      "Should we start with a warehouse or a dashboard?",
      "Start with one decision and its sources. Storage choices follow the volume, history and access patterns you need.",
    ],
    [
      "Can we keep our reporting tools?",
      "Check whether they can read the governed model, honor permissions and show the last refresh clearly.",
    ],
  ],
  solution: "business-intelligence",
  industry: "fintech",
  related: "ai-machine-learning",
  cta: "Bring two reports that disagree.",
  diagram: ["layers", "Events", "Model", "Report"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Know where your",
    emphasis: "numbers come from.",
    image: { src: "/services/data-engineering-analytics/hero.webp", alt: "Three source streams pass through a validation prism into a reporting chart." },
    primary: "Review your data", secondary: "Explore the pipeline",
    sections: [["Trace a metric", "lineage"], ["Pipeline", "capabilities"], ["Ownership", "ownership"], ["FAQs", "faq"]],
  },
  description: "Connect operational data, agree on how each measure is calculated and build reports people can trace back to the original records.",
  metadata: { title: "Data Engineering & Analytics Services", description: "Build data pipelines, warehouse models and business intelligence dashboards with traceable metrics, data quality controls and clear ownership." },
  cta: "Bring two reports that disagree.",
  action: "Review your data",
  closing: { description: "Choose one number that changes a business decision. We’ll trace it back to the events behind it." },
} satisfies ServiceExperience;

export const pipeline = {
  title: "What happens between the source and the dashboard?",
  items: [
    ["Collect", "Inventory operational databases, exports and APIs. Agree on fields, owners and refresh schedules."],
    ["Transform", "Standardize identifiers, time zones and units. Preserve the original records for reconciliation."],
    ["Validate", "Check for missing inputs, duplicate events and late updates. Alert the owner when a check fails."],
    ["Publish", "Give each report an agreed metric definition, a visible refresh time and a path back to its source."],
  ],
} satisfies Section;
export const figures = [
  { label: "On time", events: 120, duplicates: 4, late: false, note: "Four repeated scan IDs are excluded. The report counts one completed delivery per unique scan ID." },
  { label: "Late feed", events: 86, duplicates: 2, late: true, note: "A depot missed the cutoff. Hold the report until the missing file arrives and the counts reconcile." },
  { label: "Corrected", events: 126, duplicates: 4, late: false, note: "The depot has supplied the missing file and six additional deliveries. Publish a revised total with a record of the correction." },
];
export const decisions = {
  title: "A report should change a decision.",
  items: [
    ["Dispatch", "Compare late deliveries by depot and route before moving the next shift’s capacity."],
    ["Retail", "Separate returned items from cancelled orders so buyers can investigate the right stock issue."],
    ["Product", "Measure first use by signup cohort and check which onboarding step customers leave."],
  ],
} satisfies Section;
export const governance = {
  title: "Who can change a number?",
  items: [
    ["Business owner", "Approves the definition, reporting window and exclusions. Resolves disagreements between teams."],
    ["Data engineer", "Maintains the pipeline, tests corrections and documents how to replay a failed batch."],
    ["Access owner", "Limits fields and exports by role. Reviews retention and who can inspect source records."],
    ["Analytics lead", "Publishes the dashboard with freshness indicators, metric documentation and a change log."],
  ],
} satisfies Section;
export const questions: [string,string][] = [
  ...narrative.faq,
  ["Do we need streaming data?", "Compare how quickly someone can act with the cost of lower latency. A scheduled batch may suit daily planning, while a live dispatch alert may need events as they occur."],
  ["Can we use our existing warehouse?", "Review its workload, storage costs, permissions and refresh limits. A better model or a repaired feed may solve the issue without a migration."],
  ["What happens when a source changes?", "Test required fields and data types before publication. Isolate invalid records, notify the source owner and reconcile affected periods after repair."],
  ["What does a first engagement deliver?", "Scope one measure and its owner, a source inventory, a tested pipeline, a documented data model and a dashboard with refresh and recovery instructions."],
];
