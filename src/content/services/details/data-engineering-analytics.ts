import type { ServiceNarrative } from "../types";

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
