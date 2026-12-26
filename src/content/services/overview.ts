import { defaultPageCta } from "@/content/page-cta";
import type { PageCtaProps } from "@/components/shared/page-cta";
import type { ServiceCategoryId, ServiceSlug } from "./registry";

export const finalCta = {
  eyebrow: "Project enquiries",
  title: "Start with the work that matters most.",
  description:
    "Tell us what needs to change and what has to keep working along the way.",
  primaryAction: defaultPageCta.primaryAction,
  secondaryAction: defaultPageCta.secondaryAction,
} satisfies PageCtaProps;

type Pathway = {
  goal: string;
  question: string;
  guidance: string;
  routes: ServiceSlug[];
};
export const pathways: Pathway[] = [
  {
    goal: "Build a new product or platform",
    question: "What would make the first release useful?",
    guidance:
      "Choose one task a real user can complete from start to finish. For a booking product, that might mean finding a slot, confirming it and receiving a reminder.",
    routes: ["custom-software-development", "saas-development"],
  },
  {
    goal: "Modernize a system that stopped keeping up",
    question: "Where do changes get stuck?",
    guidance:
      "Pick a recent change that took longer than expected. Trace which data, integrations and approvals made it difficult before deciding what to replace.",
    routes: ["software-modernization", "it-consulting"],
  },
  {
    goal: "Introduce AI or automation into real workflows",
    question: "Which decisions require judgment?",
    guidance:
      "Separate predictable steps from ambiguous ones. A rule can route a complete claim. A model might extract missing context for a person to check.",
    routes: ["ai-agents-automation", "generative-ai"],
  },
  {
    goal: "Strengthen cloud, security or quality",
    question: "What happens when something fails?",
    guidance:
      "Walk through the last incident. A permissions gap, a missed regression and a slow recovery each call for a different first step.",
    routes: ["cloud-devops", "cybersecurity", "software-quality-assurance"],
  },
  {
    goal: "Extend an engineering team",
    question: "Who will manage the work?",
    guidance:
      "If your team runs planning and review, consider adding a specialist. If a separate group can own a product area, explore a dedicated team.",
    routes: ["dedicated-development-teams", "staff-augmentation"],
  },
  {
    goal: "Improve product experience or digital growth",
    question: "Where do people turn back?",
    guidance:
      "Look at the journey from the search result to the first useful action. The gap may be in how the product is found, or in what happens after sign-up.",
    routes: ["ui-ux-design", "search-engine-optimization", "digital-marketing"],
  },
  {
    goal: "Set up reliable business communication and support",
    question: "What keeps your team from responding?",
    guidance:
      "Consider how incoming calls reach the right person, how staff get access to business tools and where customer or technical issues are escalated.",
    routes: ["business-communication-voip", "google-workspace", "customer-support-outsourcing", "it-technical-support"],
  },
];

export const categoryNotes: Record<ServiceCategoryId, string> = {
  "software-engineering":
    "When a sale passes through three spreadsheets, give sales and operations a single record they can both update.",
  "ai-automation":
    "When a queue fills with unstructured requests, extract the facts and flag the cases that still need judgment.",
  "cloud-security-strategy":
    "When every release feels risky, trace what can fail, who has access and how the team will recover.",
  "product-experience":
    "When people abandon a task, watch what they try first. Use that evidence to rethink the interface and its language.",
  "engineering-delivery":
    "When a migration competes with product work, decide who owns each release and where extra capacity belongs.",
  "digital-growth":
    "When traffic grows but enquiries stall, connect search intent to a landing page with a clear next step.",
  "business-operations-support":
    "When a dispatcher misses an enquiry or a team loses access to a shared tool, connect calling, workspace access and support ownership.",
};

export const models = [
  { id: "project", title: "Defined project delivery", fit: "A clear outcome and a release to work toward.", role: "Agree scope and acceptance criteria.", caption: "Scope → Build → Release" },
  { id: "team", title: "Dedicated development team", fit: "A product that needs sustained engineering capacity.", role: "Set priorities and review progress.", caption: "One workstream. One aligned team." },
  { id: "specialist", title: "Staff augmentation", fit: "A delivery team with a particular expertise or capacity gap.", role: "Lead planning and daily work.", caption: "Your team + the missing expertise" },
  { id: "discovery", title: "Discovery & technical advisory", fit: "An important decision with assumptions that still need testing.", role: "Choose the questions to answer.", caption: "Evidence before commitment" },
  { id: "support", title: "Ongoing improvement & support", fit: "A live product that needs agreed maintenance and refinement.", role: "Prioritize changes and approve releases.", caption: "Observe → Improve → Verify" },
] as const;

export const platforms = [
  [
    "Enterprise platforms",
    "Keep procurement, approvals and stock movements in sync.",
    "enterprise-management-systems",
  ],
  [
    "AI workflow systems",
    "Read incoming documents and route exceptions for review.",
    "ai-business-automation",
  ],
  [
    "Multi-tenant SaaS",
    "Separate each customer’s data, plans and permissions.",
    "saas-platforms",
  ],
  [
    "Commerce and marketplaces",
    "Split an order across sellers and reconcile refunds.",
    "ecommerce-marketplaces",
  ],
  [
    "Web and mobile products",
    "Give customers and field teams a shared view of each request.",
    "customer-employee-portals",
  ],
  [
    "Data and cloud foundations",
    "Trace a report back to the source and control who can see it.",
    "business-intelligence",
  ],
] as const;

export const questions = [
  [
    "What should we bring to a first conversation?",
    "A recent example is enough. Show where a task begins, where someone has to intervene and what a good result would look like. Leave out sensitive customer information.",
  ],
  [
    "Can we explore feasibility before funding a build?",
    "Yes. Use discovery to answer a specific investment question. For example, test whether your existing system can expose the data a new portal needs.",
  ],
  [
    "How do we choose between a dedicated team and staff augmentation?",
    "Choose staff augmentation when your team can direct the work and review contributions. A dedicated team fits a separable workstream with a product owner and an agreed release process.",
  ],
  [
    "When is a simpler rule better than AI?",
    "Use a rule when the inputs and decision are predictable. If interpretation is unavoidable, compare the model with a manual baseline and decide which errors require review.",
  ],
  [
    "Can we improve a live platform in stages?",
    "Start with a workflow that can be isolated. Compare results against the live system and define a way back before moving users across.",
  ],
  [
    "What if the work spans several services?",
    "Give the teams one acceptance test. For a checkout, that could be a customer completing payment, the warehouse receiving the order and finance seeing the same total.",
  ],
] as const;

export const delivery = [
  [
    "Understand the opportunity",
    "Follow one actual request through the business and locate the first delay.",
  ],
  [
    "Shape the right system",
    "Test the assumption that could change the scope or the choice of service.",
  ],
  [
    "Build with discipline",
    "Connect the smallest useful workflow and test the failure paths alongside it.",
  ],
  [
    "Improve as the business evolves",
    "Use support conversations and operating data to guide the next release.",
  ],
] as const;
