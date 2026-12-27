import type { LegalDocument } from "./types";

export const termsOfUse: LegalDocument = {
  title: "Terms of Use",
  slug: "terms-of-use",
  summary: "The boundaries for using CubixByte’s public website, its information and its enquiry channels.",
  contactSubject: "Website terms enquiry",
  sections: [
    {
      id: "scope",
      title: "Scope of these terms",
      paragraphs: ["These draft terms relate to the public CubixByte website. They do not replace a separate client agreement, employment agreement or other written arrangement between the relevant parties."],
    },
    {
      id: "website-use",
      title: "Use the website responsibly",
      paragraphs: ["You may browse the site, learn about our services and use the published contact channels for genuine enquiries and applications."],
      bullets: [
        "Do not attempt unauthorized access, interfere with website availability or circumvent security controls.",
        "Do not submit malicious files, unlawful content, misleading information or unsolicited bulk communications.",
        "Respect the privacy, rights and confidential information of others when communicating with us.",
        "Do not impersonate CubixByte or falsely represent an affiliation with the company.",
      ],
    },
    {
      id: "service-information",
      title: "Service information and proposals",
      paragraphs: [
        "Service descriptions explain possible areas of work, capabilities and illustrative scenarios. They are not a promise that a particular solution, result, timeline or price will apply to your project.",
        "An enquiry or introductory conversation does not by itself create a client contract. Scope, deliverables, commercial terms, ownership, acceptance criteria and other responsibilities should be established in the applicable project agreement.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Website content and intellectual property",
      paragraphs: [
        "CubixByte’s original branding, content, design and other material are protected by applicable intellectual property rights where those rights exist. Third-party names, marks, software and assets retain their respective owners’ rights.",
        "Do not reproduce, redistribute or present protected materials as your own without appropriate permission or another lawful basis. Nothing here is intended to remove rights that applicable law grants you.",
      ],
    },
    {
      id: "illustrations-and-work",
      title: "Illustrations, examples and references",
      paragraphs: ["Product visuals, diagrams and examples can be illustrative rather than screenshots of commissioned production systems. Descriptions of collaborations or case studies should be read in their stated context. A third-party name or reference does not establish an endorsement or partnership unless expressly stated."],
    },
    {
      id: "careers-and-enquiries",
      title: "Careers and enquiries",
      paragraphs: [
        "Job listings describe current intended opportunities and may be changed or closed as recruitment needs evolve. Applying or taking part in an interview is not an offer of employment.",
        "The website’s contact and application tools prepare emails; you are responsible for reviewing, attaching any relevant documents and sending the message. We do not request confidential client material through the public website description.",
      ],
      links: [{ label: "Privacy Policy", href: "/privacy-policy" }, { label: "Careers", href: "/careers" }],
    },
    {
      id: "external-links",
      title: "External websites",
      paragraphs: ["Links to outside websites, resources and tools are provided for context or convenience. Those services may have their own terms and privacy practices, and their content or availability is outside our control."],
    },
    {
      id: "availability-and-accuracy",
      title: "Availability and accuracy",
      paragraphs: ["We aim to keep the website useful and accurate, but its content and functionality may change or be temporarily unavailable. Confirm important commercial, technical or recruitment information directly with us before relying on it. Applicable statutory rights remain unaffected."],
    },
    {
      id: "changes-and-legal-review",
      title: "Changes and legal review",
      paragraphs: ["These terms will be reviewed as the website evolves. The finalized effective date, applicable contracting entity and any governing-law, dispute-resolution or liability provisions require company and legal approval; no unverified jurisdiction or blanket exclusion of liability is asserted in this draft."],
    },
  ],
};
