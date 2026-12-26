import type { ServiceNarrative, Pilot } from "../types";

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
  heroVisual: "review",
  description:
    "Pick one recurring decision. Test whether a model improves it, where a person should step in and how you’ll know when the answer drifts.",
  metadata: {
    title: "AI & Machine Learning for Decision Support",
    description:
      "Assess data readiness, compare predictions with existing rules and design human review, evaluation and deployment for a real workflow.",
  },
  modules: [
    {
      kind: "readiness",
      title: "Is this decision ready for AI?",
      items: [
        [
          "Data",
          "Can you reconstruct what was known at the time, including examples where the decision went wrong?",
        ],
        [
          "Workflow",
          "Can the operator act on the prediction before the deadline?",
        ],
        [
          "Evaluation",
          "Can you compare the cost of a missed case with the cost of a false alarm?",
        ],
        [
          "Deployment",
          "Can the team keep working if the model is unavailable?",
        ],
      ],
    },
    {
      kind: "capabilities",
      title: "Match the model to the question",
      items: [
        ["Prediction", "Which items may run out before the next delivery?"],
        ["Classification", "Which incoming requests need a specialist?"],
        ["Generation", "What reply can we draft from the approved policy?"],
        [
          "Agents",
          "Which permitted lookup should run next, and when must a person approve a write?",
        ],
        [
          "Analytics",
          "Where do overrides cluster by channel, shift or request type?",
        ],
      ],
    },
    {
      kind: "workflow",
      title: "A recommendation the operator can challenge",
      items: [
        ["Signal", "Stock is low, but a shipment may already be inbound."],
        ["Proposal", "Suggest a reorder and show the evidence date."],
        [
          "Human review",
          "The planner checks the shipment, edits the quantity or declines.",
        ],
        [
          "Action",
          "Only the approved amount reaches purchasing. Save the reason for any override.",
        ],
      ],
    },
    {
      kind: "evaluation",
      title: "What happens after the first test?",
      items: [
        ["Test", "Compare a held-out period with the current reorder rule."],
        [
          "Observe",
          "Track missed shortages, excess stock and overrides by location.",
        ],
        [
          "Improve",
          "Investigate gaps in the data before changing the model.",
        ],
        [
          "Govern",
          "A named owner approves the version or returns to the previous rule. Repeat the test after each change.",
        ],
      ],
    },
    {
      kind: "uses",
      title: "Decisions worth testing",
      items: [
        [
          "Support",
          "Route a message by intent and send ambiguous cases to a person.",
        ],
        [
          "Planning",
          "Flag demand changes for a planner before the supplier cutoff.",
        ],
        [
          "Document review",
          "Highlight inconsistent invoice fields alongside the original text.",
        ],
      ],
    },
    {
      kind: "security",
      title: "Set limits before granting access",
      items: [
        [
          "Data access",
          "Limit retrieval to records the operator can open. Remove unrelated personal details from evaluation samples.",
        ],
        [
          "Fairness",
          "Compare errors for relevant groups where lawful and appropriate. Investigate small samples and missing cases before drawing conclusions.",
        ],
        [
          "Accountability",
          "Log the model version and final decision with a retention limit. Give reviewers a way to dispute a result.",
        ],
      ],
    },
    {
      kind: "architecture",
      title: "Keep the product in control",
      items: [
        [
          "Product API",
          "Validates access and passes only the fields needed for this request.",
        ],
        [
          "Model endpoint",
          "Returns a versioned suggestion, supporting evidence and a reason to defer.",
        ],
        [
          "Review queue",
          "Returns accepted decisions through the product’s normal permission checks. A timeout falls back to manual review.",
        ],
      ],
    },
    {
      kind: "faq",
      items: [
        [
          "Which process should we automate first?",
          "Choose a frequent, reversible task with a clear owner and examples of good decisions. Start in observation mode and compare suggestions with what the team actually did.",
        ],
        [
          "What if the historical data is incomplete?",
          "Sample missing cases by source and period. If important outcomes were never recorded, collect them prospectively before training. A simple rule can serve as a baseline.",
        ],
        [
          "How can reviewers override a recommendation?",
          "Show the supporting inputs beside the proposed action. Let the reviewer reject or edit it before anything is written. Review overrides separately before using them as training examples.",
        ],
      ],
    },
  ],
  cta: "Which decision would you test first?",
  action: "Discuss an AI pilot",
} satisfies Pilot;
