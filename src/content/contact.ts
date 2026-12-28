import { siteConfig } from "@/config/site";
import type { PageCtaProps } from "@/components/shared/page-cta";

export const contactHeroContent = {
  eyebrow: "START WITH CLARITY",
  title: "Good decisions begin with better conversations.",
  description:
    "Explore your ideas, challenges and opportunities with a technology team that takes the time to understand your business.",
  positioning: "Complimentary. Private. Purposeful.",
  highlights: [
    "30-minute consultation",
    "Focused on your business",
    "No obligation to proceed",
    "No completed project specification required",
  ],
} as const;

export const consultationFormContent = {
  heading: "Let's make the introduction.",
  submitLabel: "Prepare My Consultation Request",
  supportingNotice:
    "This opens a prepared email for you to review and send. Your consultation time will be confirmed by our team.",
  commonTimezones: [
    "UTC",
    "America/New_York",
    "America/Chicago",
    "America/Denver",
    "America/Los_Angeles",
    "Europe/London",
    "Europe/Berlin",
    "Europe/Paris",
    "Asia/Dubai",
    "Asia/Karachi",
    "Asia/Kolkata",
    "Asia/Singapore",
    "Asia/Tokyo",
    "Australia/Sydney",
  ],
} as const;

export const consultationValueContent = {
  eyebrow: "A CONVERSATION WITH PURPOSE",
  heading: "Your time should lead somewhere.",
  items: [
    {
      index: "01",
      title: "Understand",
      description:
        "We begin with your business goals, challenges and the outcomes you want to achieve.",
    },
    {
      index: "02",
      title: "Explore",
      description:
        "We discuss relevant technology options, opportunities and practical approaches.",
    },
    {
      index: "03",
      title: "Clarify",
      description:
        "We help identify potential next steps so you can make a more informed decision.",
    },
  ],
} as const;

export const consultationProcessContent = {
  eyebrow: "WHAT HAPPENS NEXT",
  heading: "Simple from the very beginning.",
  steps: [
    {
      index: "01",
      title: "Share your context.",
      description:
        "Tell us what you are looking to achieve and prepare your consultation request.",
    },
    {
      index: "02",
      title: "Arrange a conversation.",
      description:
        "Our team reviews your enquiry and coordinates a suitable time with you. We aim to respond within one business day after receiving your email.",
    },
    {
      index: "03",
      title: "Explore your next steps.",
      description:
        "Discuss your ideas, challenges and practical ways forward during your complimentary consultation.",
    },
  ],
} as const;

export const directContactContent = {
  heading: "Prefer to contact us directly?",
  description:
    "Email, call or message our team on WhatsApp to start a conversation directly.",
  email: siteConfig.email,
  phone: siteConfig.phone,
  phoneHref: siteConfig.phoneHref,
  whatsapp: siteConfig.whatsapp,
  whatsappHref: siteConfig.whatsappHref,
} as const;

export const contactFaqContent = {
  eyebrow: "FAQ",
  heading: "A few things you might be wondering.",
  items: [
    {
      question: "Is the consultation complimentary?",
      answer:
        "Yes. Your initial 30-minute consultation is complimentary, with no obligation to proceed.",
    },
    {
      question: "Do I need a complete project brief?",
      answer:
        "No. You can approach us with an early-stage idea, a business challenge or an existing system you want to improve.",
    },
    {
      question: "What will we discuss?",
      answer:
        "We will explore your business goals, relevant challenges, potential technology approaches and possible next steps.",
    },
    {
      question: "Am I committing to a project?",
      answer:
        "No. The consultation is an opportunity to understand your needs and explore whether working together makes sense.",
    },
    {
      question: "How is the consultation arranged?",
      answer:
        "Prepare and send your consultation request through your email application. Our team will coordinate a suitable time with you.",
    },
    {
      question: "Can I discuss sensitive project information?",
      answer:
        "You can begin by sharing a high-level overview. If confidentiality arrangements are needed, discuss them with our team before sharing sensitive details.",
    },
  ],
} as const;

export const contactPageCta: PageCtaProps = {
  eyebrow: "READY TO BUILD?",
  title: "Have a project in mind?",
  description: "Give us a clearer picture of what you're looking to achieve.",
  primaryAction: {
    label: "Tell Us About Your Project",
    href: "/start-a-project",
  },
};
