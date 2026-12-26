import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Turn a product into a service multiple organizations can use safely, with tenant boundaries, subscription rules and self-service administration.",
  outcome: "Make account boundaries part of the product",
  problem: "Each new customer needs a separate deployment",
  context:
    "A special permission becomes a code fork. Soon a routine upgrade requires checking a different version for every customer.",
  capabilities: [
    [
      "Tenant separation",
      "Scope access and data to the current organization.",
    ],
    [
      "Plan controls",
      "Translate subscriptions into explicit feature permissions.",
    ],
    [
      "Self-service setup",
      "Let administrators invite members and assign roles.",
    ],
  ],
  process: [
    "Map account boundaries",
    "Test access across two sample tenants",
    "Rehearse upgrades and cancellations",
  ],
  uses: [
    "A training provider opens a workspace for each school.",
    "A reporting product limits exports by subscription.",
  ],
  technology: [
    "Isolation strategy",
    "Compare shared storage with separate databases against recovery, access and operating requirements.",
  ],
  example:
    "A tenant downgrades its plan. Existing reports remain readable while the system blocks new scheduled exports.",
  faq: [
    [
      "Can one user join several organizations?",
      "Yes. Model membership independently from identity and check the active organization on every request.",
    ],
    [
      "When should billing be connected?",
      "First define trial, renewal, cancellation and grace-period behavior. Then map payment events to those states.",
    ],
  ],
  solution: "saas-platforms",
  industry: "technology-saas",
  related: "cybersecurity",
  cta: "Plan your next tenant onboarding.",
  diagram: ["workflow", "Account", "Workspace", "Access"],
} satisfies ServiceNarrative;
