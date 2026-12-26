import type { ServiceNarrative, ServiceExperience, Section } from "../types";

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

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Test what customers", emphasis: "cannot afford to lose.",
    image: { src: "/services/software-quality-assurance/hero.webp", alt: "Desktop and mobile interfaces with test checkpoints and a magnifying glass." },
    primary: "Start a Project", secondary: "Explore test coverage",
    sections: [["Test coverage", "capabilities"], ["Release gate", "release-gate"], ["Delivery evidence", "evidence"], ["FAQs", "faq"]],
  },
  description: "Build confidence around the journeys that matter: completing a payment, confirming a reservation, accessing the right account. Combine exploratory testing with reliable automated checks and clear release evidence.",
  metadata: { title: "Software Quality Assurance and Testing Services", description: "Plan risk-based software QA, functional and exploratory testing, automation, API checks, accessibility and release readiness." },
  cta: "Which customer journey must work every time?",
  action: "Start a Project",
  closing: { description: "Bring a recent defect, a release plan or a journey your team finds difficult to test." },
} satisfies ServiceExperience;

export const coverage = {
  title: "Test the journey at the right boundary.",
  items: [
    ["Functional & exploratory", "Exercise expected paths, invalid input, edge conditions and important transitions with realistic user tasks."],
    ["API & integration checks", "Validate contracts, authentication, error handling and repeat requests across dependent systems using controlled data."],
    ["Automation & regression", "Choose stable, repeatable checks at the unit, integration or end-to-end level. Maintain test data and diagnose flaky results."],
    ["Performance & compatibility", "Agree workload assumptions, browser/device support and response expectations. Exercise representative conditions in approved environments."],
    ["Accessibility testing", "Check keyboard operation, focus, forms, labels and relevant contrast and assistive technology behavior within an agreed scope."],
  ],
} satisfies Section;

export const releaseCases = [
  { label: "Critical journey passes", results: ["Pass", "Pass", "Pass", "Pass"], decision: "Review for release", note: "All four illustrated checks passed. Review remaining coverage and risk with the release owner before approval." },
  { label: "Payment timeout", results: ["Pass", "Fail", "Pass", "Pass"], decision: "Block pending investigation", note: "A payment status mismatch can affect customer records. Reproduce it, resolve it and retest related paths before release." },
  { label: "Unreliable regression", results: ["Pass", "Pass", "Unknown", "Pass"], decision: "Hold for evidence", note: "An unstable check is not a pass. Identify the cause, obtain reliable results and reassess the remaining risk." },
] as const;
export const gateChecks = ["Create a booking", "Confirm payment", "Prevent duplicate reservation", "Keyboard completion"];

export const deliveryEvidence = {
  title: "Make quality a decision backed by evidence.",
  items: [
    ["Risk and coverage map", "Identify the customer journeys, integrations and failure conditions the current test scope covers."],
    ["Reproducible findings", "Record environment, steps, observed and expected behavior, impact and useful evidence without sensitive customer data."],
    ["Reliable checks", "Keep test data, expected results, automation code and execution notes in a maintainable form."],
    ["Release assessment", "Summarize passed, failed, blocked and untested areas, with defect ownership and risk acceptance recorded by the decision maker."],
  ],
} satisfies Section;

export const questions: [string, string][] = [
  ...narrative.faq,
  ["Can QA join an existing development team?", "Yes. Review the current backlog, build process and release responsibilities, then prioritize coverage alongside the team."],
  ["What is the difference between functional and performance testing?", "Functional testing checks behavior against requirements. Performance work examines response and resource behavior under agreed workloads and conditions."],
  ["Does passing automation mean a release is safe?", "No. Passing checks show only what those checks covered under their test conditions. Review unresolved risks, exploration and operational readiness before approval."],
  ["Can you test accessibility?", "Agree the target level, supported devices and scope. Combine automated checks with manual keyboard and assistive technology testing; document limitations rather than claiming certification."],
];
