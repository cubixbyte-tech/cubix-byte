import type { ServiceNarrative, ServiceExperience } from "../types";

export const narrative = {
  description:
    "Set up Google Workspace around the people, domains and shared information your organisation needs, with a clear plan for access and handover.",
  problem: "Business information lives in personal accounts.",
  outcome: "Give workplace information an accountable home.",
  context:
    "A new dispatcher needs access to shared documents and the team inbox. The previous employee's personal account still owns important files, so the handover is difficult.",
  capabilities: [
    ["Domain and account setup", "Plan domain verification, business email, user accounts and the licences required."],
    ["Shared workspaces", "Define groups, shared drives where available, permissions and the way teams exchange information."],
    ["Access lifecycle", "Plan administrator access, multi-factor authentication, onboarding, offboarding and recovery."],
  ],
  process: ["Inventory domains, identities and data", "Configure and test an initial team", "Plan migration and transfer administration"],
  uses: ["A logistics team organises its dispatch documents by department.", "A small business replaces personal mail accounts with managed business identities."],
  technology: ["Domain and administrator control", "Confirm who controls DNS, billing and recovery. Schedule mail changes, backups and verification before migration."],
  example: "A new team member receives a role-based account and access to the necessary shared documents without inheriting someone else's login.",
  faq: [
    ["Can we move existing email and files?", "Migration depends on the source systems, licence features and volume. Assess what must transfer and test a representative sample first."],
    ["Who controls the Workspace account?", "Agree ownership of the domain, billing and administrative roles before setup. The provider plan and commercial terms are separate decisions."],
  ],
  solution: "customer-employee-portals",
  industry: "professional-services",
  related: "it-technical-support",
  cta: "Plan a workspace your team can own.",
  diagram: ["layers", "Domain and identity", "Group access", "Team information"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Give your team", emphasis: "a workplace it owns.",
    image: { src: "/services/google-workspace/hero.webp", alt: "Illustrative laptop, organized documents and account access tools in a business workspace." },
    primary: "Start a Project", secondary: "Explore Workspace setup",
    sections: [["Workspace design", "capabilities"], ["Access and ownership", "access"], ["Migration", "migration"], ["FAQs", "faq"]],
  },
  description: "Set up Google Workspace for business email, shared documents, team calendars and managed identities. Plan domains, licenses, permissions, migration and administrator handoff around the way your business operates.",
  metadata: { title: "Google Workspace Setup and Management Services", description: "Google Workspace business email, domain setup, account provisioning, groups, shared drives, migration planning and administrator handoff." },
  cta: "Give every team member the right access from day one.",
  action: "Start a Project",
  closing: { description: "Share your domain, current mail provider, team size and data migration needs." },
} satisfies ServiceExperience;
export const layers = [
  ["Business identity", "Domain ownership, DNS verification, accounts and agreed licenses"],
  ["Email and collaboration", "Gmail, Calendar, Drive and Meet configuration appropriate to the plan"],
  ["Shared information", "Groups, shared drives where available, role-based access and file ownership"],
  ["Administration", "Authorized administrators, multi-factor authentication, recovery and offboarding"],
] as const;
export const access = [
  ["Dispatcher", "Dispatch files and calendar; approved team mail workflow", "No billing or administrator access"],
  ["Operations lead", "Relevant team folders and shared scheduling", "Only approved group ownership"],
  ["Account administrator", "Authorized identity and configuration tasks", "Separate privileged access and recovery"],
] as const;
export const migration = [
  ["Inventory", "Map mailboxes, domains, files, ownership and source system limits."],
  ["Pilot", "Verify domain control and test representative accounts and data."],
  ["Cutover", "Agree mail routing, migration schedule, verification and rollback."],
  ["Handoff", "Confirm access, document administration and train designated owners."],
] as const;
export const questions: [string, string][] = [
  ...narrative.faq,
  ["Can we use our existing business domain?", "Yes, if authorized domain control and verification are available. Review existing DNS and mail records before changes."],
  ["Can different departments have different access?", "Plan group-based access and shared information boundaries according to role and supported edition."],
  ["What happens when an employee leaves?", "Agree an authorized offboarding procedure for account access, data ownership, recovery and retention."],
  ["Are Google Workspace licenses included?", "Google subscriptions and any migration tools are separate unless included in the agreed commercial scope."],
];
