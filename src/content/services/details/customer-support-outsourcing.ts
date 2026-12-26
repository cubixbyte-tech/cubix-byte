import type { ServiceNarrative, ServiceExperience } from "../types";

// Coverage, channels, staffing and service levels require company approval.
export const narrative = {
  description:
    "Define a customer support operation around the enquiries your business receives, the decisions agents can make and the cases that need escalation.",
  problem: "The customer explains the same issue twice.",
  outcome: "Carry the context from first contact to resolution.",
  context:
    "A customer asks about a delayed delivery. The support agent needs the order history and a reliable escalation path to dispatch instead of asking the customer to start again.",
  capabilities: [
    ["Support scope", "Define enquiry types, supported channels, working hours and the boundaries of agent responsibility."],
    ["Knowledge and escalation", "Prepare approved answers, accessible reference material and a handoff process for exceptions."],
    ["Quality and reporting", "Agree how to review sample conversations, unresolved cases and customer feedback."],
  ],
  process: ["Identify recurring customer needs", "Agree workflows and escalation owners", "Define a readiness and quality review"],
  uses: ["An online retailer routes order-status questions and returns to the appropriate owner.", "A logistics desk escalates delayed-delivery enquiries with the relevant job details."],
  technology: ["Customer data boundaries", "Clarify access to customer records, the approved support channels and requirements for retaining conversation history."],
  example: "A support request keeps its original context when the responsible operations team takes over, so the customer does not need to repeat the details.",
  faq: [
    ["What coverage hours are available?", "Discuss required hours, channels, languages and expected enquiry volumes. Coverage and service levels must be agreed before an engagement."],
    ["How should complex enquiries be handled?", "Identify which decisions support staff are authorised to make and who owns exceptions, then document the escalation path."],
  ],
  solution: "crm-business-management",
  industry: "logistics",
  related: "business-communication-voip",
  cta: "Define the support your customers need.",
  diagram: ["workflow", "Customer enquiry", "Support review", "Resolution or handoff"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Keep the conversation", emphasis: "moving toward resolution.",
    image: { src: "/services/customer-support-outsourcing/hero.webp", alt: "Illustrative customer support professional using a headset at a workstation." },
    primary: "Start a Project", secondary: "Explore support operations",
    sections: [["Support scope", "capabilities"], ["Customer handoff", "handoff"], ["Support quality", "quality"], ["FAQs", "faq"]],
  },
  description: "Design and scope a customer support operation around the channels, recurring questions and decisions that matter to your customers. Build consistent knowledge, case ownership, escalation and review practices before agreeing coverage.",
  metadata: { title: "Customer Support Outsourcing Services", description: "Plan outsourced customer service, phone, email and chat workflows, knowledge bases, escalation, case quality and reporting." },
  cta: "What should your customers never have to explain twice?",
  action: "Start a Project",
  closing: { description: "Share your channels, inquiry types, volumes, coverage needs and current support process." },
} satisfies ServiceExperience;
export const supportScope = [
  ["Order and service enquiries", "Status, delivery information and approved account questions."],
  ["Customer communication", "Phone, email or chat workflows agreed for the operation."],
  ["Requests and exceptions", "Approved decisions, handoffs and escalation for matters beyond authority."],
] as const;
export const handoff = [
  ["Customer", "My delivery window has passed. Can you check where my order is?"],
  ["Support agent", "Capture the order reference through the approved verification process, check the latest status and explain the agreed next step."],
  ["Operations owner", "Receive the relevant case context, update the job status and return an approved response."],
  ["Support agent", "Communicate the update to the customer and record whether the case is resolved or needs follow-up."],
] as const;
export const quality = [
  ["Case ownership", "Unresolved requests always have a responsible person and next action."],
  ["Accuracy", "Sample responses against approved knowledge and decision boundaries."],
  ["Customer experience", "Review clarity, continuity and customer feedback where available."],
  ["Reporting", "Agree definitions for response, resolution, backlog and escalation; review trends rather than inventing targets."],
] as const;
export const questions: [string, string][] = [
  ...narrative.faq,
  ["Which customer support channels can we outsource?", "Discuss phone, email, chat and ticket channels, supported languages, operating tools and the team's approved capabilities."],
  ["How will agents learn our business?", "Agree knowledge material, example cases, authorized decisions, training and readiness criteria before coverage begins."],
  ["Can support staff issue refunds or change orders?", "Only if the business explicitly authorizes such decisions and provides the necessary controls and escalation rules."],
  ["How is customer information handled?", "Define minimum access, approved tools, data retention, verification and incident reporting in the engagement and relevant agreements."],
];
