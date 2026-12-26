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
    id: "enterprise",
    label: "Enterprise applications",
    copy: "Keep fulfilment, stock and billing on the same version of an order.",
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
    copy: "Give operators a queue of exceptions with the context and permissions to resolve each one.",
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
    copy: "Let customers track orders, request changes and see what happens next.",
    href: "/solutions/customer-employee-portals",
    link: "Explore portal solutions",
    title: "Order 1048",
    status: "In progress",
  },
  {
    id: "automation",
    label: "Process automation",
    copy: "Route changes by dispatch status. Ask a supervisor only when an exception needs a decision.",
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
    copy: "Send an approved delivery date to the warehouse and billing tools. Retry a failed update without duplicating an invoice.",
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
    copy: "Trace a delayed order to the decision that held it up. Compare the time spent in each queue.",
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
    copy: "Move one part of a live system at a time. Reconcile both versions before switching the source of truth.",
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
    "Workflow map",
    "Walk through a routine order and one that needed a manual fix. Mark where the two paths diverge.",
  ],
  [
    "Model",
    "Interactive prototype",
    "Try a date change as a sales agent and a supervisor. Check who can approve it and what each person sees.",
  ],
  [
    "Build",
    "Working software",
    "Connect the order screen to dispatch. Test a rejected change and a delayed reply from the warehouse.",
  ],
  [
    "Release",
    "Migration plan",
    "Compare a sample of orders in both systems and rehearse switching back before moving live records.",
  ],
  [
    "Improve",
    "Prioritized roadmap",
    "Review unresolved exceptions with operators and choose the next rule to automate.",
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
