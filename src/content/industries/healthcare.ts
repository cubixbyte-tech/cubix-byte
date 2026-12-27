export const healthcare = {
  title: "Healthcare Software & Digital Care Operations",
  description: "Design connected healthcare workflows for appointments, patient communication, authorized information exchange and operational reporting. Explore a practical coordination scenario.",
  audiences: [
    { title: "Clinics and outpatient teams", description: "Scheduling, intake, visit coordination and patient communication." },
    { title: "Care service operators", description: "Referral queues, follow-up ownership and operational reporting." },
    { title: "Digital health product teams", description: "Patient-facing journeys, integration boundaries and secure release practices." },
  ],
  handoffs: [
    { title: "Request received", detail: "An appointment request arrives. Capture the minimum information needed and offer a clear next step.", actor: "Patient", next: "Request queued" },
    { title: "Capacity checked", detail: "A coordinator checks availability and flags requests that require human review. Do not infer clinical urgency from this demonstration.", actor: "Coordinator", next: "Time proposed" },
    { title: "Appointment confirmed", detail: "A confirmed time is communicated through an approved channel. Changes use the same appointment reference.", actor: "Scheduling team", next: "Confirmation sent" },
    { title: "Follow-up assigned", detail: "The responsible team sees a follow-up task, its status and a record of changes. Clinical decisions remain with qualified professionals.", actor: "Care team", next: "Owner recorded" },
  ],
  boundaries: [
    { title: "Access follows responsibility", description: "Define which roles may see and change each category of information. Confirm the organization's access rules before implementation." },
    { title: "Exchange has a contract", description: "Check the source system, available interfaces, FHIR version and integration permissions before promising interoperability." },
    { title: "Automation assists people", description: "Route administrative work and surface missing information. Keep high-impact and clinical decisions under qualified human oversight." },
  ],
  related: [
    { title: "Custom Software Development", href: "/services/custom-software-development", description: "Adapt workflows to approved operating requirements." },
    { title: "Data Engineering & Analytics", href: "/services/data-engineering-analytics", description: "Define useful operational reporting without uncontrolled data duplication." },
    { title: "Cybersecurity", href: "/services/cybersecurity", description: "Review access boundaries, threat exposure and verification." },
    { title: "Appointment & Reservation Systems", href: "/solutions/appointment-reservation-systems", description: "Explore a potential scheduling and reservation system." },
  ],
  faq: [
    { q: "Can we extend the system we already use?", a: "Start with existing interfaces, permissions, data ownership and the gaps the current system leaves. An extension or integration may be a better first step than replacing it." },
    { q: "Can different health systems exchange information?", a: "HL7 FHIR is one standard for electronic healthcare data exchange. We would assess supported versions, profiles, authorization and actual integration access before choosing a design." },
    { q: "Can we use AI to support administrative work?", a: "Potential starting points include document routing, controlled summarization and repeated administrative tasks, with appropriate data handling, evaluation and human review. We would not present automated output as clinical advice." },
    { q: "Do you guarantee regulatory compliance?", a: "No. Requirements depend on the organization, data, jurisdictions and use case. Applicable legal and security obligations need to be established with qualified compliance and security stakeholders, then translated into testable requirements." },
    { q: "What should we bring to a first conversation?", a: "A description of the workflow, roles, system interfaces and constraints is enough to start. Please do not share real patient records or other sensitive data through public enquiry channels." },
  ],
  cta: {
    eyebrow: "Start with one care workflow",
    title: "Make the next handoff easier to manage.",
    description: "Tell us where the coordination breaks down, using fictional or anonymized examples rather than patient information.",
    primaryAction: { label: "Start a Project", href: "/start-a-project" },
    secondaryAction: { label: "Request a Private Consultation", href: "/contact" },
  },
};
