import {
  Bot,
  Braces,
  Layers3,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

export const offerings = [
  {
    number: "01",
    icon: Braces,
    title: "MVPs & startup products",
    tagline: "Make the first version count.",
    intro:
      "Build a focused first product that answers the most important question: will people use this?",
    outcomes: [
      "Test your idea with real users",
      "Focus investment on the core experience",
      "Create a foundation you can extend",
    ],
    deliverables: [
      "Product discovery and scope",
      "UX flows and interactive prototype",
      "Production-ready first release",
      "Launch support and next-step roadmap",
    ],
    uses: "New digital products, startup validation, internal tools ready to become products.",
  },
  {
    number: "02",
    icon: Bot,
    title: "AI & workflow automation",
    tagline: "Put repetitive work on autopilot—with oversight.",
    intro:
      "Use AI where it helps and automation where it saves time. Keep people in control of important decisions.",
    outcomes: [
      "Reduce copy-and-paste busywork",
      "Find answers across your business information",
      "Make routine handoffs faster and more consistent",
    ],
    deliverables: [
      "Workflow review and opportunity map",
      "AI assistant or automation design",
      "System integrations and safeguards",
      "Usage monitoring and improvement plan",
    ],
    uses: "Document processing, support triage, team knowledge search, routine approvals and reporting.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Web & mobile applications",
    tagline: "Make important work easy to do.",
    intro:
      "Give customers, partners and staff digital tools that feel clear on the devices they use every day.",
    outcomes: [
      "Improve customer self-service",
      "Replace fragmented internal tools",
      "Connect existing systems and data",
    ],
    deliverables: [
      "Responsive web or mobile experience",
      "Secure accounts and role permissions",
      "API and third-party integrations",
      "Testing, launch and handover",
    ],
    uses: "Customer portals, operational dashboards, booking flows, field-team apps and commerce.",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "UI/UX & product strategy",
    tagline: "Get the decisions right before the build.",
    intro:
      "Turn an uncertain brief into a product direction your team can explain, test and invest in.",
    outcomes: [
      "Align stakeholders around user needs",
      "Spot gaps before they become rework",
      "Prioritise the smallest useful release",
    ],
    deliverables: [
      "Stakeholder and user discovery",
      "Journey maps and information architecture",
      "Wireframes and design system",
      "Product roadmap and delivery estimate",
    ],
    uses: "Early-stage concepts, redesigns, product audits, feature prioritisation and team alignment.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Enterprise & custom software",
    tagline: "Fit the way your organisation actually works.",
    intro:
      "Connect legacy systems, improve important workflows and build reliable software for complex teams.",
    outcomes: [
      "Reduce friction between business systems",
      "Make access and responsibilities clearer",
      "Modernise at a pace your teams can absorb",
    ],
    deliverables: [
      "Architecture and integration plan",
      "Custom applications and APIs",
      "Access controls and audit-ready workflows",
      "Documentation and ongoing support",
    ],
    uses: "Business process platforms, legacy modernisation, partner integrations and team operations.",
  },
];

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "CubixByte software development services",
  itemListElement: offerings.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: item.title,
      provider: {
        "@type": "Organization",
        name: "CubixByte",
        url: "https://cubixbyte.com",
      },
      description: item.intro,
      areaServed: "Worldwide",
    },
  })),
};
