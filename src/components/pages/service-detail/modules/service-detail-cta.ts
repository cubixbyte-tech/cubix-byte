import type { Pilot } from "../service-detail-types";
import type { PageCtaProps } from "@/components/shared/page-cta";
import type { ServicePageData } from "../content";

export function serviceDetailCta(
  service: ServicePageData,
  pilot?: Pilot,
): PageCtaProps {
  return {
    eyebrow: service.category,
    ...pilot?.closing,
    title: pilot?.cta ?? service.cta,
    primaryAction: {
      label: pilot?.action ?? "Start a project",
      href: "/contact",
    },
  };
}
