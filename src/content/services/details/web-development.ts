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
