import type { ServiceNarrative } from "../types";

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
