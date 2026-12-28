import { company, serviceCategories } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export const footerContent = {
  description: "Thoughtful software for the way your business really works.",
  socialLabel: "Follow along",
  copyright: "CubixByte. All rights reserved.",
};

export const footerColumns = [
  { title: "Expertise", links: serviceCategories.map(({ id, label }) => ({ label, href: `/services#${id}` })) },
  { title: "Explore", links: [
    { label: "Our Work", href: "/work" },
    { label: "Industries", href: "/industries" },
    { label: "Platforms & Solutions", href: "/solutions" },
  ] },
  { title: "Company", links: company },
  { title: "Connect", links: [
    { label: "Email us", href: `mailto:${siteConfig.email}` },
    { label: siteConfig.phone, href: siteConfig.phoneHref },
    { label: `WhatsApp: ${siteConfig.whatsapp}`, href: siteConfig.whatsappHref },
    { label: "Start a Project", href: "/start-a-project" },
    { label: "Contact Us", href: "/contact" },
  ] },
  { title: "Policies", links: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Cookie preferences", href: "/cookie-policy#preferences" },
    { label: "Accessibility", href: "/accessibility" },
  ] },
];

// Approved company profiles share their URLs with contact and organization data.
export const footerSocials = [
  { label: "LinkedIn", href: siteConfig.linkedin, path: "M6.5 8.5H3V21h3.5V8.5ZM4.75 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM21 13.5c0-3.5-1.9-5.2-4.4-5.2-2 0-2.8 1.1-3.3 1.8V8.5H10V21h3.5v-7c0-1.8.7-2.7 2.1-2.7 1.3 0 1.9.9 1.9 2.7v7H21v-7.5Z" },
  { label: "GitHub", href: siteConfig.github, path: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.26-.45-1.28.1-2.66 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.66.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" },
  { label: "X", href: siteConfig.x, path: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l8.1-9.3L.8 2h6.5l4.5 6.8L18.9 2ZM17.8 20h1.7L6.2 4H4.4l13.4 16Z" },
  { label: "Instagram", href: siteConfig.instagram, path: "M7 2a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5H7Zm0 2h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm10.5 1.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" },
  { label: "Facebook", href: siteConfig.facebook, path: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.5-3.9 3.78-3.9 1.09 0 2.23.2 2.23.2v2.45H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" },
];
