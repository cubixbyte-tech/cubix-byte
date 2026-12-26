import type { ServiceNarrative } from "../types";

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
