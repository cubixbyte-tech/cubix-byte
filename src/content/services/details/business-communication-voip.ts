import type { ServiceNarrative, ServiceExperience } from "../types";

// Draft scope; confirm supported countries, providers and operating terms
// before publication. No partner status or availability is implied.
export const narrative = {
  description:
    "Plan business calling around your team's actual work, from dispatcher handoffs to customer enquiries. Explore business phone setup, routing and a controlled transition.",
  problem: "A missed call should not become a missed job.",
  outcome: "Give every incoming call a clear destination.",
  context:
    "A customer calls a dispatch number while the assigned operator is busy. Without a routing rule and a shared handoff, the update may never reach the person coordinating the job.",
  capabilities: [
    ["Provider selection", "Compare Google Voice, 8x8, Quo (OpenPhone) and Zoom Phone against the required calling regions, features and cost."],
    ["Call routing and team setup", "Map numbers, team access, ring groups and escalation requirements before configuring the selected provider."],
    ["Transition and handoff", "Test inbound and outbound calls, voicemail and routing before moving the working team."],
  ],
  process: ["Map numbers and call destinations", "Configure and test a small group", "Agree the cutover and administration handoff"],
  uses: ["A dispatch team separates active job calls from new enquiries.", "A customer service desk sends an unanswered call to an agreed backup."],
  technology: ["Number and policy ownership", "Confirm licences, number availability, porting eligibility and local calling requirements with the chosen provider."],
  example: "An illustrative dispatch call reaches the assigned queue. If nobody answers, the agreed backup receives the call or a voicemail task.",
  faq: [
    ["Can we retain our existing number?", "That depends on provider eligibility, country and number type. Confirm these conditions before scheduling a migration."],
    ["Which phone platform should we use?", "Start with the countries, team size, call volume and routing requirements, then compare available plans."],
  ],
  solution: "crm-business-management",
  industry: "logistics",
  related: "customer-support-outsourcing",
  cta: "Bring us your team's calling requirements.",
  diagram: ["workflow", "Incoming call", "Dispatch queue", "Operator"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "One business number.", emphasis: "The right person answers.",
    image: { src: "/services/business-communication-voip/hero.webp", alt: "Illustrative professional dispatch workstation with a desk phone and headset." },
    primary: "Start a Project", secondary: "Explore call routing",
    sections: [["Call routing", "capabilities"], ["Platform selection", "platforms"], ["Migration and setup", "cutover"], ["FAQs", "faq"]],
  },
  description: "Plan and configure business phone systems for dispatchers, customer teams and growing operations. Compare available Google Voice, 8x8, Quo (formerly OpenPhone) and Zoom Phone options around your actual call flows, number requirements and team access.",
  metadata: { title: "Business Phone and VoIP Setup Services", description: "Business calling and dispatch phone setup, provider selection, phone routing, shared numbers, voicemail, number porting and migration planning." },
  cta: "How should your next customer call reach the right person?",
  action: "Start a Project",
  closing: { description: "Tell us your calling countries, team size, current provider and number requirements." },
} satisfies ServiceExperience;
export const scenarios = [
  { name: "Available operator", steps: ["Incoming dispatch call", "Dispatch queue", "Available operator", "Job update recorded"], outcome: "The assigned operator receives the call and records the relevant update." },
  { name: "All operators busy", steps: ["Incoming dispatch call", "Dispatch queue", "Agreed backup", "Callback task if unanswered"], outcome: "The agreed fallback prevents the caller from being left without a next step." },
  { name: "Outside working hours", steps: ["Incoming dispatch call", "Hours rule", "Approved recorded message", "Voicemail or callback queue"], outcome: "The caller receives accurate availability information and the team has a follow-up path." },
] as const;
export const platforms = [
  ["Google Voice", "Evaluate integration with Google Workspace, supported regions, number types and available plan features."],
  ["8x8", "Assess business calling, routing and administration against regional availability and licensing."],
  ["Quo (OpenPhone)", "Assess shared business calling and team collaboration against supported locations and number requirements."],
  ["Zoom Phone", "Evaluate calling, queue behavior and collaboration needs against the chosen phone plan."],
] as const;
export const cutover = [
  ["Inventory", "Existing numbers, countries, users, devices and ownership."],
  ["Pilot", "Configure a test group and verify approved call routes."],
  ["Transition", "Confirm port eligibility, provider timing and rollback arrangements."],
  ["Handoff", "Test inbound and outbound calls, voicemail, escalation and administrator ownership."],
] as const;
export const questions: [string, string][] = [
  ...narrative.faq,
  ["Can we set up a shared dispatch number?", "Evaluate providers and plans for the selected shared number, queue, routing and access requirements."],
  ["Can you configure after-hours routing?", "Where supported, agree working hours, fallback destinations and voicemail or callback ownership before configuration."],
  ["Are platform subscriptions included?", "Licenses, telephony charges and provider contracts are separate unless explicitly included in the agreed scope."],
  ["What about recording and emergency calling?", "Review recording consent, retention, emergency-calling availability and applicable local requirements with the provider and business before activation."],
];
