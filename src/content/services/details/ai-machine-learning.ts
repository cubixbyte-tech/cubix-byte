import type { ServiceNarrative, ServiceExperience, Section } from "../types";

export const narrative = {
  description:
    "Evaluate whether a prediction can improve an operational decision. Compare model performance with current rules and track costly errors.",
  outcome: "Measure the cost of a missed prediction",
  problem: "A good average hides expensive mistakes",
  context:
    "A forecast looks accurate overall but misses the products that run out most often. The team needs to know where a prediction changes what it should do.",
  capabilities: [
    ["Baseline analysis", "Compare a model with the current decision rule."],
    [
      "Feature preparation",
      "Use only information available at prediction time.",
    ],
    ["Monitoring", "Track errors across meaningful groups and time periods."],
  ],
  process: [
    "Define the cost of a wrong answer",
    "Test against unseen periods",
    "Review drift with the decision owner",
  ],
  uses: [
    "A buyer prioritizes stock replenishment.",
    "A support lead estimates the next shift’s workload.",
  ],
  technology: [
    "Evaluation design",
    "Split historical data along the same time boundaries the live system will face. Check rare events separately.",
  ],
  example:
    "A demand forecast is compared with last week’s sales. Buyers review the products where the two would lead to different orders.",
  faq: [
    [
      "How much historical data is enough?",
      "It depends on seasonality, frequency and the event you want to predict. Inspect coverage before selecting a model.",
    ],
    [
      "When should a model be retrained?",
      "Investigate a sustained change in input patterns or decision quality first. A broken data feed needs repair, not retraining.",
    ],
  ],
  solution: "business-intelligence",
  industry: "retail-ecommerce",
  related: "data-engineering-analytics",
  cta: "Choose a decision worth predicting.",
  diagram: ["layers", "History", "Forecast", "Review"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Which decisions could",
    emphasis: "a model improve?",
    image: { src: "/services/ai-machine-learning/hero.webp", alt: "A forecasting model with two possible trajectories above observed data points." },
    primary: "Discuss an AI pilot", secondary: "Compare use cases",
    sections: [["Use cases", "capabilities"], ["Model trial", "trial"], ["Readiness", "readiness"], ["FAQs", "faq"]],
  },
  description: "Bring a decision your team makes every day. We’ll test a prediction against your current rule and show where it helps, where it fails and when to ask a person.",
  metadata: {
    title: "AI & Machine Learning Development Services",
    description: "Evaluate forecasting, classification and anomaly detection against current decisions. Plan a machine learning pilot, integration, review and monitoring.",
  },
  cta: "Which decision would you test first?",
  action: "Discuss an AI pilot",
  closing: { description: "Start with a recent decision, the information available at the time and what happened next." },
} satisfies ServiceExperience;

export const decisions = {
  title: "Start with the action someone can take.",
  items: [
    ["Forecast demand", "A shift lead estimates tomorrow’s ticket volume before assigning coverage."],
    ["Classify requests", "Route routine messages by intent and send ambiguous requests to a specialist."],
    ["Flag anomalies", "Surface unusual invoice quantities for review alongside the original purchase order."],
  ],
} satisfies Section;

export const samples = [
  { label: "Ordinary week", actual: 80, rule: 60, model: 76, note: "The forecast was closer. Check whether four extra tickets would change the staffing decision." },
  { label: "Product launch", actual: 100, rule: 85, model: 65, note: "The usual rule was closer. Ask the shift lead about launch activity missing from the model’s inputs." },
];

export const readiness = {
  title: "Can the pilot answer a real question?",
  items: [
    ["History", "Can you reconstruct what the team knew at decision time, including past mistakes?"],
    ["Baseline", "Can you run today’s rule on the same unseen period as the candidate model?"],
    ["Error cost", "What happens when the system misses an urgent case or raises a false alarm?"],
    ["Authority", "Who can challenge a prediction, record a reason and use the previous rule?"],
  ],
} satisfies Section;

export const production = {
  title: "What happens after the trial?",
  items: [
    ["Test", "Compare errors by location, shift and customer group where appropriate. Flag small samples and missing cases before drawing conclusions."],
    ["Observe", "Run predictions alongside existing decisions. Measure response time, cost, missed cases and overrides before writing to a live system."],
    ["Review", "Show input dates and uncertainty to the operator. Defer when the record is incomplete or the model is unavailable."],
    ["Improve", "Monitor outcomes and changes in input data. Assign an owner to investigate drift, approve new versions and restore the prior rule."],
  ],
} satisfies Section;

export const questions: [string,string][] = [
  ...narrative.faq,
  ["Should we use an existing model or train one?", "Compare available models with a simple rule on the same examples. Custom training makes sense when representative data is available and the added benefit justifies operating it."],
  ["How do we decide whether the result is good enough?", "Set acceptable error limits with the decision owner. Include the cost of manual review, rare outcomes and how often a prediction arrives too late to use."],
  ["What do we receive from a pilot?", "Agree on a feasibility report, dataset assumptions, a repeatable evaluation, an integration design and a recommendation to proceed, revise or stop."],
  ["How do you handle private records?", "Start with the smallest approved sample, remove unrelated identifiers and set access and retention rules before sharing data with a model provider."],
];
