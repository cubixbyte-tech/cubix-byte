import type { PageCtaProps } from "@/components/shared/page-cta";

export const startProjectHeroContent = {
  eyebrow: "LET'S BUILD SOMETHING",
  headingStart: "You've got the vision.",
  headingAccent: "Let's make it real.",
  description:
    "Big ideas, small improvements or something entirely new. Tell us what's on your mind, and we'll figure out the next steps together.",
} as const;

export const projectIntroductionContent = {
  eyebrow: "START A CONVERSATION",
  heading: "No lengthy brief required.",
  description:
    "Budget, timeline, technical specifications and detailed requirements can all wait for our conversation. Just share enough to start.",
  interestLabel: "What are you thinking about?",
  interestHint: "Optional — select any that apply.",
  interests: [
    "Build something new",
    "Improve what I have",
    "AI & automation",
    "Extend my team",
    "Something else",
  ],
  submitLabel: "Prepare My Project Introduction",
  supportingNotice:
    "This prepares an email addressed to our team for you to review and send. Nothing is submitted automatically.",
} as const;

export const projectNextStepsContent = {
  eyebrow: "HOW IT MOVES FORWARD",
  heading: "From here, we'll take it together.",
  steps: [
    {
      index: "01",
      title: "We listen.",
      description:
        "We read what you share and come back with thoughtful questions focused on your business, not a generic pitch.",
    },
    {
      index: "02",
      title: "We explore.",
      description:
        "Together we unpack what matters most—your goals, practical options, timeline and what success looks like.",
    },
    {
      index: "03",
      title: "We plan together.",
      description:
        "When there's a clear fit, we shape a realistic way forward so you can decide your next move with confidence.",
    },
  ],
} as const;

export const startProjectPageCta: PageCtaProps = {
  title: "Prefer to explore your options first?",
  description: "Start with a complimentary private consultation.",
  primaryAction: {
    label: "Request a Private Consultation",
    href: "/contact",
  },
};
