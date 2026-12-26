import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Compare dedicated development teams and staff augmentation. Decide who directs day-to-day work, reviews changes and owns delivery.",
  outcome: "Give every change a clear owner",
  problem: "Extra capacity creates more coordination",
  context:
    "A new engineer has access to the backlog but no clear reviewer. A second team starts work on the same integration without a shared decision owner.",
  capabilities: [
    [
      "Dedicated teams",
      "Give a team a bounded product area and release responsibility.",
    ],
    [
      "Staff augmentation",
      "Place a specialist inside your existing planning and review process.",
    ],
    [
      "Knowledge transfer",
      "Keep decisions and operational notes with the product team.",
    ],
  ],
  process: [
    "Map ownership and skill gaps",
    "Agree review and escalation paths",
    "Revisit the split after a release",
  ],
  uses: [
    "A dedicated team takes on a new customer portal.",
    "An embedded engineer supports an existing migration team.",
  ],
  technology: [
    "Working agreements",
    "Define repository access, review rules, handover expectations and who can authorize a production release.",
  ],
  example:
    "An embedded developer submits a change through the client’s review queue. A dedicated team instead owns a release checklist for its assigned module.",
  faq: [
    [
      "Which model fits an existing engineering manager?",
      "Staff augmentation fits if the manager can direct the additional contributors. A dedicated team fits a separate stream with agreed outcomes.",
    ],
    [
      "How do we avoid losing knowledge at handover?",
      "Keep technical decisions, runbooks and review history in the client’s working tools and rehearse ownership transfer.",
    ],
  ],
  solution: "saas-platforms",
  industry: "technology-saas",
  related: "it-consulting",
  cta: "Map the gap in your engineering team.",
  diagram: ["workflow", "Scope", "Team", "Release"],
} satisfies ServiceNarrative;
