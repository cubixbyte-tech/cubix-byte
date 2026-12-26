import type { ServiceNarrative, ServiceExperience, Section } from "../types";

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

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Ship the change.", emphasis: "Keep the service steady.",
    image: { src: "/services/cloud-devops/hero.webp", alt: "Cloud infrastructure connected to successive deployment environments." },
    primary: "Start a Project", secondary: "Explore delivery",
    sections: [["Platform", "capabilities"], ["Release simulator", "release"], ["Operations", "operations"], ["FAQs", "faq"]],
  },
  description: "Give every release a known path from code to production. Build cloud environments that your team can reproduce, observe and recover without relying on one engineer’s memory.",
  metadata: { title: "Cloud & DevOps Services | Infrastructure and CI/CD", description: "Plan cloud migration, infrastructure as code, CI/CD, staged releases, observability and documented recovery with CubixByte." },
  cta: "Make your next release easier to trust.",
  action: "Start a Project",
  closing: { description: "Bring your deployment history, current infrastructure and the constraints your team needs to work around." },
} satisfies ServiceExperience;

export const platform = {
  title: "A platform that supports delivery, not the other way around.",
  items: [
    ["Cloud architecture & migration", "Map services, dependencies and data movement. Compare managed services, containers and existing infrastructure against operational needs."],
    ["Infrastructure as code", "Version environment definitions, network rules and deployment configuration. Review and test changes before they reach production."],
    ["CI/CD & release automation", "Build once, promote verified artifacts and put approvals, automated checks and recovery decisions on a repeatable path."],
    ["Observability & reliability", "Tie logs, metrics and traces to real user journeys. Set service objectives and actionable alerts with named owners."],
    ["Cost & capacity review", "Inspect resource usage, idle environments and scaling assumptions against business demand before changing capacity."],
  ],
} satisfies Section;

export const releaseScenarios = [
  { label: "Healthy signals", tests: "Passed", traffic: "10% canary", signal: "Within agreed limits", decision: "Expand gradually", next: "Review the observation window and increase exposure in the next approved step." },
  { label: "Booking failures", tests: "Passed", traffic: "10% canary", signal: "Failure threshold exceeded", decision: "Pause and recover", next: "Stop further rollout. Check whether the previous version can safely handle records written by this release before restoring it." },
  { label: "Missing telemetry", tests: "Passed", traffic: "10% canary", signal: "Metrics unavailable", decision: "Hold the release", next: "Restore trustworthy monitoring and establish the actual service state. Missing evidence is not evidence of health." },
] as const;

export const operations = {
  title: "Know what happens when the release is over.",
  items: [
    ["Observe", "Monitor successful transactions, latency and dependencies. Document the expected baseline and alert thresholds."],
    ["Recover", "Test restoring backups and previous compatible releases. Record recovery objectives and what must be reconciled after a change."],
    ["Operate", "Hand over environment definitions, release procedures, dashboards and escalation ownership. Revisit the plan as the system changes."],
  ],
} satisfies Section;

export const delivery = {
  title: "What the first engagement can produce",
  items: [
    ["Infrastructure map", "A dependency and environment inventory with migration constraints and cost assumptions."],
    ["Working delivery path", "A pipeline for one workload, documented checks and a controlled rollout policy."],
    ["Recovery runbook", "An agreed restoration procedure, evidence of a rehearsal and remaining limitations."],
  ],
} satisfies Section;

export const questions: [string, string][] = [
  ...narrative.faq,
  ["Can you work with our existing CI/CD tools?", "Yes. Review the current pipeline, permissions, build artifacts and environment differences before deciding what needs to change."],
  ["Do we need Kubernetes?", "Not by default. Compare managed runtimes, containers and current infrastructure based on workload isolation, team skills and operating effort."],
  ["How do you approach backups and disaster recovery?", "Agree recovery time and data-loss tolerances, then test restoration in an isolated environment and document the evidence."],
  ["Can a deployment always be rolled back?", "No. Schema changes and external side effects can make a simple rollback unsafe. Plan compatibility, recovery and reconciliation for each change."],
];
