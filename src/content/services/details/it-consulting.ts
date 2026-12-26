import type { ServiceNarrative, ServiceExperience, Section } from "../types";

export const narrative = {
  description:
    "Compare technology choices before committing budget. Connect business constraints to architecture options and a practical decision record.",
  outcome: "Compare options against the same constraints",
  problem: "The team has options but no decision criteria",
  context:
    "One group wants a new platform. Another wants to extend the current system. The proposals assume different migration costs and support responsibilities.",
  capabilities: [
    [
      "Current-state review",
      "Document constraints and operational ownership.",
    ],
    ["Option comparison", "Evaluate cost drivers and reversibility."],
    ["Technical roadmap", "Sequence decisions around dependencies and risk."],
  ],
  process: [
    "Interview decision owners",
    "Test the most uncertain assumption",
    "Record trade-offs and next steps",
  ],
  uses: [
    "A growing company compares buying and building a portal.",
    "A product team evaluates a legacy integration.",
  ],
  technology: [
    "Decision records",
    "Document why an option fits today, what it costs to reverse and which future change should trigger a review.",
  ],
  example:
    "A team tests a vendor API against a difficult approval exception before committing to a procurement decision.",
  faq: [
    [
      "Can we bring an existing proposal?",
      "Yes. Include the assumptions behind it, constraints on delivery and the decisions still open for review.",
    ],
    [
      "What should a roadmap contain?",
      "Each step should identify the decision, dependency, owner and evidence needed to continue.",
    ],
  ],
  solution: "enterprise-management-systems",
  industry: "professional-services",
  related: "software-modernization",
  cta: "Bring a technical decision you need to make.",
  diagram: ["workflow", "Options", "Evidence", "Decision"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Make the next technology", emphasis: "decision a clearer one.",
    image: { src: "/services/it-consulting/hero.webp", alt: "Architectural planning table with three branching decision paths and a compass." },
    primary: "Start a Project", secondary: "Explore the assessment",
    sections: [["Decisions", "capabilities"], ["Options comparison", "options"], ["Roadmap", "roadmap"], ["FAQs", "faq"]],
  },
  description: "When competing technology proposals make it hard to move, put the business problem first. Compare realistic options, test the assumptions that could change the answer and agree a route your team can sustain.",
  metadata: { title: "IT Consulting and Technology Strategy Services", description: "Assess technology choices, compare build versus buy, review architecture, plan modernization and produce a decision-led technical roadmap." },
  cta: "Start with the decision that keeps getting postponed.",
  action: "Start a Project",
  closing: { description: "Bring the alternatives you are considering, the trade-offs you already know and the constraints you cannot change." },
} satisfies ServiceExperience;

export const decisions = {
  title: "Where an independent technical view can help.",
  items: [
    ["Architecture assessment", "Trace current systems and integrations. Identify constraints, technical debt and operational ownership before recommending change."],
    ["Build, buy or extend", "Compare capabilities, implementation effort, recurring cost, data portability and vendor dependencies using shared decision criteria."],
    ["Modernization roadmap", "Separate urgent fixes from longer-term replacement. Identify the interfaces and data that must stay compatible during transition."],
    ["Technology due diligence", "Review assumptions in a proposed architecture, vendor proposal or acquisition scope. Record evidence, unknowns and decision risks."],
    ["AI and cloud readiness", "Evaluate business value, required data, staff capability and governance before choosing platforms or committing delivery budgets."],
  ],
} satisfies Section;

export const optionCases = [
  { label: "Speed to trial", focus: "A company wants to test a new customer portal with its existing workflows.", options: [["Extend", "Potentially short path if the existing portal supports the required permissions."], ["Buy", "Trial a suitable platform; validate integrations and data export before committing."], ["Build", "Prototype the differentiating workflow; allow time for support and maintenance design."]], evidence: "Run the same critical customer journey through each candidate before selecting one." },
  { label: "Control over workflow", focus: "Approval rules differ across teams and may change frequently.", options: [["Extend", "Check how far current configuration can support exceptions without fragile workarounds."], ["Buy", "Validate the rules engine and vendor constraints using difficult approval examples."], ["Build", "Consider custom workflow logic if it is central to the business and the operating cost is acceptable."]], evidence: "Test two real approval exceptions and examine who can change rules after launch." },
  { label: "Exit and ownership", focus: "The business needs to retain data access and move providers if necessary.", options: [["Extend", "Review existing integration contracts, export formats and ownership."], ["Buy", "Review portability, licensing terms and the cost of migrating historical data."], ["Build", "Plan source ownership, deployment access, documentation and ongoing support."]], evidence: "Request an example export, a migration path and clear ownership before signing." },
] as const;

export const roadmap = {
  title: "Turn the recommendation into an executable roadmap.",
  items: [
    ["Frame", "Agree the business outcome, affected people, deadlines, constraints and decision owner."],
    ["Investigate", "Map current systems and gather evidence for the assumptions with the greatest decision impact."],
    ["Compare", "Evaluate credible alternatives against the same criteria. Record trade-offs, uncertainty and exit costs."],
    ["Sequence", "Set a first milestone, dependencies, ownership, acceptance evidence and a decision checkpoint."],
  ],
} satisfies Section;

export const deliverables = {
  title: "Leave the conversation with material your team can use.",
  items: [
    ["Decision record", "Options, rationale, assumptions, risks and conditions that would trigger a review."],
    ["Technical map", "Major systems, interfaces, data ownership and gaps requiring further investigation."],
    ["Prioritized roadmap", "Bounded work packages, dependencies and next steps for internal or external delivery."],
  ],
} satisfies Section;

export const questions: [string, string][] = [
  ...narrative.faq,
  ["Do we have to hire CubixByte for implementation?", "No. The intended deliverables should support an informed implementation decision, including work by your own team or another provider."],
  ["Can you advise a nontechnical founder?", "Yes. We frame choices around users, cost drivers, operating responsibilities and risk, then translate important technical constraints into practical decisions."],
  ["Can you give a fixed budget immediately?", "A credible estimate depends on scope, existing systems, dependencies and uncertainties. Where evidence is missing, we identify what to validate before estimating."],
  ["Will the roadmap remain useful if our plans change?", "Record decision assumptions and review conditions so the team can revisit priorities instead of treating the roadmap as a permanent instruction."],
];
