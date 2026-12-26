import type { ServiceNarrative } from "../types";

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
