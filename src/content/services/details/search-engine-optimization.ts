import type { ServiceNarrative, ServiceExperience } from "../types";

export const narrative = {
  description: "Improve how search engines discover and understand useful pages, and how visitors find the right information.",
  outcome: "Make relevant pages discoverable and useful",
  problem: "An important service page cannot be discovered",
  context: "A site has valuable service information but ambiguous titles, weak internal links and indexing issues.",
  capabilities: [["Technical SEO","Review crawlability, indexing, canonical URLs and performance."],["Content strategy","Map page purpose to genuine search questions."],["Monitoring","Use verified search data to prioritize improvements."]],
  process: ["Establish the baseline","Resolve technical and content priorities","Review search and business signals"],
  uses: ["A service company clarifies overlapping page intent.","An online store improves discoverability of product categories."],
  technology: ["Search visibility","Use Search Console and approved analytics; review indexing and query relevance."],
  example: "An important service page receives clearer title, useful content and internal links; indexing is checked after publication.",
  faq: [["Can you guarantee top rankings?", "No. Search engines independently rank pages; competition, content and other conditions affect results."],["How long does SEO take?", "Timing varies with site health, crawl behavior, competition and scope. Agree milestones and review evidence."]],
  solution: "ecommerce-marketplaces", industry: "retail-ecommerce", related: "digital-marketing",
  cta: "Which important page is your audience struggling to find?",
  diagram: ["workflow","Discover","Understand","Visit"],
} satisfies ServiceNarrative;
export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Be found for", emphasis: "the right questions.",
    image: { src: "/services/search-engine-optimization/hero.webp", alt: "Illustrative website and search analysis workspace with a magnifying lens." },
    primary: "Start a Project", secondary: "Explore SEO priorities",
    sections: [["Technical discovery","capabilities"],["Content strategy","intent"],["Measurement","monitoring"],["FAQs","faq"]],
  },
  description: "Improve organic search visibility through technical SEO, useful content, page-purpose clarity and internal linking. Prioritize discoverability and relevant visitors, not shortcuts or promises of rankings.",
  metadata: { title: "Search Engine Optimization (SEO) Services", description: "Explore technical SEO, crawl and indexing audits, search intent research, on-page optimization, internal linking and Search Console reporting." },
  cta: "Which important page is your audience struggling to find?", action: "Start a Project",
  closing: { description: "Share your website, priority services, customer questions and available search-performance data." },
} satisfies ServiceExperience;
export const crawlLayers = [
  ["Discover","Can search engines find the canonical URL through links and a sitemap?"],
  ["Access","Do response status, robots rules and rendering allow the intended content to be reached?"],
  ["Understand","Does the page have relevant headings, clear metadata and useful original content?"],
  ["Review","Inspect index status, query relevance and search performance after approved changes."],
] as const;
export const intent = [
  ["Understand a problem","Helpful explanatory content","How does a booking system prevent duplicate reservations?"],
  ["Compare approaches","Relevant service or comparison page","Custom software vs an off-the-shelf platform"],
  ["Find a provider","Dedicated service page and clear enquiry path","Custom software development services"],
] as const;
export const monitoring = [
  ["Technical health","Indexing status, canonical consistency, crawl errors and page experience."],
  ["Search relevance","Impressions, clicks and queries connected to the intended page."],
  ["Business outcomes","Qualified organic enquiries or completed actions using agreed measurement."],
] as const;
export const questions: [string,string][] = [
  ...narrative.faq,
  ["Do we need a separate page for every keyword?", "No. Group related queries by intent and develop distinct pages when the visitor need differs."],
  ["Can SEO work on an existing website?", "Yes, review current routes, technical health, content, links and existing search signals before changing them."],
  ["Do you use paid links or keyword stuffing?", "The approach is useful content and sound technical practices, not shortcuts intended to manipulate rankings."],
  ["How do we track improvement?", "Agree a baseline using authorized Search Console and analytics access, then compare relevant queries and business outcomes."],
];
