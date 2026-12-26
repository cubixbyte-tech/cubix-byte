import type { ServiceNarrative, ServiceExperience } from "../types";

export const narrative = {
  description:
    "Give product and marketing teams a coherent visual identity with practical rules for type, color, imagery and everyday assets.",
  outcome: "Keep the identity recognizable at every size",
  problem: "Every channel looks like a different company",
  context:
    "A launch brings together slides, product screens and a landing page. Each uses a different mark and a different visual hierarchy.",
  capabilities: [
    [
      "Identity direction",
      "Define the visual characteristics the brand should communicate.",
    ],
    ["Graphic systems", "Set rules for typography, spacing and imagery."],
    [
      "Asset preparation",
      "Organize exports around the channels that use them.",
    ],
  ],
  process: [
    "Audit existing touchpoints",
    "Compare directions in real layouts",
    "Test handoff with a repeatable template",
  ],
  uses: [
    "A product team aligns onboarding with its website.",
    "A campaign team adapts one identity across placements.",
  ],
  technology: [
    "Asset formats",
    "Choose scalable artwork for marks and size raster imagery for each destination. Record usage rights with the approved files.",
  ],
  example:
    "A compact lockup is tested in a mobile header, a proposal cover and a monochrome printout before its minimum size is documented.",
  faq: [
    [
      "Can we retain the current logo?",
      "Yes. An identity refresh can preserve the mark while improving the system around it.",
    ],
    [
      "Which formats should we request?",
      "List your publishing tools and placements. Include editable masters, scalable assets and sized exports where needed.",
    ],
  ],
  solution: "customer-employee-portals",
  industry: "media-entertainment",
  related: "ui-ux-design",
  cta: "Bring the places your brand needs to work.",
  diagram: ["interface", "Identity", "System", "Assets"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "An identity that holds", emphasis: "wherever it appears.",
    image: { src: "/services/branding-design/hero.webp", alt: "Illustrative brand identity presented through printed stationery, tactile paper samples and typographic layouts." },
    primary: "Start a Project", secondary: "Explore identity design",
    sections: [["Identity design", "capabilities"], ["Brand in use", "applications"], ["Brand toolkit", "toolkit"], ["FAQs", "faq"]],
  },
  description: "Make your business recognizable beyond a logo. Develop a coherent visual identity, typography, color and graphic language that can move from a digital product to a presentation, a campaign or a printed object.",
  metadata: { title: "Branding and Graphic Design Services", description: "Develop brand identity, logo systems, typography, color palettes, graphic design, brand guidelines and digital and print applications." },
  cta: "What should people recognize before they read your name?",
  action: "Start a Project",
  closing: { description: "Share your audience, positioning, existing identity or the places your brand needs to appear." },
} satisfies ServiceExperience;

export const identityScope = [
  ["Brand direction", "Understand the audience, positioning and visual territory; explore distinct creative directions."],
  ["Identity system", "Develop the mark, wordmark, typography, colors, composition, imagery and graphic rules."],
  ["Graphic applications", "Apply the identity to agreed surfaces, such as presentations, social graphics, print and digital interfaces."],
] as const;

export const toolkit = [
  ["Master identity files", "Editable artwork in agreed formats, plus appropriate SVG, PDF and raster exports for the chosen uses."],
  ["Responsive logo variants", "Full lockups, compact marks, monochrome and inverse treatments with minimum-size and clear-space guidance."],
  ["Visual language", "Palette values, type hierarchy, image direction and composition rules, including usage examples."],
  ["Reusable applications", "Agreed layouts and editable templates so future materials can remain consistent without starting over."],
] as const;

export const questions: [string, string][] = [
  ...narrative.faq,
  ["Is this a logo-only service?", "It can be scoped to a logo refresh, but a broader identity covers the type, color, composition and application rules that make the mark useful."],
  ["Can you keep parts of an existing brand?", "Yes. Review what audiences already recognize, retain useful equity and identify the elements that need a change."],
  ["Do you provide print-ready files?", "Print formats, dimensions, color profiles, bleed and finishing requirements can be agreed with the chosen printer before final export."],
  ["Can our own team maintain the identity?", "The deliverable scope can include editable source files, practical guidelines and reusable templates. Agree font and asset licensing separately."],
];
