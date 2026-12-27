import { analyticsEnabled } from "@/config/privacy";
import type { LegalDocument } from "./types";

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  slug: "privacy-policy",
  summary: "An explanation of the information involved in visiting CubixByte, getting in touch and applying to join our team.",
  contactSubject: "Privacy enquiry",
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      paragraphs: [
        "CubixByte operates this website to explain its software engineering, AI and digital services, receive business enquiries and advertise career opportunities.",
        "Our supplied business location is Canal Garden, H Block, Lahore, Pakistan. The exact registered legal entity and complete postal address are to be confirmed before this notice is finalized.",
      ],
    },
    {
      id: "information-we-receive",
      title: "Information we receive",
      paragraphs: [
        "You can browse the public website without creating an account. The online consultation and project introduction tools prepare an email draft on your device; they do not submit a record to a website application database. If you send the draft or email us directly, we receive the information you choose to include.",
      ],
      bullets: [
        "Business enquiries: your name, email, company, project context, preferred consultation timing and any information you voluntarily provide.",
        "Recruitment: your CV, contact details, relevant experience, portfolio or work examples, application correspondence and interview information.",
        "Technical information: hosting and network providers may process the request information needed to deliver, secure and troubleshoot the website, including IP addresses, browser details, requested URLs and timestamps.",
      ],
    },
    {
      id: "purposes",
      title: "Why we use information",
      bullets: [
        "To respond to enquiries, discuss requirements and determine appropriate next steps for prospective projects.",
        "To review applications, arrange interviews, communicate hiring decisions and coordinate onboarding where applicable.",
        "To operate and protect the website, investigate technical problems and respond to privacy or accessibility requests.",
        "To carry out obligations arising from an agreed client or employment relationship or applicable legal requirements.",
      ],
      paragraphs: [
        "We use applicant information for recruitment, not unrelated marketing. Any optional website measurement is governed by the settings described in our Cookie Policy.",
      ],
      links: [{ label: "Cookie Policy", href: "/cookie-policy" }],
    },
    {
      id: "recruitment",
      title: "Job applicants",
      paragraphs: [
        "HR handles applications and CVs privately. Only authorized HR personnel are permitted to access candidate CVs. We do not sell applicant data or use it for unrelated marketing.",
        "Please avoid including national identity documents, sensitive personal details or confidential information belonging to another employer unless legitimately needed and requested through an appropriate channel. Use anonymized work examples when possible.",
        "The website does not upload or retain your CV. Sending an application opens your own email application; you attach your CV and send the message yourself.",
      ],
    },
    {
      id: "service-providers",
      title: "Service providers and access",
      paragraphs: [
        "The website is hosted on Vercel. Email communication is handled through our company mailbox and the email services involved in delivering messages. Our email provider and any relevant processing locations must be confirmed before final publication.",
        "Information may be processed by providers necessary to operate the site and deliver communications. Access to business enquiries should be limited to authorized personnel responsible for handling them. We may need to disclose information when required by applicable law or to protect legal rights.",
        "Because communications and hosting infrastructure may operate internationally, information may be processed outside Pakistan. Applicable transfer arrangements must be assessed for the actual provider configuration and markets served.",
      ],
      links: [{ label: "Vercel privacy policy", href: "https://vercel.com/legal/privacy-policy" }],
    },
    {
      id: "measurement",
      title: "Website measurement",
      paragraphs: [
        analyticsEnabled
          ? "Optional Vercel Web Analytics and Speed Insights are available on this deployment. They are intended to measure aggregate traffic and performance, and are loaded only if you accept optional analytics. We strip query strings and fragments from outgoing page URLs through our event filters."
          : "Optional website analytics are disabled in this deployment. We will not enable Vercel Web Analytics or Speed Insights until the provider settings and consent behavior have been reviewed. Advertising pixels and session recording tools are not integrated in the application.",
        "We do not intentionally send enquiry contents, CVs, names, email addresses or other form fields to analytics. Hosting and security request processing is separate from optional visitor measurement.",
      ],
      links: [{ label: "Cookie preferences", href: "/cookie-policy#preferences" }],
    },
    {
      id: "retention",
      title: "How long we keep information",
      paragraphs: [
        "The proposed retention schedule below is subject to operational implementation by CubixByte before publication. Records should be removed from active systems when no longer needed, unless a documented legal obligation or dispute requires preservation.",
      ],
      bullets: [
        "Unsuccessful job applications: 90 days after the final recruitment decision or closure of the application.",
        "Unsuccessful business enquiries: 12 months after the last substantive communication.",
        "Successful applications and agreed client engagements: separate records governed by the relevant employment, contractual and legal obligations.",
        "Optional analytics preferences: up to 180 days in the visitor’s browser when optional measurement is available. Provider data retention and backup deletion periods must be verified.",
      ],
    },
    {
      id: "security-and-rights",
      title: "Security and your choices",
      paragraphs: [
        "We aim to limit access to information to authorized personnel and to handle it appropriately. No transmission or storage method can be guaranteed absolutely secure. Please avoid sharing unnecessary sensitive information through ordinary email.",
        "You may contact us to ask about your information, request correction or deletion, object to use or exercise other rights available under applicable law. Requests may require reasonable verification and may be subject to legitimate legal restrictions. You can withdraw optional analytics consent through Cookie preferences.",
        "If you have an unresolved concern, you may also contact a relevant privacy authority where applicable. Which privacy rights and authorities apply depends on the circumstances and jurisdiction.",
      ],
      links: [{ label: "Manage cookie preferences", href: "/cookie-policy#preferences" }],
    },
    {
      id: "scope-and-updates",
      title: "Scope and updates",
      paragraphs: [
        "This notice covers the public CubixByte website and its related enquiry and recruitment communication. Client products, employment records and third-party websites may have separate privacy arrangements.",
        "When our providers, collection practices or purposes change, we will review the notice and consent choices before implementing the changes. The effective date will be set when the final notice is approved.",
      ],
    },
  ],
};
