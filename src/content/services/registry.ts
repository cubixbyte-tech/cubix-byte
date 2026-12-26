// The service catalogue is deliberately small: navigation and route discovery
// must not import page content, artwork or interactive components.
const service = <S extends string>(label: string, slug: S) => ({
  label,
  slug,
  href: `/services/${slug}`,
});

export const serviceCategories = [
  {
    id: "software-engineering",
    label: "Software Engineering",
    items: [
      service("Custom Software Development", "custom-software-development"),
      service("Web Development", "web-development"),
      service("Mobile App Development", "mobile-app-development"),
      service("SaaS Development", "saas-development"),
      service("E-commerce Development", "ecommerce-development"),
      service("Software Modernization", "software-modernization"),
    ],
  },
  {
    id: "ai-automation",
    label: "AI & Automation",
    items: [
      service("AI & Machine Learning", "ai-machine-learning"),
      service("Generative AI Solutions", "generative-ai"),
      service("AI Agents & Workflow Automation", "ai-agents-automation"),
      service("Data Engineering & Analytics", "data-engineering-analytics"),
    ],
  },
  {
    id: "cloud-security-strategy",
    label: "Cloud, Security & Strategy",
    items: [
      service("Cloud & DevOps", "cloud-devops"),
      service("Cybersecurity", "cybersecurity"),
      service("IT Consulting", "it-consulting"),
      service("Software Quality Assurance", "software-quality-assurance"),
    ],
  },
  {
    id: "product-experience",
    label: "Product & Experience",
    items: [
      service("UI/UX Design", "ui-ux-design"),
      service("Branding & Graphic Design", "branding-design"),
      service("Game Development", "game-development"),
    ],
  },
  {
    id: "engineering-delivery",
    label: "Engineering Delivery",
    items: [
      service("Dedicated Development Teams", "dedicated-development-teams"),
      service("Staff Augmentation", "staff-augmentation"),
    ],
  },
  {
    id: "digital-growth",
    label: "Digital Growth",
    items: [
      service("Search Engine Optimization", "search-engine-optimization"),
      service("Digital Marketing", "digital-marketing"),
    ],
  },
  {
    id: "business-operations-support",
    label: "Business Operations & IT Support",
    items: [
      service("Business Communication & VoIP Solutions", "business-communication-voip"),
      service("Google Workspace Setup & Management", "google-workspace"),
      service("Customer Support Outsourcing", "customer-support-outsourcing"),
      service("IT & Technical Support", "it-technical-support"),
    ],
  },
] as const;

export type ServiceCategory = (typeof serviceCategories)[number];
export type ServiceCategoryId = ServiceCategory["id"];
export type ServiceCategoryLabel = ServiceCategory["label"];
export type ServiceSlug = ServiceCategory["items"][number]["slug"];
export const services = serviceCategories.flatMap<ServiceCategory["items"][number]>((category) => [...category.items]);

// Add a slug only after its production content and SEO publication are approved.
const publishedServiceSlugs: readonly ServiceSlug[] = [];

export type ServiceRoute = {
  slug: ServiceSlug;
  title: string;
  href: string;
  category: ServiceCategoryLabel;
  categoryId: ServiceCategoryId;
  publication: "draft" | "published";
};

const routes = new Map<string, ServiceRoute>();
for (const category of serviceCategories) {
  for (const item of category.items) {
    const existing = routes.get(item.slug);
    if (existing) {
      throw new Error(`Duplicate service route: ${item.slug}`);
    } else {
      routes.set(item.slug, {
        slug: item.slug,
        href: item.href,
        title: item.label,
        category: category.label,
        categoryId: category.id,
        publication: publishedServiceSlugs.includes(item.slug) ? "published" : "draft",
      });
    }
  }
}

export const serviceRoutes = [...routes.values()];
export function getServiceRoute(slug: string) {
  return routes.get(slug);
}
