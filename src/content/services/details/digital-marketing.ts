import type { ServiceNarrative, ServiceExperience } from "../types";

export const narrative = {
  description: "Plan campaigns around a defined audience, offer, creative, landing page and meaningful conversion.",
  outcome: "Turn relevant campaign interest into qualified demand",
  problem: "Advertising generates clicks, but demand remains unclear",
  context: "A campaign sends people to a broad landing page and reports button clicks rather than accepted enquiries.",
  capabilities: [["Campaign strategy","Define audience, channel, offer and budget."],["Creative and landing pages","Test a message that matches the visitor’s need."],["Conversion measurement","Validate completions and qualification against agreed records."]],
  process: ["Define the audience and offer","Launch approved tests","Review qualified actions"],
  uses: ["A service business tests distinct campaign messages.","A retailer evaluates campaign visits through completed purchases."],
  technology: ["Measurement boundaries","Agree event definitions, consent, account ownership and reporting."],
  example: "A campaign report distinguishes visits, form starts, completed enquiries and accepted leads.",
  faq: [["Do you guarantee lead volume?", "No. Demand, competition, creative, budget and conversion experience affect results."],["Who controls the ad accounts and spend?", "Agree ownership, authorized access, billing, budget ceilings and approvals before launch."]],
  solution: "ecommerce-marketplaces", industry: "retail-ecommerce", related: "search-engine-optimization",
  cta: "What should the next campaign actually achieve?",
  diagram: ["interface","Campaign","Landing page","Qualified action"],
} satisfies ServiceNarrative;
export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Reach the right audience.", emphasis: "Make the next action count.",
    image: { src: "/services/digital-marketing/hero.webp", alt: "Illustrative digital campaign landing page and analytics workspace." },
    primary: "Start a Project", secondary: "Explore campaign planning",
    sections: [["Campaign journey","capabilities"],["Channels and creative","channels"],["Measurement","measurement"],["FAQs","faq"]],
  },
  description: "Plan digital marketing campaigns around audiences, offers, creative and relevant landing pages. Connect paid search, social, content and approved lifecycle campaigns to meaningful outcomes with clear budget and measurement boundaries.",
  metadata: { title: "Digital Marketing and Campaign Strategy Services", description: "Explore paid search, social campaigns, creative strategy, landing pages, content and conversion measurement for qualified demand." },
  cta: "What should the next campaign actually achieve?", action: "Start a Project",
  closing: { description: "Bring your audience, offer, goals, current campaign data and planned budget." },
} satisfies ServiceExperience;
export const channels = [
  { title:"Paid search",scope:["Audience intent and keyword research","Campaign and offer alignment","Approved spend and conversion goals"],note:"Reach people with relevant intent; validate actual enquiry quality."},
  { title:"Paid social and creative",scope:["Audience definition","Creative concepts and approved variants","Landing-page message continuity"],note:"Test a specific message and avoid treating engagement as sales."},
  { title:"Content and lifecycle",scope:["Useful content around the customer journey","Approved email and follow-up workflows","Consent and audience preferences"],note:"Select channels and contact practices appropriate to the actual audience."},
] as const;
export const funnel = [
  ["Campaign","Audience and offer","Relevant reach"],
  ["Landing page","Clear message and next step","Relevant visits"],
  ["Action","Completed form, call or purchase","Validated conversions"],
  ["Quality","Sales or operations review","Accepted enquiries or orders"],
] as const;
export const questions: [string,string][] = [
  ...narrative.faq,
  ["How do we select channels?", "Compare the intended audience, offer, budget, sales cycle and measurable action before selecting paid or organic distribution."],
  ["Can you improve campaign landing pages?", "Yes, review message alignment, form usability, trust information and conversion paths with the website owner."],
  ["How do we know a lead is qualified?", "Agree the business definition and reconcile completed enquiries with accepted records."],
  ["Is SEO included?", "SEO is a separate service focused on organic discovery. We can coordinate both where the growth plan calls for it."],
];
