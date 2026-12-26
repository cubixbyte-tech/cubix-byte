import type { ServiceNarrative, ServiceExperience } from "../types";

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

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Keep the tools", emphasis: "your business depends on working.",
    image: { src: "/services/it-technical-support/hero.webp", alt: "Illustrative technical support engineer inspecting a laptop and network equipment." },
    primary: "Start a Project", secondary: "Explore incident triage",
    sections: [["Incident triage", "capabilities"], ["Support boundaries", "scope"], ["Resolution and reporting", "resolution"], ["FAQs", "faq"]],
  },
  description: "Keep everyday account, application and configuration problems from consuming the working day. Define authorized technical support, impact-based triage, safe access and evidence-rich escalation to the right system owner.",
  metadata: { title: "IT and Technical Support Services", description: "Plan business IT support, account and application troubleshooting, incident triage, escalation, access controls and technical support reporting." },
  cta: "Which technical issues are interrupting the working day?",
  action: "Start a Project",
  closing: { description: "Bring your system inventory, common issues, current access practices and coverage requirements." },
} satisfies ServiceExperience;
export const incidents = [
  { name: "One user cannot sign in", impact: "One person", urgency: "Work blocked", priority: "Assess promptly", owner: "Authorized account administrator", evidence: "Account identifier, error, affected application and verified recovery path." },
  { name: "Dispatch system unavailable", impact: "Whole dispatch team", urgency: "Operations stopped", priority: "Escalate urgently", owner: "Application owner or approved vendor", evidence: "Affected service, start time, observed error, scope and approved status checks." },
  { name: "Non-critical configuration request", impact: "One workflow", urgency: "Workaround available", priority: "Schedule review", owner: "Authorized support owner", evidence: "Requested change, business reason, approval and expected behavior." },
] as const;
export const scope = [
  ["Account and identity", "Approved access recovery, provisioning and permission review."],
  ["Business applications", "Reproduction, agreed configuration checks and user guidance."],
  ["Workstation and calling tools", "In-scope device, connectivity and application troubleshooting."],
  ["Vendor or engineering escalation", "Reproducible evidence and a responsible system owner for issues beyond support scope."],
] as const;
export const resolution = [
  ["Record", "Symptoms, affected systems, impact and approved contact details."],
  ["Triage", "Assess impact and urgency against the agreed priority policy."],
  ["Act safely", "Perform authorized steps with minimum necessary access; no password sharing."],
  ["Verify and learn", "Confirm recovery, document actions and flag recurring issues for investigation."],
] as const;
export const questions: [string, string][] = [
  ...narrative.faq,
  ["Can you help with Google Workspace and VoIP tools?", "Review the actual provider, configuration, account privileges and supported tasks before agreeing technical support."],
  ["What happens if an issue requires software engineering?", "Preserve the evidence and hand off to the authorized application or engineering owner, with follow-up responsibilities agreed."],
  ["How do you prioritize incidents?", "Use business impact, urgency and available workarounds against the agreed policy, rather than a universal priority label."],
  ["Do we need to share administrator passwords?", "No. Agree named, authorized access, appropriate privileges and recorded approval for privileged actions."],
];
