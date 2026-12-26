import type { ServiceNarrative } from "../types";

export const narrative = {
  description:
    "Take an interactive idea from a playable core loop to tested controls, progression and performance on the intended devices.",
  outcome: "Make the first minute playable",
  problem: "The concept reads well but feels slow to play",
  context:
    "Players finish the tutorial without understanding what to try next. More content will not resolve unclear feedback in the first minute.",
  capabilities: [
    ["Playable prototypes", "Test the central action and reward."],
    ["Progression design", "Balance challenge, feedback and pacing."],
    ["Device testing", "Check controls and performance on target hardware."],
  ],
  process: [
    "Define the core player action",
    "Observe unprompted play sessions",
    "Tune pacing and profile device load",
  ],
  uses: [
    "A learning game gives immediate feedback on practice tasks.",
    "A puzzle game introduces one mechanic at a time.",
  ],
  technology: [
    "Runtime constraints",
    "Choose a rendering approach after testing scene complexity, input latency and memory on representative devices.",
  ],
  example:
    "A tutorial introduces a single movement mechanic. A playtest records where players pause before adding another instruction.",
  faq: [
    [
      "Should we build levels before testing the mechanic?",
      "Start with a small playable scene. Observe whether people understand the objective and want to repeat the action.",
    ],
    [
      "How do we pick a target platform?",
      "Consider where the audience plays, how long sessions last and whether the controls need touch, keyboard or a controller.",
    ],
  ],
  solution: "learning-management-systems",
  industry: "media-entertainment",
  related: "ui-ux-design",
  cta: "Describe the first minute of play.",
  diagram: ["interface", "Input", "Action", "Reward"],
} satisfies ServiceNarrative;
