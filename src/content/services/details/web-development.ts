import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Build a website or browser application around the actions visitors need to complete, from finding information to managing an account.",
  outcome: "Give editors control over the pages customers use",
  problem: "A simple change needs a developer",
  context:
    "Editors wait for a release to publish a correction. Visitors follow an old search result into a form that no longer matches the offer.",
  capabilities: [
    [
      "Content structure",
      "Give editors reusable fields and a clear preview.",
    ],
    [
      "Accessible interfaces",
      "Make navigation and forms usable with a keyboard.",
    ],
    [
      "Connected submissions",
      "Route each enquiry to the right system and acknowledge receipt.",
    ],
  ],
  process: [
    "Inventory high-value URLs",
    "Test the critical journey on slow connections",
    "Check redirects and submissions at launch",
  ],
  uses: [
    "A course catalogue filters programs by eligibility.",
    "A client portal lets customers update their details.",
  ],
  technology: [
    "Rendering and freshness",
    "Publish stable editorial pages ahead of time. Fetch private account information only for the signed-in visitor.",
  ],
  example:
    "A course page can stay cached while the booking step checks live seat availability before confirming a place.",
  faq: [
    [
      "Can we keep our current CMS?",
      "Yes, if its content model, permissions and publishing interface fit the new site. Test a representative page first.",
    ],
    [
      "How do we protect existing links?",
      "Map old URLs to equivalent destinations and verify response codes, canonical links and internal navigation.",
    ],
  ],
  solution: "customer-employee-portals",
  industry: "education",
  related: "ui-ux-design",
  cta: "Show us the web journey that matters.",
  diagram: ["interface", "Search", "Course", "Booking"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Web development for",
    emphasis: "the way people use the web.",
    image: { src: "/services/web-development/hero.webp", alt: "Illustrative website booking interface shown in a desktop browser and on a phone." },
    primary: "Plan your web project",
    secondary: "Explore web capabilities",
    sections: [["What we build", "capabilities"], ["Responsive experience", "responsive"], ["Launch readiness", "launch"], ["Web FAQs", "faq"]],
  },
  description: "From a website that earns a first conversation to a browser application people use daily. We design and engineer the front end, content, integrations and release around the journeys that matter.",
  metadata: {
    title: "Web Development Services",
    description: "Explore CubixByte web development for responsive websites, web apps, customer portals, CMS integration, accessibility and search-ready launches.",
  },
  cta: "What should your website make easier?",
  action: "Plan your web project",
  closing: { description: "Bring your current site, a product idea or a journey people struggle to complete. We can discuss the right starting point." },
} satisfies import("../types").ServiceExperience;

export const webProjects = [
  { title: "Marketing & content websites", intent: "Turn research into a conversation.", details: "Landing pages, service libraries, editorial CMS, lead capture, localization and analytics.", deliverable: "A publishing-ready website" },
  { title: "Web applications", intent: "Make recurring work simpler.", details: "Authenticated dashboards, role-based interfaces, interactive forms, APIs and business logic.", deliverable: "A working browser product" },
  { title: "Customer & employee portals", intent: "Put the right information in people's hands.", details: "Account access, self-service requests, document management, status updates and connected systems.", deliverable: "An integrated self-service experience" },
] as const;

export const webDecisions = [
  { title: "Rendering", detail: "Pre-render public content where appropriate; keep account data private and request fresh information when the task needs it.", evidence: "Route and caching plan" },
  { title: "Content ownership", detail: "Define content types, preview, editorial roles and publishing approvals before selecting a CMS.", evidence: "Editable content model" },
  { title: "Integrations", detail: "Plan authentication, form delivery, payments or CRM connections with clear success and failure states.", evidence: "Documented integration contracts" },
] as const;
export const launchChecks = [
  ["Experience", "Check keyboard navigation, contrast, forms, breakpoints and meaningful error recovery."],
  ["Performance", "Measure actual page loading, interaction responsiveness and layout stability; set budgets around the target audience."],
  ["Search & migration", "Inventory existing URLs, map permanent redirects, verify canonical links, metadata and sitemap eligibility."],
  ["Ownership", "Hand over source, deployment access, CMS editing guidance and a practical rollback plan."],
] as const;
export const webFaq: [string, string][] = [
  ["Do we need a new website or a web application?", "Choose a website when the priority is publishing information and generating enquiries. Choose an application when users need to sign in, work with data or complete a recurring process. Both can coexist."],
  ["Can we keep our current CMS?", "Often, yes. We assess content structure, editor roles, integration requirements and preview support before proposing a migration."],
  ["Can you redesign our website without losing search visibility?", "We plan URL mapping, redirects, canonical URLs and monitoring before release. Search rankings are not guaranteed; migration can cause temporary fluctuations."],
  ["Will the site work on phones and tablets?", "Responsive design is part of the scope. We test screens and interaction paths on representative device sizes, including navigation, form completion and keyboard input."],
  ["What happens after launch?", "Agree on handover, hosting ownership, content editing, monitoring and maintenance responsibilities at the start. Ongoing support can be scoped separately."],
  ["How do you estimate the project?", "We assess page types, design scope, CMS and integrations, data migration and release requirements. That gives us the basis for milestones and an estimate."],
];
