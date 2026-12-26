import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Build document search, drafting and summarization tools around approved sources, verifiable citations and human review.",
  outcome: "Make every answer easier to check",
  problem: "A fluent answer can still be wrong",
  context:
    "An assistant quotes an outdated policy with confidence. Staff need to see which edition supports the answer and when to escalate.",
  capabilities: [
    [
      "Source selection",
      "Retrieve documents the reader is allowed to access.",
    ],
    ["Grounded drafts", "Link material statements to source passages."],
    ["Response evaluation", "Test ambiguous questions and missing evidence."],
  ],
  process: [
    "Collect representative questions",
    "Compare answers with expert references",
    "Review unsupported claims before rollout",
  ],
  uses: [
    "A help desk drafts replies from product manuals.",
    "A policy team compares revisions across documents.",
  ],
  technology: [
    "Retrieval boundaries",
    "Apply permissions before retrieval and retain document versions alongside the generated text.",
  ],
  example:
    "A policy assistant finds two conflicting clauses. It presents the passages side by side and sends the question for review.",
  faq: [
    [
      "Do we need to train a model on our documents?",
      "Start by testing retrieval from approved documents. Fine-tuning serves a different purpose and may be unnecessary.",
    ],
    [
      "What if there is no reliable source?",
      "Define a refusal or escalation path and test it with questions the collection cannot answer.",
    ],
  ],
  solution: "ai-business-automation",
  industry: "professional-services",
  related: "ai-agents-automation",
  cta: "Bring a question your team answers often.",
  diagram: ["workflow", "Sources", "Draft", "Citations"],
} satisfies ServiceNarrative;
