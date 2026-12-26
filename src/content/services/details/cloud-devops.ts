import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Make releases, infrastructure changes and incident recovery repeatable across development and production environments.",
  outcome: "Make a deployment repeatable",
  problem: "A release depends on one person’s laptop",
  context:
    "The production configuration differs from staging. Nobody is sure which manual steps made the last deployment work.",
  capabilities: [
    [
      "Environment setup",
      "Record infrastructure changes in version control.",
    ],
    ["Release automation", "Promote a tested build through defined checks."],
    [
      "Operational visibility",
      "Connect alerts to service behavior and recovery instructions.",
    ],
  ],
  process: [
    "Trace a recent deployment",
    "Rebuild a test environment",
    "Practice rollback and recovery",
  ],
  uses: [
    "A SaaS team introduces staged releases.",
    "A booking platform prepares for seasonal demand.",
  ],
  technology: [
    "Release boundaries",
    "Separate deployment from feature activation so a risky change can be disabled without rebuilding the application.",
  ],
  example:
    "A release reaches a small traffic segment. A rise in failed bookings pauses expansion while the team restores the previous build.",
  faq: [
    [
      "Do we have to move cloud providers?",
      "No. Review current costs, reliability needs and operational constraints before considering a move.",
    ],
    [
      "What should trigger an alert?",
      "Start with symptoms users would notice, such as failed transactions or excessive waiting, and assign an owner.",
    ],
  ],
  solution: "saas-platforms",
  industry: "technology-saas",
  related: "software-quality-assurance",
  cta: "Review a deployment that felt risky.",
  diagram: ["layers", "Build", "Stage", "Deploy"],
} satisfies ServiceNarrative;
