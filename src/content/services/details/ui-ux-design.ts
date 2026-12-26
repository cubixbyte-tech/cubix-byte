import type { ServiceNarrative, ServiceExperience } from "../types";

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

export const experience = {
  structuredData: "Service",
  heroVisual: {
    heading: "Make every screen", emphasis: "a clear next step.",
    image: { src: "/services/ui-ux-design/hero.webp", alt: "Illustrative desktop and mobile booking interfaces showing a calendar, available times and appointment details." },
    primary: "Start a Project", secondary: "Explore product design",
    sections: [["Product design", "capabilities"], ["Try the prototype", "prototype"], ["Design handoff", "handoff"], ["FAQs", "faq"]],
  },
  description: "Turn complicated products into clear, usable experiences. From research and information architecture to interactive prototypes and design systems, design the decisions people need to make before engineering commits to them.",
  metadata: { title: "UI/UX Design and Product Design Services", description: "Explore user research, product audits, UX flows, interactive prototypes, accessible interfaces, design systems and developer handoff." },
  cta: "Where does your product ask too much of its users?",
  action: "Start a Project",
  closing: { description: "Bring an existing screen, a product idea or a journey you want to improve." },
} satisfies ServiceExperience;

export const designScopes = [
  ["Starting a product", "Explore the audience, map essential tasks and test a prototype before investing in production code."],
  ["Improving an existing experience", "Audit a real journey, identify friction and prioritize changes around user and business needs."],
  ["Scaling a product", "Consolidate components, patterns, responsive behavior and interaction states into a maintainable system."],
] as const;

export const handoff = [
  ["Research and map", "Interview or observe representative users where available; map tasks, constraints and assumptions.", "Journey map and prioritized problems"],
  ["Prototype and validate", "Compare flows, test realistic tasks and revise the interface from observed difficulty.", "Clickable prototype and test findings"],
  ["Design the system", "Define visual hierarchy, components, variants, breakpoints and accessible interaction states.", "Design library and screen specifications"],
  ["Review implementation", "Work with developers on feasible behavior, verify key states and document remaining issues.", "Handoff notes and implementation review"],
] as const;

export const questions: [string, string][] = [
  ...narrative.faq,
  ["Do you design for mobile and desktop?", "Yes. Agree the target devices, responsive behavior and accessibility needs, then test the important tasks across the selected screen sizes."],
  ["What is included in a design system?", "An agreed set of typography, colors, spacing, components, interaction states and usage guidance. The scope depends on your product and implementation needs."],
  ["Can we test a design before development?", "Yes. A prototype can exercise the major decisions and recovery paths before implementation. Findings help prioritize revisions; they do not guarantee business outcomes."],
  ["What files will our developers receive?", "Agree the editable design format, component and state specifications, prototype links, assets and implementation review scope at the start."],
];
