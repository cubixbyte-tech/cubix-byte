import { analyticsEnabled, consentConfig } from "@/config/privacy";
import type { LegalDocument } from "./types";

export const cookiePolicy: LegalDocument = {
  title: "Cookie Policy",
  slug: "cookie-policy",
  summary: "How browser storage and optional measurement work on this website, and how to control your preferences.",
  contactSubject: "Cookie and analytics enquiry",
  sections: [
    {
      id: "cookies-and-storage",
      title: "Cookies and similar technologies",
      paragraphs: ["Cookies are small pieces of information a website can store in your browser. Other technologies, including local storage and analytics scripts, may also remember information or measure how a website is used. We distinguish essential site functions from optional measurement."],
    },
    {
      id: "essential-technologies",
      title: "Essential technologies",
      paragraphs: [
        "The application does not require an account, login session or shopping basket. No application-set session or advertising cookies were identified in the reviewed source. Hosting, security and deployment protection systems may use their own necessary technologies; the live deployment must be checked before a definitive inventory is published.",
        analyticsEnabled
          ? "When you make a privacy choice, this site records your preference in first-party browser local storage so that it can respect that choice on future visits."
          : "Because optional measurement is disabled on this deployment, the preference controls do not need to write a new consent record.",
      ],
    },
    {
      id: "optional-measurement",
      title: "Optional analytics and performance",
      paragraphs: [
        analyticsEnabled
          ? "Vercel Web Analytics and Speed Insights are available, but their scripts load only after you accept analytics. These services are designed to provide aggregated or pseudonymous website metrics without ordinary analytics cookies. Website traffic data can include page paths, referrers, coarse location and device information; performance data can include page speed, browser and network characteristics."
          : "Vercel Web Analytics and Speed Insights are prepared in the application but are not enabled for this deployment. No optional measurement is sent by the CubixByte integration while it remains disabled.",
        "No advertising pixels, remarketing tags or session-replay tools are integrated in the reviewed application. If additional technologies are introduced, their purpose, provider, storage and control options will be reviewed separately.",
      ],
      links: [
        { label: "Vercel Web Analytics privacy", href: "https://vercel.com/docs/analytics/privacy-policy" },
        { label: "Vercel Speed Insights privacy", href: "https://vercel.com/docs/speed-insights/privacy-policy" },
      ],
    },
    {
      id: "storage-inventory",
      title: "Browser storage inventory",
      paragraphs: [
        `Optional-measurement preference, when enabled: ${consentConfig.storageKey}, first-party local storage. It contains the choice, policy version and expiry, with a maximum age of ${consentConfig.maxAgeDays} days. It is not a user account, tracking ID or advertising identifier.`,
        "If browser storage is blocked, the explicit preference can apply for the current page session only. No new record is written while optional measurement is disabled.",
        "A live browser and network audit of the production domain is required to confirm any host-set cookies and exact provider behavior before this inventory is finalized.",
      ],
    },
    {
      id: "preferences",
      title: "Manage your preferences",
      paragraphs: [
        "You can return here using Cookie preferences in the footer. Rejecting optional analytics does not prevent you from using the website.",
        "When measurement is available, withdrawal prevents future optional measurement through our event filters. It does not undo data already transmitted with permission. You can also remove stored preferences and cookies in your browser settings.",
      ],
      preferences: true,
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paragraphs: ["We will review the inventory and preference controls before enabling additional tracking technologies. A new policy version will require a new choice where the purposes or providers materially change."],
      links: [{ label: "Privacy Policy", href: "/privacy-policy" }],
    },
  ],
};
