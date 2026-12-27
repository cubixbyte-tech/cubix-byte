import { industryCta, type IndustryProfile } from "./types";
export const fintech = {
  slug: "fintech", label: "Finance & FinTech", title: "Finance & FinTech Software Development",
  description: "Explore tailored financial onboarding, transaction review, reconciliation, customer portals and secure integration design.",
  headline: "Every financial decision", accent: "needs a clear record.",
  intro: "Design digital financial experiences that connect customer requests, operational review and auditable decisions without obscuring who is responsible for them.",
  image: "/industries/fintech.webp", alt: "Financial operations colleagues reviewing a case in a modern office",
  contextTitle: "The transaction is not the whole story.",
  context: "A transaction has a customer, a status, a source record and sometimes an exception that needs a person. We start by identifying the system of record and how operational teams see changes across the journey.",
  audiences: [
    { title: "FinTech product teams", description: "Onboarding, customer self-service, partner integrations and clear lifecycle states." },
    { title: "Financial operations", description: "Review queues, reconciliation, exceptions and traceable approvals." },
    { title: "Payment-enabled businesses", description: "Payment provider integration, order-to-payment alignment and customer communication." },
  ],
  capabilities: [
    { title: "Identity and authorization", description: "Define identity verification boundaries, permissions and handoffs to approved providers." },
    { title: "Reconciliation and event history", description: "Preserve provider references, match entries, surface exceptions and avoid duplicate processing." },
    { title: "Security by scope", description: "Determine whether payment-card data or the cardholder-data environment is involved; assess relevant requirements with qualified stakeholders rather than claiming certification." },
  ],
  exhibit: { title: "A payment exception belongs to a decision trail.", description: "Illustrative administrative review of an unmatched payment; no real money moves in this example.", items: [
    { label: "Provider event", value: "Received", detail: "The provider confirms a payment. Preserve the event reference." },
    { label: "Internal ledger", value: "Unmatched", detail: "The reference cannot yet be matched to an internal order. No duplicate charge is attempted." },
    { label: "Operations review", value: "Awaiting review", detail: "An authorized reviewer examines the discrepancy and documents a decision." },
    { label: "Customer update", value: "Pending", detail: "Communicate only the confirmed status; retain the decision history." },
  ] },
  related: [{title:"Custom Software Development",href:"/services/custom-software-development"},{title:"Cybersecurity",href:"/services/cybersecurity"},{title:"Data Engineering & Analytics",href:"/services/data-engineering-analytics"},{title:"CRM & Business Management",href:"/solutions/crm-business-management"}],
  faq: [{q:"Can you integrate our existing payment provider?",a:"We would verify the provider's available APIs, webhooks, authorization, test environment and ownership model before defining the integration."},{q:"What about PCI DSS?",a:"PCI DSS addresses payment-card account data security. The actual scope and required assessment depend on your architecture and responsibilities; we would work from confirmed requirements, not assume certification."},{q:"Can AI approve financial decisions?",a:"We would distinguish low-risk support from consequential decisions. Appropriate oversight, evaluation, auditability and applicable rules must be agreed before automation."},{q:"How do we avoid duplicate transactions?",a:"Establish stable event and transaction identifiers, idempotent processing, a clear state model and reconciliation tests."}],
  cta: industryCta("Bring the financial workflow that needs clarity.", "Start with a fictional example, the providers involved and how your team currently handles exceptions. Do not send sensitive financial data."),
} satisfies IndustryProfile;
