import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Design product journeys around the choices people need to make. Test navigation, forms and recovery paths before committing to a build.",
  outcome: "Make the next action clear",
  problem: "Users hesitate at the last step",
  context:
    "An application asks for a commitment before showing the total cost. People leave to look for information the interface should have provided.",
  capabilities: [
    ["Journey research", "Observe how people approach a task."],
    [
      "Interaction design",
      "Prototype decisions, errors and recovery states.",
    ],
    [
      "Design systems",
      "Document reusable patterns for consistent implementation.",
    ],
  ],
  process: [
    "Observe a complete task",
    "Test alternative paths",
    "Review the implemented flow with users",
  ],
  uses: [
    "A patient chooses a suitable appointment slot.",
    "An administrator assigns permissions to a new colleague.",
  ],
  technology: [
    "Interaction states",
    "Specify focus order, keyboard actions, loading states and errors alongside the happy path.",
  ],
  example:
    "A scheduling prototype shows the selected time zone before confirmation and offers a direct route back to edit the slot.",
  faq: [
    [
      "Can we improve one flow without redesigning the product?",
      "Yes. Start with the affected task and identify which shared patterns constrain a local change.",
    ],
    [
      "When should developers join the design review?",
      "Bring them in before the prototype is settled so data availability and edge cases influence the interaction.",
    ],
  ],
  solution: "appointment-reservation-systems",
  industry: "healthcare",
  related: "web-development",
  cta: "Show us where users hesitate.",
  diagram: ["interface", "Explore", "Choose", "Confirm"],
} satisfies ServiceNarrative;
