import type { ServiceNarrative, ServiceExperience, ServiceFaq } from "../types";
import type { ServiceSlug } from "../registry";

export const narrative = {
  description:
    "Build software around the way your operation works. Connect approvals, exceptions and records across teams without losing the history of a decision.",
  outcome: "Keep the same order in view from quote to invoice",
  problem: "One request, three versions of the truth",
  context:
    "Sales changes a quote after finance approves it. Operations still sees yesterday’s price. The problem begins when each team owns a different copy of the agreement.",
  capabilities: [
    ["Workflow design", "Map who can change a request at each stage."],
    [
      "System integration",
      "Pass approved changes to billing and fulfillment once.",
    ],
    [
      "Audit history",
      "Show the previous value, the author and the reason for a change.",
    ],
  ],
  process: [
    "Trace a disputed order",
    "Prototype the approval boundary",
    "Reconcile old and new records in parallel",
  ],
  uses: [
    "A purchasing desk routes exceptions by spend limit.",
    "A dispatch team reschedules a job without retyping the order.",
  ],
  technology: [
    "Record ownership",
    "Decide which system can write each field before connecting APIs. Use a stable request ID to recognize retries.",
  ],
  example:
    "A revised quote keeps its original ID. A price change invalidates approval and blocks invoicing until finance reviews the difference.",
  faq: [
    [
      "Should we customize an existing tool first?",
      "Check whether its standard permissions and extension points can express your approval rules. Build only the missing pieces.",
    ],
    [
      "How do we move existing records?",
      "Match identifiers, rehearse the import on a copy and compare totals before switching writes.",
    ],
  ],
  solution: "enterprise-management-systems",
  industry: "logistics",
  related: "software-modernization",
  cta: "Bring a workflow that keeps breaking.",
  diagram: ["workflow", "Quote", "Approval", "Invoice"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Custom software development.",
    emphasis: "Built around you.",
    image: {
      src: "/services/custom-software-development/ecosystem.webp",
      alt: "An order management system connects inventory, operations, finance and the customer portal.",
    },
    primary: "Discuss your project",
    secondary: "Explore what we build",
    sections: [
      ["Capabilities", "capabilities"],
      ["Approach", "approach"],
      ["Workflow", "simulation"],
      ["Delivery", "process"],
    ],
  },
  description:
    "Build a new product, connect the systems you rely on or evolve the software that runs your business. Shape the scope, architecture and release around the way people actually work.",
  metadata: {
    title: "Custom Software Development Services",
    description:
      "Explore custom software for new products, enterprise applications, internal tools and integrations. Compare build, integrate and modernize approaches and plan a release.",
  },
  cta: "What would you build if your software worked your way?",
  action: "Discuss your project",
  closing: {
      eyebrow: "CUSTOM SOFTWARE DEVELOPMENT",
    description:
      "Bring us a product idea, a process that takes too long or an existing system you want to improve.",
    secondaryAction: { href: "/services", label: "Explore all services" },
  },
} satisfies ServiceExperience;

export const relatedServices: ServiceSlug[] = [
  "software-modernization",
  "web-development",
  "mobile-app-development",
  "cloud-devops",
  "software-quality-assurance",
];

export const faq = {
  heading: ["Questions before you", "build."],
  items: [
    [
      "How do you estimate cost and timeline?",
      "We trace one complete task, including exceptions, integrations and data migration. That gives us a first release to estimate and a list of assumptions to check before committing to dates.",
    ],
    [
      "Can we keep our existing systems?",
      "Yes, where they still fit. For example, your warehouse can keep its picking software while a new order portal checks dispatch status before accepting a change.",
    ],
    [
      "Can operations continue during migration?",
      "Compare a read-only copy against live records first. Move one team at a time and agree when to roll back. If writes must pause, plan how to replay queued requests.",
    ],
    [
      "Who owns the source code?",
      "The agreement defines ownership and access. Clarify repository access, rights to custom code and any third-party licences before development starts.",
    ],
    [
      "What if our priorities change during development?",
      "Review the change against the next release. Decide together what to swap out, what can wait and whether the estimate needs to change.",
    ],
    [
      "What happens after launch?",
      "Agree who receives alerts, who can deploy fixes and how to escalate incidents. Your team can take over with a handover plan or discuss ongoing support.",
    ],
  ],
} satisfies ServiceFaq;

