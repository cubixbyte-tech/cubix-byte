import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Connect search engine optimization and digital marketing to the actions that matter after a visit, from a qualified enquiry to a completed order.",
  outcome: "Connect search intent to qualified demand",
  problem: "Traffic rises while enquiries stay flat",
  context:
    "A campaign brings people to a broad category page. Their specific question goes unanswered and the next step is buried below unrelated offers.",
  capabilities: [
    [
      "Search engine optimization",
      "Match search intent to useful, discoverable pages.",
    ],
    [
      "Campaign planning",
      "Connect each audience and message to a relevant landing page.",
    ],
    ["Measurement", "Distinguish a visit from a qualified action."],
  ],
  process: [
    "Map intent to landing pages",
    "Check tracking against actual submissions",
    "Compare enquiry quality across channels",
  ],
  uses: [
    "A retailer helps shoppers find compatible accessories.",
    "A consultancy routes service enquiries to the right team.",
  ],
  technology: [
    "Measurement boundaries",
    "Define conversion events, consent requirements and reporting ownership before comparing channels.",
  ],
  example:
    "A campaign report separates form starts from completed enquiries and checks the latter against accepted records in the sales system.",
  faq: [
    [
      "Should we start with SEO or a campaign?",
      "Use search research to understand existing demand. A campaign can test a specific message when there is a clear audience and budget.",
    ],
    [
      "Can rankings or lead volumes be guaranteed?",
      "No. Competition, demand and platform changes affect both. Agree on measurable actions and how to interpret changes.",
    ],
  ],
  solution: "ecommerce-marketplaces",
  industry: "retail-ecommerce",
  related: "branding-design",
  cta: "Trace the path from search to enquiry.",
  diagram: ["interface", "Search", "Visit", "Enquiry"],
} satisfies ServiceNarrative;
