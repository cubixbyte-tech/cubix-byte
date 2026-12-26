import type { ServiceNarrative, ServiceExperience, Section } from "../types";

export const narrative = {
  description:
    "Protect sensitive business workflows with clearer access boundaries, accountable reviews and practical incident readiness.",
  outcome: "Keep access aligned with responsibility",
  problem: "Old permissions outlive new roles",
  context:
    "A colleague changes departments but keeps access to customer exports. No one can explain which manager still owns that approval.",
  capabilities: [
    [
      "Access reviews",
      "Connect each permission to a business responsibility.",
    ],
    ["Data handling", "Map sensitive records and retention decisions."],
    [
      "Incident readiness",
      "Agree who investigates and who can restrict access.",
    ],
  ],
  process: [
    "Identify critical business assets",
    "Review access with system owners",
    "Rehearse a response with sample records",
  ],
  uses: [
    "A finance team separates preparation from approval.",
    "A portal limits partner access to assigned accounts.",
  ],
  technology: [
    "Identity lifecycle",
    "Connect role changes and offboarding to access reviews. Keep evidence of decisions without collecting unnecessary personal data.",
  ],
  example:
    "A contractor’s assignment ends. The account owner reviews shared resources, transfers outstanding tasks and confirms access removal.",
  faq: [
    [
      "Where should a small team start?",
      "Prioritize the systems that hold customer records, control payments or manage administrative access.",
    ],
    [
      "Does a review establish compliance?",
      "A review can identify gaps and collect evidence. Formal certification depends on the applicable framework and authorized assessment.",
    ],
  ],
  solution: "customer-employee-portals",
  industry: "fintech",
  related: "cloud-devops",
  cta: "Identify the access decision that matters.",
  diagram: ["layers", "Identity", "Role", "Resource"],
} satisfies ServiceNarrative;


export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Protect the work.", emphasis: "Know who can reach it.",
    image: { src: "/services/cybersecurity/hero.webp", alt: "Layered glass shield around a data cube connected to identities and devices." },
    primary: "Start a Project", secondary: "Explore safeguards",
    sections: [["Safeguards", "capabilities"], ["Access review", "access-review"], ["Incident readiness", "incident"], ["FAQs", "faq"]],
  },
  description: "See which identities, applications and partners can reach your most important records. Prioritize practical safeguards, test their behavior and prepare your team to respond when something changes.",
  metadata: { title: "Cybersecurity Services | Risk, Access and Incident Readiness", description: "Review identity, application and cloud security, prioritize exposure, plan remediation and rehearse incident response." },
  cta: "Bring one critical access path into focus.",
  action: "Start a Project",
  closing: { description: "Start with the systems you depend on and the permissions or incidents that concern you. Do not send secrets or confidential records." },
} satisfies ServiceExperience;

export const safeguards = {
  title: "Protection starts with a defined business boundary.",
  items: [
    ["Identity & access", "Review role assignments, privileged accounts, authentication and joiner, mover and leaver processes against actual business responsibilities."],
    ["Application & API security", "Review authorized access boundaries, validation, dependencies and sensitive data handling within an agreed testing scope."],
    ["Cloud configuration", "Inspect identity policies, network exposure, storage permissions, logging and backup access with environment owners."],
    ["Security monitoring", "Agree which signals warrant review, who owns investigation and how evidence is retained without exposing unnecessary personal data."],
    ["Remediation & verification", "Prioritize by business impact and reachable exposure. Record the owner, planned fix, retest and exceptions."],
  ],
} satisfies Section;

export const accessCases = [
  { label: "Accounts employee", role: "Finance analyst", sponsor: "Finance manager", expiry: "Current assignment", access: "View assigned invoices", status: "Review and retain", reason: "The access matches a documented responsibility. Confirm the sponsor and review schedule." },
  { label: "Former supplier", role: "Vendor support", sponsor: "Contract ended", expiry: "Expired", access: "Customer export", status: "Escalate for removal", reason: "The access no longer has a valid business purpose. Follow authorized containment and preserve relevant evidence." },
  { label: "Service integration", role: "Automated process", sponsor: "Not recorded", expiry: "Not recorded", access: "Read order status", status: "Confirm ownership", reason: "Identify the service owner and required scope. Do not revoke a live integration blindly; plan a controlled change." },
] as const;

export const response = {
  title: "Practice decisions before they are urgent.",
  items: [
    ["Confirm", "Validate the signal and affected business action. Preserve relevant records under agreed access and retention rules."],
    ["Contain", "Use the approved authority and playbook to limit exposure while considering business continuity."],
    ["Recover", "Correct the control, verify it with an authorized test and reopen access only with the responsible owner’s approval."],
    ["Learn", "Record what happened, the decisions taken and changes to prevention, detection and response."],
  ],
} satisfies Section;

export const evidence = {
  title: "Make every safeguard reviewable.",
  items: [
    ["Scope and inventory", "A record of reviewed assets, identities and agreed exclusions."],
    ["Prioritized findings", "Business impact, existing safeguards, suggested remediation and named ownership."],
    ["Control verification", "Documented retest results, unresolved exceptions and response rehearsal notes."],
  ],
} satisfies Section;

export const questions: [string, string][] = [
  ...narrative.faq,
  ["Will testing affect live systems?", "Agree scope, permitted techniques, environments, timing and stop conditions before authorized testing. Use isolated test environments where practical."],
  ["Can you support security improvements without replacing our tools?", "Start with existing identity, application and cloud controls. Recommend changes only where capability or evidence is insufficient."],
  ["Can you guarantee that a system is secure?", "No review eliminates all risk. Define the scope, test controls within it and document remaining uncertainty and follow-up."],
  ["What happens after we find an issue?", "Agree its impact, remediation owner and verification steps. For suspected incidents, use the designated response and notification decision process."],
];