export const approaches = [
  {
    label: "Build new",
    image: "build",
    title: "Make your rules part of the software.",
    copy: "Build when a standard tool forces staff to manage approvals, exceptions or pricing in a separate spreadsheet.",
    benefits: [
      "Model the exceptions your team handles",
      "Test one working process before expanding",
    ],
    action: "Discuss a new build",
  },
  {
    label: "Integrate",
    image: "integrate",
    title: "Connect the tools that already work.",
    copy: "Choose integration when your teams trust their tools but still copy the same details between them.",
    benefits: [
      "Keep existing applications",
      "Sync records without manual entry",
    ],
    action: "Discuss integration",
  },
  {
    label: "Modernize",
    image: "modernize",
    title: "Replace the parts that slow you down.",
    copy: "Modernize when the system still does its job but even a small change puts day-to-day operations at risk.",
    benefits: [
      "Move one workflow at a time",
      "Compare records before switching over",
    ],
    action: "Discuss modernization",
  },
];

export const scenarios = [
  {
    label: "Awaiting fulfilment",
    question: "Dispatched?",
    review: false,
    status: "Pending",
    events: [
      "Dispatch has not started",
      "Delivery date updated",
      "Warehouse notified",
    ],
  },
  {
    label: "Already dispatched",
    question: "Dispatched?",
    review: true,
    status: "Dispatched",
    events: [
      "Original order preserved",
      "Operations notified",
      "Request logged",
    ],
  },
  {
    label: "Approval required",
    question: "Approval needed?",
    review: true,
    status: "On hold",
    events: [
      "Date change paused",
      "Manager notified",
      "Approval request logged",
    ],
  },
];

export const orderRecords = [
  ["Sales", "16 May", "The quote shows the new date."],
  ["Operations", "12 May", "The warehouse still has the original pick list."],
  ["Finance", "Pending", "The invoice is ready. Who can approve a correction?"],
] as const;

export const capabilities = [
  {
    id: "product",
    label: "New digital products",
    copy: "Turn a specific customer problem into a working application. Agree a useful first release, design the core journey and leave room for the product to evolve.",
    href: "/services/saas-development",
    link: "Explore SaaS development",
    title: "Product launch workspace",
    status: "Illustrative",
    rows: [
      ["Account setup", "Ready"],
      ["First user journey", "In review"],
      ["Release checks", "Planned"],
    ],
  },
  {
    id: "enterprise",
    label: "Enterprise applications",
    copy: "Design connected business applications around shared records, role-based permissions and approval rules. Fulfilment, stock and billing are one illustrative example.",
    href: "/solutions/enterprise-management-systems",
    link: "Explore enterprise systems",
    title: "Order 1048",
    status: "In sync",
    rows: [
      ["Warehouse", "Reserved"],
      ["Inventory", "Allocated"],
      ["Billing", "Ready"],
    ],
  },
  {
    id: "tools",
    label: "Internal tools",
    copy: "Replace repetitive spreadsheet work with task-specific dashboards, review queues and internal workflows that fit how your team makes decisions.",
    href: "/solutions/crm-business-management",
    link: "Explore business systems",
    title: "Review queue",
    status: "Operations",
    rows: [
      ["Date change", "Order 1048"],
      ["Address check", "Order 1049"],
      ["Stock hold", "Order 1050"],
    ],
  },
  {
    id: "portal",
    label: "Customer portals",
    copy: "Give customers, employees or partners a secure self-service place to manage accounts, track requests and understand the next step.",
    href: "/solutions/customer-employee-portals",
    link: "Explore portal solutions",
    title: "Order 1048",
    status: "In progress",
  },
  {
    id: "automation",
    label: "Process automation",
    copy: "Convert predictable steps into software rules, reserve human judgment for exceptions and retain a record of important approvals.",
    href: "#simulation",
    link: "Try the workflow",
    title: "Change request",
    status: "Routed",
    rows: [
      ["Request received", "Complete"],
      ["Dispatch check", "Complete"],
      ["Supervisor review", "Pending"],
    ],
  },
  {
    id: "api",
    label: "API integrations",
    copy: "Connect applications through documented interfaces and define which system owns each record. Plan for failed updates without duplicating business actions.",
    href: "#architecture",
    link: "See the integration layer",
    title: "Order events",
    status: "Connected",
    rows: [
      ["order.updated", "Sent"],
      ["warehouse.sync", "Received"],
      ["billing.sync", "Received"],
    ],
  },
  {
    id: "reporting",
    label: "Reporting",
    copy: "Build operational reports around decisions people make. Make the source, meaning and timing of each measure clear.",
    href: "/solutions/business-intelligence",
    link: "Explore analytics",
    title: "Time in queue",
    status: "Example",
    rows: [
      ["Sales", "12 min"],
      ["Review", "42 min"],
      ["Dispatch", "18 min"],
    ],
  },
  {
    id: "modernize",
    label: "Modernization",
    copy: "Extend or replace existing software in controlled increments, with data checks and rollback criteria before switching critical workflows.",
    href: "/services/software-modernization",
    link: "Explore modernization",
    title: "Migration plan",
    status: "In progress",
    rows: [
      ["Order history", "Verified"],
      ["New orders", "Parallel run"],
      ["Billing", "Scheduled"],
    ],
  },
] as const;

