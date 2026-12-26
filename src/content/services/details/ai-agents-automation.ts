import type { ServiceNarrative, ServiceExperience, Section } from "../types";

export const narrative = {
  description:
    "Coordinate repeatable work across tools with bounded AI actions, explicit approvals and recovery when a step fails.",
  outcome: "Keep people in control of automated actions",
  problem: "A request gets stuck between tools",
  context:
    "A coordinator reads an email, checks an account and copies the result into a queue. One missing field can send the whole request back to the beginning.",
  capabilities: [
    ["Intake routing", "Classify incoming work and request missing details."],
    ["Action controls", "Limit what each automated step can change."],
    [
      "Recovery queues",
      "Resume interrupted runs without repeating completed actions.",
    ],
  ],
  process: [
    "Map the manual handoffs",
    "Simulate ambiguous and denied actions",
    "Introduce approved actions one at a time",
  ],
  uses: [
    "An operations team routes supplier requests.",
    "A support desk prepares a refund for approval.",
  ],
  technology: [
    "Tool permissions",
    "Keep read access separate from authority to write. Require explicit confirmation for consequential actions.",
  ],
  example:
    "An agent prepares a refund but cannot issue it. An authorized reviewer checks the amount and submits the transaction.",
  faq: [
    [
      "When is ordinary automation enough?",
      "Use a deterministic workflow for stable inputs and clear rules. Reserve interpretation for steps that actually need it.",
    ],
    [
      "Can a person take over midway?",
      "Store the current step, evidence and pending action so a reviewer can resume the request without starting again.",
    ],
  ],
  solution: "ai-business-automation",
  industry: "professional-services",
  related: "generative-ai",
  cta: "Pick a handoff to automate.",
  diagram: ["workflow", "Request", "Checks", "Approval"],
} satisfies ServiceNarrative;

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Automate the handoff.",
    emphasis: "Keep the final say.",
    image: { src: "/services/ai-agents-automation/hero.webp", alt: "A document moves through an approval checkpoint toward fulfillment." },
    primary: "Map a workflow", secondary: "Compare approaches",
    sections: [["Approaches", "capabilities"], ["Approval demo", "approval"], ["Rollout", "rollout"], ["FAQs", "faq"]],
  },
  description: "Connect the inbox, ticket queue and systems your team already uses. Give AI agents a defined task, specific permissions and a clear point to hand work back to a person.",
  metadata: { title: "AI Agents & Workflow Automation Services", description: "Explore AI agent development and workflow automation with tool integrations, approval steps, exception handling and operational handover." },
  cta: "Which handoff is slowing the team down?",
  action: "Map a workflow",
  closing: { description: "Walk us through the last request that needed three tools and a follow-up email." },
} satisfies ServiceExperience;

export const approaches = {
  title: "How much judgment does each step need?",
  items: [
    ["Fixed rule", "A completed form contains a region code. Route it to the matching queue using a lookup table."],
    ["AI-assisted step", "A customer describes two issues in a single email. Suggest categories and ask a reviewer to resolve ambiguity."],
    ["Bounded agent", "A coordinator needs information from several tools. Let an agent choose among approved lookups, then stop at the decision that needs authority."],
  ],
} satisfies Section;

export const paths = {
  review: ["Ready for review", "Order 184 is still awaiting dispatch. A coordinator must approve the proposed change of delivery date."],
  approved: ["Schedule updated", "One change recorded in the simulation. The dispatch team can see the revised date and the reviewer’s decision."],
  declined: ["Request declined", "The original date stays in place. Support receives the decision and can explain it to the customer."],
  missing: ["Order reference missing", "The workflow pauses before lookup. Support asks for the reference and keeps the original message attached."],
  timeout: ["Confirmation missing", "The dispatch tool did not confirm the update. Check the original request ID before attempting another write."],
  reconciled: ["Existing update found", "The dispatch record already contains the change. The workflow closes without submitting it twice."],
} as const;

export const uses = {
  title: "Where a small automation can remove repeated work",
  items: [
    ["Customer service", "Find an order, prepare a response and flag exceptions for the person responsible for refunds."],
    ["Operations", "Compare incoming delivery changes with dispatch status and route unresolved requests to the coordinator."],
    ["Document intake", "Extract a supplier reference, check required fields and send incomplete submissions back for correction."],
  ],
} satisfies Section;
export const rollout = {
  title: "Give operations a way to take over.",
  items: [
    ["Map the handoffs", "Record the trigger, tool owners, inputs, exception paths and the decision that requires approval."],
    ["Connect a test environment", "Separate read and write credentials. Limit each tool to its assigned actions and validate the request at execution."],
    ["Replay real exceptions", "Use redacted examples to test missing fields, duplicate events, timeouts and rejected proposals. Start with suggestions only."],
    ["Release one action", "Track interventions, completion time and cost per successful run. Hand over logs, a pause control and a documented manual process."],
  ],
} satisfies Section;
export const questions: [string,string][] = [
  ...narrative.faq,
  ["Which systems can we connect?", "Start with the tools’ supported APIs, permissions, rate limits and test accounts. Where access is limited, keep a manual handoff until a reliable integration is available."],
  ["How can we avoid repeated actions?", "Give each request a stable identifier and check the destination before retrying an uncertain write. Send unresolved cases to a person."],
  ["What prevents an unintended change?", "Define permitted actions in the application, verify reviewer authority and require approval for consequential writes. Test denied actions before connecting production tools."],
  ["What determines the ongoing cost?", "Count workflow runs, tool calls, model usage and the time people spend reviewing exceptions. Compare the total with the manual process."],
];
