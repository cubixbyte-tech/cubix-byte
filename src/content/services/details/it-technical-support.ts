import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Plan technical support for the business tools people depend on: account access, application issues, configuration and clear escalation when a problem requires engineering.",
  problem: "A small access issue stops a whole shift.",
  outcome: "Give technical issues a clear owner and next step.",
  context:
    "A dispatcher cannot sign in to a business application. A reliable support process separates account and configuration issues from faults that need the application owner or vendor.",
  capabilities: [
    ["Issue triage", "Record symptoms, business impact and the affected systems so the right person can investigate."],
    ["Account and application support", "Define authorised troubleshooting and configuration tasks for agreed business tools."],
    ["Escalation and knowledge", "Document repeat issues, ownership and the evidence that a vendor or engineering team needs."],
  ],
  process: ["Inventory systems and support boundaries", "Agree priority and access procedures", "Prepare escalation and reporting workflows"],
  uses: ["A dispatcher reports a sign-in or calling issue without losing the details of the affected shift.", "An internal team separates software faults from configuration and permission issues."],
  technology: ["Least-privilege support access", "Agree how administrators authorise changes and how support actions are recorded. Never share passwords in support requests."],
  example: "A ticket records the application, observed error and impact; after approved troubleshooting, the responsible owner receives the evidence if the issue remains.",
  faq: [
    ["Which systems can be supported?", "Identify the applications, devices and accounts in scope, plus third-party vendor responsibilities, before agreeing support."],
    ["Do you provide continuous or on-site coverage?", "Required hours, response targets, locations and access arrangements must be confirmed for each engagement."],
  ],
  solution: "customer-employee-portals",
  industry: "professional-services",
  related: "google-workspace",
  cta: "Map the tools your team needs to keep working.",
  diagram: ["workflow", "Issue reported", "Triage", "Resolve or escalate"],
} satisfies ServiceNarrative;
