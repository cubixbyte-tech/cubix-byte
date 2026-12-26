import type { ServiceNarrative, ServiceExperience } from "../types";

export const narrative = {
  description:
    "Connect search engine optimization and digital marketing to the actions that matter after a visit, from a qualified enquiry to a completed order.",
  outcome: "Connect search intent to qualified demand",
  problem: "Traffic rises while enquiries stay flat",
  context:
    "A campaign brings people to a broad category page. Their specific question goes unanswered and the next step is buried below unrelated offers.",
  capabilities: [
    [
      "Search engine optimization",
      "Match search intent to useful, discoverable pages.",
    ],
    [
      "Campaign planning",
      "Connect each audience and message to a relevant landing page.",
    ],
    ["Measurement", "Distinguish a visit from a qualified action."],
  ],
  process: [
    "Map intent to landing pages",
    "Check tracking against actual submissions",
    "Compare enquiry quality across channels",
  ],
  uses: [
    "A retailer helps shoppers find compatible accessories.",
    "A consultancy routes service enquiries to the right team.",
  ],
  technology: [
    "Measurement boundaries",
    "Define conversion events, consent requirements and reporting ownership before comparing channels.",
  ],
  example:
    "A campaign report separates form starts from completed enquiries and checks the latter against accepted records in the sales system.",
  faq: [
    [
      "Should we start with SEO or a campaign?",
      "Use search research to understand existing demand. A campaign can test a specific message when there is a clear audience and budget.",
    ],
    [
      "Can rankings or lead volumes be guaranteed?",
      "No. Competition, demand and platform changes affect both. Agree on measurable actions and how to interpret changes.",
    ],
  ],
  solution: "ecommerce-marketplaces",
  industry: "retail-ecommerce",
  related: "branding-design",
  cta: "Trace the path from search to enquiry.",
  diagram: ["interface", "Search", "Visit", "Enquiry"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Get discovered.", emphasis: "Give interest a direction.",
    image: { src: "/services/digital-marketing/hero.webp", alt: "Illustrative search, website and analytics interfaces on desktop and mobile." },
    primary: "Start a Project", secondary: "Explore the growth journey",
    sections: [["Growth journey", "capabilities"], ["Search and campaigns", "channels"], ["Measurement", "measurement"], ["FAQs", "faq"]],
  },
  description: "Connect technical SEO, useful search-led content, paid campaigns and landing-page experience around the actions your business needs. Measure the path from relevant discovery to qualified demand without treating clicks as a sales result.",
  metadata: { title: "SEO and Digital Marketing Services", description: "Explore technical SEO, search intent, content strategy, paid campaign planning, landing pages and conversion measurement." },
  cta: "Where does your customer journey lose momentum?",
  action: "Start a Project",
  closing: { description: "Bring your website, audience, growth goals and any available performance data." },
} satisfies ServiceExperience;
export const channels = [
  { title: "Organic search", scope: ["Technical crawl and indexing review", "Search-intent research and content mapping", "On-page clarity, internal links and metadata", "Search Console monitoring and prioritization"], note: "Build useful, accessible pages that answer relevant questions; neither indexing nor rankings can be guaranteed." },
  { title: "Digital campaigns", scope: ["Audience and offer definition", "Paid search or social campaign planning", "Relevant landing pages and creative testing", "Budget, conversion and quality review"], note: "Select channels around customer behavior, budget and consent-ready measurement. Spend and commercial targets are agreed separately." },
] as const;
export const funnel = [
  ["Discovery", "Relevant search or campaign", "Impressions and qualified reach"],
  ["Consideration", "A page answers the visitor’s intent", "Relevant visits and engagement"],
  ["Action", "A clear form, call or checkout", "Validated completions, not button clicks"],
  ["Quality", "Sales or operations reviews the outcome", "Accepted enquiries or completed orders"],
] as const;
export const questions: [string, string][] = [
  ...narrative.faq,
  ["How long does SEO take?", "It depends on site health, competition, content and demand. Set a baseline and milestones rather than promising a ranking date."],
  ["Do you manage advertising spend?", "Agree channels, account access, spend limits, billing and approval before any campaign launches."],
  ["Can you improve an existing website?", "Yes, assess indexability, page intent, speed, navigation and conversion friction; coordinate implementation with the site owner."],
  ["How do we measure meaningful results?", "Agree the definition of a qualified action, validate events against actual records and respect applicable consent preferences."],
];
