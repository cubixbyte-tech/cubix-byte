import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Turn a product into a service multiple organizations can use safely, with tenant boundaries, subscription rules and self-service administration.",
  outcome: "Make account boundaries part of the product",
  problem: "Each new customer needs a separate deployment",
  context:
    "A special permission becomes a code fork. Soon a routine upgrade requires checking a different version for every customer.",
  capabilities: [
    [
      "Tenant separation",
      "Scope access and data to the current organization.",
    ],
    [
      "Plan controls",
      "Translate subscriptions into explicit feature permissions.",
    ],
    [
      "Self-service setup",
      "Let administrators invite members and assign roles.",
    ],
  ],
  process: [
    "Map account boundaries",
    "Test access across two sample tenants",
    "Rehearse upgrades and cancellations",
  ],
  uses: [
    "A training provider opens a workspace for each school.",
    "A reporting product limits exports by subscription.",
  ],
  technology: [
    "Isolation strategy",
    "Compare shared storage with separate databases against recovery, access and operating requirements.",
  ],
  example:
    "A tenant downgrades its plan. Existing reports remain readable while the system blocks new scheduled exports.",
  faq: [
    [
      "Can one user join several organizations?",
      "Yes. Model membership independently from identity and check the active organization on every request.",
    ],
    [
      "When should billing be connected?",
      "First define trial, renewal, cancellation and grace-period behavior. Then map payment events to those states.",
    ],
  ],
  solution: "saas-platforms",
  industry: "technology-saas",
  related: "cybersecurity",
  cta: "Plan your next tenant onboarding.",
  diagram: ["workflow", "Account", "Workspace", "Access"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "SaaS development for",
    emphasis: "the next customer, too.",
    image: { src: "/services/saas-development/hero.webp", alt: "Two distinct illustrative customer workspaces connected to a shared platform foundation." },
    primary: "Shape your SaaS product", secondary: "Explore the platform",
    sections: [["Product scope", "capabilities"], ["Workspace demo", "workspace"], ["Delivery", "delivery"], ["FAQs", "faq"]],
  },
  description: "Build a subscription product that can welcome the next organization without rebuilding the platform. Connect the customer experience, account boundaries, commercial rules and the systems behind each release.",
  metadata: { title: "SaaS Development Services", description: "Explore SaaS product development, MVP engineering, multi-tenant platforms, subscriptions, onboarding, administration and cloud architecture with CubixByte." },
  cta: "Make the next customer part of the plan.", action: "Shape your SaaS product",
  closing: { description: "Bring a product idea, a first customer journey or an existing platform. Let's define the next useful release." },
} satisfies import("../types").ServiceExperience;

export const productPaths = [
  { title: "Validate a new product", focus: "First useful release", detail: "Find the problem worth paying to solve. Prototype the primary journey; prioritize the minimum account, onboarding and billing features.", output: "Prioritized MVP backlog and acceptance criteria" },
  { title: "Grow an existing SaaS", focus: "A sustainable customer base", detail: "Examine onboarding friction, tenant-specific exceptions, access, performance and the economics of serving another organization.", output: "Risk-ranked platform evolution plan" },
] as const;
export const platformLayers = [
  ["Customer experience", "Signup, activation, daily workflows, account settings and support access."],
  ["Identity & tenant boundaries", "Memberships, invitations, roles and server-side access checks on every protected operation."],
  ["Commercial lifecycle", "Trials, plans, usage limits, subscription changes, renewal, failed payment and cancellation policies."],
  ["Connected services", "APIs, integrations, reporting, notifications and auditable background processing."],
  ["Platform operations", "Deployments, recovery, tenant-aware diagnostics, cost monitoring and controlled updates."],
] as const;
export const planModes = [
  { name: "Starter", role: "Owner", workspace: "Atlas Studio", exports: false, members: true, explanation: "The owner can manage members, but scheduled exports are not included in this illustrative plan." },
  { name: "Growth", role: "Owner", workspace: "Atlas Studio", exports: true, members: true, explanation: "An upgraded entitlement allows scheduled exports. The organization and its existing records remain unchanged." },
  { name: "Growth · member", role: "Member", workspace: "Atlas Studio", exports: true, members: false, explanation: "The plan allows exports, but membership management is restricted to the owner in this example." },
] as const;
export const tenantChoices = [
  ["Shared infrastructure", "Efficient shared operation, with explicit tenant scoping and tests against cross-tenant access."],
  ["Dedicated storage or deployment", "Greater separation where a customer's needs justify additional provisioning, monitoring and recovery work."],
  ["Hybrid approach", "Reserve isolated components for specific workloads or customer requirements rather than duplicating the entire product."],
] as const;
export const saasMilestones = [
  ["Product definition", "Map roles, core journeys, plan rules and the first useful release."],
  ["Working foundation", "Build tenant-aware identities, core workflows and automated isolation checks."],
  ["Commercial readiness", "Rehearse activation, plan changes, billing events and cancellation; set monitoring and support ownership."],
  ["Release & improve", "Agree acceptance, deployment, recovery and the product backlog for evidence-led improvements."],
] as const;
export const saasFaq: [string,string][] = [
  ["How much should an MVP include?", "Start with one paying-customer problem and the smallest useful journey. Authentication, account ownership and essential billing or access controls still need deliberate scope."],
  ["Can customers share infrastructure safely?", "A shared design can work with explicit authorization and tenant scoping, verified with tests across sample tenants. Requirements may justify dedicated storage or deployment."],
  ["Can we use an existing billing provider?", "Evaluate supported currencies, payment methods, subscription states, tax responsibilities and event delivery. The provider must be compatible with the product's commercial model."],
  ["What happens when a customer downgrades?", "Define the rules first: which actions stop, what existing data remains readable, whether an export is available and how users are notified."],
  ["Can you move our existing customers onto a new platform?", "We can scope tenant mapping, data transfer, reconciliation, access continuity and a staged cutover. The approach depends on the current system."],
  ["Who owns the platform after launch?", "Agree source, environments, accounts, billing credentials, documentation and support responsibilities before implementation. Maintenance can be scoped separately."],
];
