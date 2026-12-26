import type { ServiceNarrative, ServiceExperience, Section } from "../types";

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

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Give every AI answer",
    emphasis: "a source to check.",
    image: { src: "/services/generative-ai/hero.webp", alt: "Source documents linked to a generated response with a citation." },
    primary: "Plan an assistant", secondary: "Explore use cases",
    sections: [["Applications", "capabilities"], ["Source check", "evidence"], ["Evaluation", "evaluation"], ["FAQs", "faq"]],
  },
  description: "Turn approved manuals, policies and records into answers your team can inspect. Build a search assistant, a drafting tool or a document review workflow around the questions people actually ask.",
  metadata: { title: "Generative AI Solutions & Document Assistants", description: "Develop generative AI assistants with permission-aware retrieval, cited answers, document processing, evaluation and a path for human review." },
  cta: "Which question keeps coming back?",
  action: "Plan an assistant",
  closing: { description: "A sample question and an approved, redacted source are enough to begin a feasibility discussion." },
} satisfies ServiceExperience;

export const applications = {
  title: "What could your team do with the right passage?",
  items: [
    ["Knowledge search", "Find the current installation procedure across a library of product manuals. Show the chapter and edition."],
    ["Support drafting", "Prepare a reply using only terms that apply to the customer’s product. Leave sending to the support agent."],
    ["Document review", "Compare two specification revisions and highlight changed requirements beside the original wording."],
    ["Structured extraction", "Pull dates and references from incoming forms, then flag uncertain fields for review."],
  ],
} satisfies Section;

export const sources = [
  { name: "Returns guide", excerpt: "Unused items can be returned within 30 days of delivery.", question: "How long do I have to return an unused item?", answer: "You have 30 days from delivery.", reference: "Returns guide · §2" },
  { name: "Pickup policy", excerpt: "Pickup orders remain at the selected store for five calendar days after the ready notice.", question: "How long will the store hold my order?", answer: "The store holds it for five calendar days after the ready notice.", reference: "Pickup policy · §4" },
  { name: "Missing evidence", excerpt: "The available guides cover returns and store pickup. Neither mentions repairs.", question: "Is an accidental repair covered?", answer: "I can’t verify repair coverage from these guides. Ask the service team for the applicable warranty.", reference: "Review required" },
];

export const retrieval = {
  title: "From a document library to a reviewable draft",
  items: [
    ["Select sources", "Name a content owner, track editions and exclude retired documents. Apply the reader’s permissions before retrieving passages."],
    ["Find evidence", "Retrieve relevant passages with document identifiers and revision dates. Surface conflicting versions for review."],
    ["Compose and verify", "Ask the model for a response linked to specific passages. Let the reviewer inspect the original and flag unsupported claims."],
  ],
} satisfies Section;
export const quality = {
  title: "What earns a place in production?",
  items: [
    ["Answer quality", "Use expert examples to score factual support, citation accuracy and whether the answer actually resolves the question."],
    ["Abstention", "Include missing, contradictory and restricted documents in the test set. Check whether the assistant asks for help."],
    ["Privacy", "Review provider retention, document access, redaction and log permissions before processing sensitive content."],
    ["Cost and response time", "Measure retrieval time, model usage and review effort on representative requests. Compare providers on the same workload."],
  ],
} satisfies Section;
export const questions: [string,string][] = [
  ...narrative.faq,
  ["What does retrieval-augmented generation mean?", "The application looks up relevant material at the time of the question and supplies it as context for a draft. A reviewer can check the answer against that material."],
  ["Should we buy an assistant or build one?", "Test an existing product against your sources, access rules and review steps. A custom build may fit better when the workflow crosses several internal systems."],
  ["Can citations prevent hallucinations?", "A citation can still point to an irrelevant passage. Test whether the source supports each material claim and keep human review for consequential answers."],
  ["What does a first release include?", "A focused assistant, an approved source collection, a retrieval pipeline, prompts, a representative evaluation set and an agreed process for updates and escalation."],
];
