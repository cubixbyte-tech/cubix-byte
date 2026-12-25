export type NavItem = { label: string; href: string };
export type NavCategory = { label: string; items: NavItem[] };
export type NavGroup = { id: string; label: string; href?: string; items: NavItem[]; categories?: NavCategory[] };

const service = (label: string, slug: string): NavItem => ({ label, href: `/services/${slug}` });

export const serviceCategories: NavCategory[] = [
  { label: "Software Engineering", items: [service("Custom Software Development", "custom-software-development"), service("Web Development", "web-development"), service("Mobile App Development", "mobile-app-development"), service("SaaS Development", "saas-development"), service("E-commerce Development", "ecommerce-development"), service("Software Modernization", "software-modernization")] },
  { label: "AI & Automation", items: [service("AI & Machine Learning", "ai-machine-learning"), service("Generative AI Solutions", "generative-ai"), service("AI Agents & Workflow Automation", "ai-agents-automation"), service("Data Engineering & Analytics", "data-engineering-analytics")] },
  { label: "Cloud, Security & Strategy", items: [service("Cloud & DevOps", "cloud-devops"), service("Cybersecurity", "cybersecurity"), service("IT Consulting", "it-consulting"), service("Software Quality Assurance", "software-quality-assurance")] },
  { label: "Product & Experience", items: [service("UI/UX Design", "ui-ux-design"), service("Branding & Graphic Design", "branding-design"), service("Game Development", "game-development")] },
  { label: "Engineering Delivery", items: [service("Dedicated Development Teams", "engineering-teams"), service("Staff Augmentation", "engineering-teams")] },
  { label: "Digital Growth", items: [service("Search Engine Optimization", "digital-marketing"), service("Digital Marketing", "digital-marketing")] },
];
export const services = serviceCategories.flatMap((category) => category.items);
const entries = (prefix: string, values: [string, string][]) => values.map(([label, slug]) => ({ label, href: `${prefix}/${slug}` }));
export const industries = entries("/industries", [["Healthcare", "healthcare"], ["Finance & FinTech", "fintech"], ["Retail & E-commerce", "retail-ecommerce"], ["Education & EdTech", "education"], ["Travel & Hospitality", "travel-hospitality"], ["Logistics & Transportation", "logistics"], ["Real Estate & PropTech", "real-estate"], ["Technology & SaaS", "technology-saas"], ["Professional Services", "professional-services"], ["Media & Entertainment", "media-entertainment"]]);
export const solutions = entries("/solutions", [["AI-powered Learning Management Systems", "learning-management-systems"], ["Online Travel & Booking Platforms", "travel-booking-platforms"], ["CRM & Business Management Systems", "crm-business-management"], ["E-commerce & Marketplace Platforms", "ecommerce-marketplaces"], ["AI Business Automation Solutions", "ai-business-automation"], ["SaaS & Multi-tenant Platforms", "saas-platforms"], ["ERP & Enterprise Management Systems", "enterprise-management-systems"], ["Business Intelligence & Analytics Platforms", "business-intelligence"], ["Customer & Employee Portals", "customer-employee-portals"], ["Appointment & Reservation Systems", "appointment-reservation-systems"]]);

export const companySections = [
  { id: "story", label: "Company story" },
  { id: "leadership", label: "Leadership" },
  { id: "global-presence", label: "Global Presence" },
  { id: "process", label: "Our Process" },
];

export const company: NavItem[] = [
  ...companySections.map(({ id, label }) => ({
    label: id === "story" ? "About Us" : label,
    href: id === "story" ? "/company" : `/company#${id}`,
  })),
  { label: "Careers", href: "/careers" },
];

export const primaryNavigation: NavGroup[] = [{ id: "services", label: "Services", href: "/services", items: services, categories: serviceCategories }, { id: "work", label: "Work", href: "/work", items: [] }, { id: "industries", label: "Industries", href: "/industries", items: industries }, { id: "solutions", label: "Solutions", href: "/solutions", items: solutions }, { id: "company", label: "Company", href: "/company", items: company }, { id: "insights", label: "Insights", href: "/insights", items: [] }];
