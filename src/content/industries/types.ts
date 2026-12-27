export type IndustryProfile = {
  slug: string;
  label: string;
  title: string;
  description: string;
  headline: string;
  accent: string;
  intro: string;
  image: string;
  alt: string;
  contextTitle: string;
  context: string;
  audiences: readonly { title: string; description: string }[];
  capabilities: readonly { title: string; description: string }[];
  related: readonly { title: string; href: string }[];
  faq: readonly { q: string; a: string }[];
  cta: { title: string; description: string; eyebrow: string; primaryAction: { label: string; href: string }; secondaryAction: { label: string; href: string } };
  exhibit: { title: string; description: string; items: readonly { label: string; value: string; detail: string }[] };
};

export function industryCta(title: string, description: string) {
  return { eyebrow: "Start with a real business need", title, description, primaryAction: { label: "Start a Project", href: "/start-a-project" }, secondaryAction: { label: "Request a Private Consultation", href: "/contact" } };
}
