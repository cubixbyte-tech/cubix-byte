import type { ServiceNarrative, ServiceExperience } from "../types";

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

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Add engineering capacity.", emphasis: "Keep ownership clear.",
    image: { src: "/services/engineering-teams/hero.webp", alt: "Illustrative engineering team collaborating around a shared development workspace." },
    primary: "Start a Project", secondary: "Compare delivery models",
    sections: [["Delivery models", "capabilities"], ["Team composition", "team"], ["Working agreements", "onboarding"], ["FAQs", "faq"]],
  },
  description: "Extend your engineering capacity without creating another layer of coordination. Choose a dedicated development team for an owned workstream, or embed specialists within your existing team through staff augmentation.",
  metadata: { title: "Dedicated Development Teams and Staff Augmentation", description: "Compare dedicated software development teams and staff augmentation, team composition, onboarding, delivery ownership and knowledge transfer." },
  cta: "Where does your roadmap need additional capacity?",
  action: "Start a Project",
  closing: { description: "Share the workstream, technology, skill gaps and how your team currently delivers." },
} satisfies ServiceExperience;
export const models = [
  ["Best fit", "A separate product area or sustained roadmap", "A defined skill gap in an existing team"],
  ["Day-to-day direction", "Agreed delivery lead and product priorities", "Client engineering manager and sprint process"],
  ["Delivery accountability", "Agreed workstream, acceptance and review", "Individual contributions within client-owned delivery"],
  ["Team formation", "Roles selected around the workstream", "Specialists chosen for the identified gap"],
  ["Knowledge transfer", "Documentation, shared reviews and release notes", "Client repository, reviews and team practices"],
] as const;
export const roles = [
  ["Product & delivery", "Prioritize outcomes, acceptance and coordination."],
  ["Software engineering", "Frontend, backend, mobile or full-stack skills matched to the work."],
  ["Design & quality", "Product design, accessibility and test coverage where required."],
  ["Platform & data", "Cloud, DevOps, integration or data expertise where the work needs it."],
] as const;
export const agreements = [
  ["Define the gap", "Review the roadmap, dependencies, required experience and decision owner."],
  ["Agree the team", "Confirm roles, availability, collaboration hours, interview process and commercial scope."],
  ["Join the workflow", "Set up approved access, tools, backlog, review rules and release responsibilities."],
  ["Review and transfer", "Review delivery evidence, surface blockers, document decisions and plan handover."],
] as const;
export const questions: [string, string][] = [
  ...narrative.faq,
  ["Can we interview proposed engineers?", "Discuss the selection process and technical evaluation before the engagement; availability and final team composition must be confirmed."],
  ["Who owns the code?", "Agree intellectual property, repository ownership and access in the engagement contract before development begins."],
  ["Can we change the team size?", "Discuss planned changes, notice periods, skill availability and onboarding impact before adjusting capacity."],
  ["How will time zones work?", "Agree overlap hours, asynchronous communication and escalation ownership; no fixed coverage is implied."],
];
