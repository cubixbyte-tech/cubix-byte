import type { PageCtaProps } from "@/components/shared/page-cta";

export const companyHeroContent = {
  eyebrow: "THE PEOPLE BEHIND THE TECHNOLOGY",
  lines: [
    { text: "Built on friendship.", accent: false },
    { text: "Driven by engineering.", accent: false },
    { text: "United by ambition.", accent: true },
  ],
  description:
    "From two software engineering classmates to a technology company bringing engineering, intelligence and business understanding together. We help businesses turn challenges and ambitions into meaningful digital solutions.",
  metadata: [
    "Established 2023",
    "Rooted in Pakistan",
    "Internationally focused",
  ],
} as const;

export const companyStoryContent = {
  eyebrow: "OUR STORY",
  heading: "From shared ambitions to building something of our own.",
  establishedYear: "2023",
  intro: [
    "CubixByte began with a friendship, a shared passion for technology and an ambition to create something meaningful.",
    "Our journey started during our bachelor's studies in Software Engineering. As classmates and friends, we shared an interest in building software and solving real-world problems through technology.",
    "Beyond the classroom, freelance projects and professional software engineering roles gave us practical experience in understanding client requirements, solving technical challenges and delivering working solutions.",
    "These experiences shaped our ambition to build a company where engineering, creativity and business understanding could come together.",
    "In 2023, that ambition became CubixByte.",
  ],
  chapters: [
    {
      index: "01",
      title: "Shared beginnings",
      description:
        "Two classmates and friends with a common interest in software engineering.",
      highlight: false,
    },
    {
      index: "02",
      title: "Beyond the classroom",
      description:
        "Freelance projects that transformed academic knowledge into practical experience.",
      highlight: false,
    },
    {
      index: "03",
      title: "Professional engineering",
      description:
        "Professional software engineering careers that strengthened our technical expertise and understanding of real business challenges.",
      highlight: false,
    },
    {
      index: "04",
      title: "Established in 2023",
      description:
        "A shared ambition became an independent technology company.",
      highlight: true,
    },
    {
      index: "05",
      title: "Building what comes next",
      description:
        "Bringing software engineering, artificial intelligence, digital experiences and business thinking together.",
      highlight: false,
    },
  ],
} as const;

export const companyMissionVisionContent = {
  mission: {
    eyebrow: "MISSION",
    heading: "Make technology work for people and businesses.",
    description:
      "Help organizations solve meaningful challenges through thoughtful software engineering, intelligent automation and collaborative digital solutions.",
  },
  vision: {
    eyebrow: "VISION",
    heading: "Build a future where ambition meets capability.",
    description:
      "Become a trusted global technology partner that enables businesses to innovate, adapt and grow with confidence.",
  },
} as const;

export const companyPeopleContent = {
  eyebrow: "THE PEOPLE BEHIND CUBIXBYTE",
  heading: "Different strengths. One shared direction.",
  description:
    "We bring together engineering expertise, business understanding and creative thinking to solve challenges from multiple perspectives.",
  capabilities: [
    {
      id: "engineering",
      title: "Engineering & Technology",
      description:
        "Building reliable, scalable and intelligent digital solutions.",
    },
    {
      id: "strategy",
      title: "Business & Strategy",
      description:
        "Connecting technology decisions with meaningful business objectives.",
    },
    {
      id: "design",
      title: "Design & Experience",
      description:
        "Making digital products intuitive, purposeful and engaging.",
    },
    {
      id: "delivery",
      title: "Delivery & Operations",
      description:
        "Bringing structure, collaboration and accountability to execution.",
    },
  ],
} as const;

export const companyPrinciplesContent = {
  eyebrow: "OUR PRINCIPLES",
  heading: "What you can expect from us.",
  description: "The way we work matters as much as what we build.",
  items: [
    {
      index: "01",
      title: "Understand before building",
      description:
        "Your business objectives should guide our technical decisions.",
    },
    {
      index: "02",
      title: "Own the outcome",
      description: "We take responsibility for the work we undertake.",
    },
    {
      index: "03",
      title: "Keep things transparent",
      description:
        "We believe clear communication is fundamental to a successful partnership.",
    },
    {
      index: "04",
      title: "Engineer with purpose",
      description:
        "Every technology decision should contribute to solving a meaningful problem.",
    },
    {
      index: "05",
      title: "Grow together",
      description:
        "We approach collaboration with a long-term perspective, beyond individual deliverables.",
    },
  ],
} as const;

export const companyGlobalPresenceContent = {
  eyebrow: "GLOBAL PRESENCE",
  heading: "Rooted in Pakistan. Established in the United States.",
  description:
    "With an LLC registered in Virginia, United States and our engineering base in Lahore, Pakistan, CubixByte brings an internationally focused approach to software engineering and digital collaboration. Clear communication, shared objectives and structured delivery keep work connected across timezones.",
  locations: [
    {
      id: "virginia",
      label: "UNITED STATES",
      region: "Virginia, United States",
      role: "Registered LLC",
      details: ["Registered LLC", "US business presence"],
    },
    {
      id: "lahore",
      label: "PAKISTAN",
      region: "Lahore, Pakistan",
      role: "Engineering Base",
      details: ["Engineering base", "Technology and delivery"],
    },
  ],
  themes: [
    "Engineering talent rooted in Pakistan",
    "International business focus",
    "Collaborative remote working",
    "Communication across geographical boundaries",
  ],
} as const;

export const companyProcessContent = {
  eyebrow: "OUR PROCESS",
  heading: "Clarity at every stage.",
  description:
    "A successful technology partnership begins with understanding, continues through collaboration and evolves with your business.",
  stages: [
    {
      index: "01",
      title: "Understand the opportunity",
      description:
        "Start with your business objectives, real workflows and the challenges that matter most before proposing solutions.",
    },
    {
      index: "02",
      title: "Shape the right system",
      description:
        "Establish direction, test key assumptions and plan a clear, practical first release aligned with your goals.",
    },
    {
      index: "03",
      title: "Build with discipline",
      description:
        "Design, engineer, validate and refine working software together—checking edge cases and real-world readiness as we deliver.",
    },
    {
      index: "04",
      title: "Improve as the business evolves",
      description:
        "Support continued improvement using real feedback and operating insight so your systems stay useful as you grow.",
    },
  ],
} as const;

export const companyPageCta: PageCtaProps = {
  eyebrow: "LET'S MOVE FORWARD",
  title: "Great partnerships begin with a conversation.",
  description:
    "Whether you have a clear project in mind or are exploring what's possible, we're here to understand your ambitions and help you find the right direction.",
  primaryAction: {
    label: "Request a Private Consultation",
    href: "/contact",
  },
  secondaryAction: {
    label: "Start a Project",
    href: "/start-a-project",
  },
};
