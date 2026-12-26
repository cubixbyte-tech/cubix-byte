import type { ServiceNarrative, ServiceExperience } from "../types";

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

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Build the world.", emphasis: "Make it worth playing.",
    image: { src: "/services/game-development/hero.webp", alt: "Original concept of an explorer in an atmospheric game environment with jade collectibles and stone pathways." },
    primary: "Start a Project", secondary: "Explore game development",
    sections: [["Try a game loop", "capabilities"], ["Production scope", "production"], ["Development stages", "milestones"], ["FAQs", "faq"]],
  },
  description: "Turn a game concept into something players can experience. Shape the core mechanics, interaction, art direction and technical foundations, then improve the build through playtesting and performance review.",
  metadata: { title: "Game Development and Prototyping Services", description: "Explore game design, gameplay prototyping, 2D and 3D art direction, UI, engine development, playtesting and build optimization." },
  cta: "What should the player want to do next?",
  action: "Start a Project",
  closing: { description: "Bring a game concept, an existing prototype or a specific mechanic you want to explore." },
} satisfies ServiceExperience;

export const production = [
  ["Gameplay and systems", "Core loops, rules, progression, controls, level design and feedback."],
  ["World and player experience", "Art direction, 2D or 3D assets, animation, HUD and interaction cues within the agreed scope."],
  ["Engine and integration", "Gameplay implementation, input, scene management, saves and required integrations selected for the target platform."],
  ["Playtesting and quality", "Observe player behavior, reproduce defects, profile target devices and review build readiness."],
] as const;

export const milestones = [
  ["Prototype", "Prove the main mechanic", "A playable experiment and observations about the core loop."],
  ["Vertical slice", "Establish the intended experience", "A representative portion combining art, gameplay, UI and technical direction."],
  ["Production", "Build against the agreed scope", "Playable increments, asset pipeline, testing and prioritized issues."],
  ["Release preparation", "Review target-platform readiness", "Performance findings, build instructions and agreed handoff materials."],
] as const;

export const questions: [string, string][] = [
  ...narrative.faq,
  ["Can we start with a small prototype?", "Yes. Identify the mechanic that makes the game interesting and exercise it before committing to a larger production scope."],
  ["Which engine should we use?", "Compare target platforms, visual requirements, existing assets, team familiarity and distribution constraints before recommending an engine."],
  ["Can you create both 2D and 3D games?", "Discuss the intended style, device, asset requirements and production budget. The agreed scope determines the suitable pipeline and deliverables."],
  ["Do you publish the game for us?", "Release preparation can include builds and platform-readiness review. Publishing accounts, platform approvals, licensing and ongoing operation must be agreed separately."],
];