export const architectureLayers = [
  [
    "Interfaces",
    "Customers see the delivery date in their portal. Staff see the same order in a workspace with the actions their role allows.",
    "Two views of the same order.",
  ],
  [
    "Business rules",
    "The order service checks permissions and dispatch status before accepting a date change. An older version cannot overwrite a newer decision.",
    "One place to enforce the rules.",
  ],
  [
    "Integrations",
    "When an order changes, the warehouse and billing system need the same update. An integration layer delivers it to both and handles retries.",
    "One change, two systems updated.",
  ],
  [
    "Data",
    "The order record keeps the previous date, the new date and the approver. Billing retains ownership of the issued invoice.",
    "A traceable history of each decision.",
  ],
  [
    "Infrastructure",
    "If a downstream service goes offline, a queue holds the update. Monitoring flags stalled deliveries so operators can investigate.",
    "A recovery path for interrupted work.",
  ],
] as const;

export const applications = [
  [
    "logistics",
    "logistics",
    "Logistics",
    "Reschedule a delivery",
    "Check the dispatch cutoff before offering a new date.",
  ],
  [
    "healthcare",
    "healthcare",
    "Healthcare",
    "Move an appointment",
    "Match the new slot to a clinician and an available room.",
  ],
  [
    "retail",
    "retail-ecommerce",
    "Retail & E-commerce",
    "Reserve stock for pickup",
    "Hold the last item before confirming the pickup time.",
  ],
] as const;
export const delivery = [
  [
    "Discover",
    "Scope & workflow map",
    "Identify the audience, work to be done, constraints, success criteria and the assumptions that affect the estimate.",
  ],
  [
    "Model",
    "Prototype & architecture",
    "Review the core user journey, application boundaries, integration choices and the smallest useful release.",
  ],
  [
    "Build",
    "Working software & tests",
    "Review running increments against agreed acceptance criteria. Test important roles, integrations, failure paths and data integrity.",
  ],
  [
    "Release",
    "Release & handover plan",
    "Agree environment access, deployment, documentation and rollback criteria. Reconcile data before migration when applicable.",
  ],
  [
    "Improve",
    "Prioritized roadmap",
    "Review user feedback, operational issues and the next product decisions. Agree who owns future improvements and support.",
  ],
] as const;
export const stack = [
  {
    label: "Application",
    image: "build",
    title: "Change request",
    description:
      "Show available dates and explain when a supervisor needs to review the request.",
    rows: [
      ["Customer portal", "Request a date"],
      ["Review queue", "Resolve exceptions"],
    ],
  },
  {
    label: "Data",
    image: "data",
    title: "Order history",
    description:
      "Keep the current order easy to find and every approved change easy to trace.",
    rows: [
      ["Current state", "Order record"],
      ["Change history", "Audit log"],
    ],
  },
  {
    label: "Infrastructure",
    image: "infrastructure",
    title: "Dispatch updates",
    description:
      "Keep an approved change in a queue until the warehouse confirms receipt.",
    rows: [
      ["Delayed update", "Retry queue"],
      ["Repeated failure", "Operator alert"],
    ],
  },
] as const;
export const ownership = [
  {
    label: "Access & permissions",
    title: "Order permissions",
    caption: "Illustrative roles",
    rows: [
      ["Sales", "Propose change"],
      ["Supervisor", "Approve change"],
    ],
  },
  {
    label: "Monitoring & recovery",
    title: "Dispatch recovery",
    caption: "Illustrative response",
    rows: [
      ["Alert", "Update overdue"],
      ["Recovery", "Replay update"],
    ],
  },
  {
    label: "Code & handover",
    title: "Release handover",
    caption: "Illustrative checklist",
    rows: [
      ["Repository", "Verify access"],
      ["Runbook", "Test rollback"],
    ],
  },
] as const;
