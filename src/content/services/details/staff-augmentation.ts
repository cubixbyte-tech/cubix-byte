import type { ServiceNarrative, ServiceExperience } from "../types";

export const narrative = {
  description: "Add selected engineering specialists to your existing team and retain management of the backlog, architecture and releases.",
  outcome: "Close a specific capacity or expertise gap",
  problem: "A valuable initiative is blocked by a missing skill",
  context: "A client team has an engineering manager and a working release process but needs integration expertise for a planned migration.",
  capabilities: [["Role matching", "Define the particular skills and experience needed."], ["Embedded collaboration","Use the client’s planning and review process."], ["Knowledge continuity","Keep decisions and handover with the existing team."]],
  process: ["Describe the skill gap","Evaluate the fit","Integrate into the workflow"],
  uses: ["A platform team adds a backend specialist for an integration.","A product team needs extra QA expertise before release."],
  technology: ["Client-managed workflow","Agree tooling, access, code review and authorized release ownership."],
  example: "An embedded engineer implements a bounded integration under the client's existing review and release process.",
  faq: [["Who manages the specialist day to day?", "Your designated manager directs the backlog, reviews and release decisions; any coordination responsibilities are agreed."],["Can we interview proposed contributors?", "Agree the selection and evaluation process; specific people and availability must be confirmed."]],
  solution: "saas-platforms", industry: "technology-saas", related: "dedicated-development-teams",
  cta: "Which capability is missing from your team?",
  diagram: ["workflow","Your backlog","Embedded specialist","Your review"],
} satisfies ServiceNarrative;
export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Close the skill gap.", emphasis: "Keep your team in control.",
    image: { src: "/services/staff-augmentation/hero.webp", alt: "Illustrative specialist working with a remote engineering teammate." },
    primary: "Start a Project", secondary: "Explore embedded engineering",
    sections: [["Specialist fit","capabilities"],["Integration","integration"],["Selection and handoff","onboarding"],["FAQs","faq"]],
  },
  description: "Bring targeted software engineering expertise into your existing delivery workflow. Match specialists to a defined skill or capacity gap while your team retains planning, architecture, review and release control.",
  metadata: { title: "IT Staff Augmentation and Embedded Engineering", description: "Explore software engineering staff augmentation, specialist role selection, client-managed collaboration, onboarding and knowledge handover." },
  cta: "Which capability is missing from your team?", action: "Start a Project",
  closing: { description: "Tell us the role, technology, expected outcomes, timeline and existing review process." },
} satisfies ServiceExperience;
export const fits = [
  ["A backend integration is blocking a release","Look for experience with the actual APIs, data contracts and failure paths."],
  ["Frontend delivery exceeds current capacity","Match component architecture, responsive UI, accessibility and existing framework."],
  ["Quality or cloud needs specialist attention","Define the test coverage, platform work or incident boundaries before selecting a role."],
] as const;
export const integration = [
  ["Your team", "Owns product priorities, architecture, review and release."],
  ["Embedded specialist", "Contributes within your backlog and working agreements."],
  ["Shared evidence", "Code, tests, decision notes and handoff remain in approved client tools."],
] as const;
export const onboarding = [
  ["Role brief","Define a specific outcome, stack and experience."],
  ["Evaluate fit","Agree interview, practical review and availability."],
  ["Embed","Authorize access and align with the existing cadence."],
  ["Review and transfer","Review contribution, knowledge and transition requirements."],
] as const;
export const questions: [string,string][] = [
  ...narrative.faq,
  ["Is staff augmentation the same as outsourcing an entire project?", "No. Augmentation adds a contributor within a client-led team; dedicated delivery can take responsibility for a separate workstream."],
  ["Can we choose a short or long engagement?", "Discuss duration, availability, notice and commercial terms against the work."],
  ["How is access managed?", "Use named authorized accounts, least-privilege access, and the client's review and offboarding processes."],
  ["How do we avoid knowledge loss?", "Use shared code review, technical decision notes, documentation and explicit handover checkpoints."],
];
