import type { ServiceNarrative } from "../types";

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
