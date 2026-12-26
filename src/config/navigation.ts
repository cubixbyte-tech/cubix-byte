import { serviceCategories, services, type ServiceCategoryId } from "@/content/services/registry";

export type NavItem = { label: string; href: string };
export { serviceCategories, services };
export type NavCategory = { id: ServiceCategoryId; label: string; items: readonly NavItem[] };
export type NavGroup = { id: string; label: string; href?: string; items: readonly NavItem[]; categories?: readonly NavCategory[] };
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

export const primaryNavigation: NavGroup[] = [{ id: "services", label: "Services", href: "/services", items: services, categories: serviceCategories }, { id: "work", label: "Work", href: "/work", items: [] }, { id: "industries", label: "Industries", href: "/industries", items: industries }, { id: "solutions", label: "Solutions", href: "/solutions", items: solutions }, { id: "company", label: "Company", href: "/company", items: [] }, { id: "insights", label: "Insights", href: "/insights", items: [] }];
