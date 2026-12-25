import type { PageCtaProps } from "@/components/shared/page-cta";
import type { ServicePageData } from "./content";

export function serviceDetailCta(service: ServicePageData): PageCtaProps {
  return {
    eyebrow: service.category,
    title: service.cta,
    primaryAction: { label: "Start a project", href: "/contact" },
  };
}
