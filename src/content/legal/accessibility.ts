import type { LegalDocument } from "./types";

export const accessibilityStatement: LegalDocument = {
  title: "Accessibility",
  slug: "accessibility",
  summary: "Our approach to making the CubixByte website easier to navigate, understand and use, including how to tell us about barriers.",
  contactSubject: "Website accessibility feedback",
  sections: [
    {
      id: "commitment",
      title: "Our accessibility commitment",
      paragraphs: [
        "We want the public CubixByte website to be usable by people with different abilities, devices and ways of interacting with digital content. We aim to improve the site against the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA.",
        "This is a target, not a declaration that the current website meets every criterion. A full independent accessibility assessment has not been completed.",
      ],
      links: [{ label: "WCAG 2.2 standard", href: "https://www.w3.org/TR/WCAG22/" }],
    },
    {
      id: "features",
      title: "Accessibility measures",
      bullets: [
        "A Skip to content link and semantic main landmarks, headings and navigation.",
        "Visible keyboard focus styles and keyboard-accessible links, buttons and menu disclosures.",
        "Responsive layouts, readable typography and color contrast conventions from our shared design system.",
        "Reduced-motion styles for decorative movement and animations.",
        "Text alternatives for meaningful images, with decorative artwork separated from content.",
        "Alternative email contact where a website interaction or external email application is difficult to use.",
      ],
    },
    {
      id: "limitations",
      title: "Known limitations and remaining checks",
      paragraphs: [
        "The site is evolving, and some pages contain complex diagrams, interactive demonstrations and decorative effects. A comprehensive review of screen reader behavior, browser zoom, keyboard navigation, motion preferences and every device combination remains outstanding.",
        "Some interactive elements depend on JavaScript, and application links rely on a configured email application. If a feature is difficult to use, you can copy the public email address and contact us directly instead.",
        "Third-party sites linked from CubixByte may have separate accessibility practices. We welcome reports of barriers on our own pages.",
      ],
    },
    {
      id: "feedback",
      title: "Report an accessibility barrier",
      paragraphs: ["If you cannot access information or complete a task, contact us and describe what happened. Where practical, we can discuss an alternative way to provide the information. We do not promise a specific response time until an operational feedback process has been established."],
      bullets: [
        "Include the page URL, the task you were trying to complete and what prevented you from completing it.",
        "If relevant, tell us your browser, device or assistive technology. You do not need to disclose a diagnosis or sensitive personal details.",
        "Let us know the alternative format or contact method that would be helpful.",
      ],
    },
    {
      id: "assessment-and-updates",
      title: "Assessment and updates",
      paragraphs: ["We intend to review new and updated pages for keyboard access, semantic structure, color contrast, text enlargement, responsive behavior and reduced motion. We will update this statement as specific limitations are identified and resolved. The final assessment date and conformance status will be recorded after the audit."],
    },
  ],
};
