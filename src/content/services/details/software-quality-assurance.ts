import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Focus testing on the customer journeys and integration failures that carry the greatest release risk.",
  outcome: "Catch failures that cross system boundaries",
  problem: "The test suite passes while checkout fails",
  context:
    "Individual components work in isolation. A delayed payment callback still leaves customers facing a blank confirmation page.",
  capabilities: [
    ["Risk mapping", "Rank failures by customer impact and likelihood."],
    ["Automated checks", "Repeat stable scenarios at the right test level."],
    [
      "Exploratory testing",
      "Investigate edge cases across devices and states.",
    ],
  ],
  process: [
    "Reproduce a real failure",
    "Choose the smallest useful regression test",
    "Review release evidence with the team",
  ],
  uses: [
    "A checkout handles delayed payment confirmation.",
    "A scheduling product tests overlapping reservations.",
  ],
  technology: [
    "Test data",
    "Use representative fixtures and isolate dependencies so a failing test points to a reproducible condition.",
  ],
  example:
    "A booking test sends two requests for the same slot. Only one reservation should be confirmed and the other user should see alternatives.",
  faq: [
    [
      "Should every test be automated?",
      "Automate repeatable checks with clear expected results. Keep room for human exploration of new or changing interactions.",
    ],
    [
      "How do we handle flaky tests?",
      "Record the conditions, isolate shared state and assign ownership before relying on a test as a release gate.",
    ],
  ],
  solution: "appointment-reservation-systems",
  industry: "travel-hospitality",
  related: "cloud-devops",
  cta: "Choose the journey your release must protect.",
  diagram: ["workflow", "Risk", "Test", "Release"],
} satisfies ServiceNarrative;
