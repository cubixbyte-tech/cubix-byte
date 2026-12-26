import type { ServiceNarrative, ServiceExperience } from "../types";

export const narrative = {
  description: "Form a dedicated development team around a product area, with an agreed roadmap, technical ownership and release process.",
  outcome: "Give a sustained product workstream an accountable team",
  problem: "A roadmap with no stable delivery ownership",
  context: "A customer portal needs ongoing changes, but separate contributors are repeatedly reassigned to other commitments.",
  capabilities: [["Product team", "Agree roles around the roadmap."], ["Delivery ownership", "Define responsibilities and release criteria."], ["Knowledge continuity", "Document decisions and transfer ownership."]],
  process: ["Define the workstream", "Form the team", "Review delivery evidence"],
  uses: ["A SaaS platform adds a sustained product workstream.", "A growing business modernizes a bounded application."],
  technology: ["Working agreements", "Agree code review, release responsibility, access and documentation."],
  example: "A dedicated team owns a portal backlog, reviews progress with a product owner and prepares releases within agreed boundaries.",
  faq: [["Who sets priorities?", "The designated product owner sets priorities with the team; delivery roles and release approval are agreed before work begins."], ["Can we retain our existing team?", "Yes. Define integration points, review responsibilities and knowledge sharing with your existing engineers."]],
  solution: "saas-platforms", industry: "technology-saas", related: "staff-augmentation",
  cta: "Give your next workstream an accountable team.",
  diagram: ["workflow", "Roadmap", "Delivery team", "Release"],
} satisfies ServiceNarrative;
export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "A team built around", emphasis: "your product roadmap.",
    image: { src: "/services/dedicated-development-teams/hero.webp", alt: "Illustrative software engineers collaborating around a shared workspace." },
    primary: "Start a Project", secondary: "Explore team delivery",
    sections: [["Delivery ownership", "capabilities"], ["Team composition", "team"], ["Working agreements", "onboarding"], ["FAQs", "faq"]],
  },
  description: "Build a dedicated development team around a sustained product workstream. Align engineers, design and quality capabilities around your priorities, with clear technical decisions, review cadence and release ownership.",
  metadata: { title: "Dedicated Development Teams", description: "Plan a dedicated software development team around a product roadmap, team composition, delivery ownership and knowledge continuity." },
  cta: "Give your next workstream an accountable team.", action: "Start a Project",
  closing: { description: "Share your roadmap, technology environment, delivery goals and existing team responsibilities." },
} satisfies ServiceExperience;
export const ownership = [
  ["Product direction", "Your product owner prioritizes outcomes and acceptance criteria."],
  ["Team delivery", "An agreed team lead coordinates the workstream, dependencies and progress."],
  ["Engineering quality", "Shared architecture, review, test coverage and release evidence."],
  ["Release ownership", "An authorized decision owner approves production changes; responsibilities stay visible."],
] as const;
export const roles = [
  ["Product & delivery", "Prioritize outcomes, acceptance and coordination."],
  ["Software engineering", "Frontend, backend, mobile or full-stack skills aligned with the product."],
  ["Design & quality", "Product design and test coverage according to the agreed needs."],
  ["Platform & data", "Cloud, DevOps, integration or data expertise where the product requires it."],
] as const;
export const agreements = [
  ["Define the workstream","Agree outcomes, boundaries, dependencies and acceptance."],
  ["Form the team","Confirm skills, availability, interviews, terms and decision owners."],
  ["Establish the cadence","Set up approved access, backlog, reviews and release agreements."],
  ["Review delivery","Assess progress, decisions, risks and knowledge transfer at agreed intervals."],
] as const;
export const questions: [string,string][] = [
  ...narrative.faq,
  ["What roles can be included?", "Discuss scope and required roles first; final composition and availability must be confirmed."],
  ["How is progress reviewed?", "Agree milestones, demonstrations, issue ownership and acceptance evidence, within your delivery process."],
  ["How is intellectual property handled?", "Agree repository control, IP, licensing and handover in the engagement contract before starting."],
  ["Can the team grow or change?", "Review skill needs, notice periods, availability and onboarding impact before changing capacity."],
];
