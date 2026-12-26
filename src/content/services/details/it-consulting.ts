import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Compare technology choices before committing budget. Connect business constraints to architecture options and a practical decision record.",
  outcome: "Compare options against the same constraints",
  problem: "The team has options but no decision criteria",
  context:
    "One group wants a new platform. Another wants to extend the current system. The proposals assume different migration costs and support responsibilities.",
  capabilities: [
    [
      "Current-state review",
      "Document constraints and operational ownership.",
    ],
    ["Option comparison", "Evaluate cost drivers and reversibility."],
    ["Technical roadmap", "Sequence decisions around dependencies and risk."],
  ],
  process: [
    "Interview decision owners",
    "Test the most uncertain assumption",
    "Record trade-offs and next steps",
  ],
  uses: [
    "A growing company compares buying and building a portal.",
    "A product team evaluates a legacy integration.",
  ],
  technology: [
    "Decision records",
    "Document why an option fits today, what it costs to reverse and which future change should trigger a review.",
  ],
  example:
    "A team tests a vendor API against a difficult approval exception before committing to a procurement decision.",
  faq: [
    [
      "Can we bring an existing proposal?",
      "Yes. Include the assumptions behind it, constraints on delivery and the decisions still open for review.",
    ],
    [
      "What should a roadmap contain?",
      "Each step should identify the decision, dependency, owner and evidence needed to continue.",
    ],
  ],
  solution: "enterprise-management-systems",
  industry: "professional-services",
  related: "software-modernization",
  cta: "Bring a technical decision you need to make.",
  diagram: ["workflow", "Options", "Evidence", "Decision"],
} satisfies ServiceNarrative;
