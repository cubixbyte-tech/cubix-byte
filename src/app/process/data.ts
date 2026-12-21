import {
  Check,
  Compass,
  FlaskConical,
  Rocket,
  Workflow,
} from "lucide-react";

export const phases = [
  {
    number: "01",
    icon: Compass,
    title: "Discovery",
    time: "Listen before we build",
    text: "We learn how your business works today, where the friction is and what a better outcome would mean. We talk with the people closest to the problem and agree on how to measure progress.",
    outputs: [
      "Shared problem statement",
      "User and workflow context",
      "Goals, constraints and open questions",
    ],
  },
  {
    number: "02",
    icon: FlaskConical,
    title: "Blueprint Sprint",
    time: "Two focused weeks",
    text: "We turn the best opportunity into a focused product direction. Together, we shape a first-release scope, map key journeys, explore the experience and set a realistic delivery estimate.",
    outputs: [
      "Prioritised first-release plan",
      "User flows and prototype",
      "Technical direction and estimate",
    ],
  },
  {
    number: "03",
    icon: Workflow,
    title: "Weekly agile sprints",
    time: "Build in visible steps",
    text: "We work in short cycles, keep the task board current and share a working demo every Friday. You can give feedback while there’s still time to use it.",
    outputs: [
      "Weekly delivery goals",
      "Working software demos",
      "Clear decisions and progress notes",
    ],
  },
  {
    number: "04",
    icon: Check,
    title: "QA, security & launch",
    time: "Ready for real use",
    text: "We test important journeys, review access and data handling, prepare your environment and support a thoughtful release—not just a handoff.",
    outputs: [
      "Cross-device and workflow checks",
      "Security and permission review",
      "Release, documentation and team handover",
    ],
  },
  {
    number: "05",
    icon: Rocket,
    title: "Growth support",
    time: "Improve with evidence",
    text: "Once people are using the product, we help you learn what is working, fix friction and decide which improvement is worth doing next.",
    outputs: [
      "Post-launch support options",
      "Usage and feedback review",
      "A practical next-step roadmap",
    ],
  },
];
