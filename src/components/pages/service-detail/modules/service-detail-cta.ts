import { defaultPageCta } from "@/content/page-cta";
import type { ServiceExperience } from "@/content/services/types";
import type { PageCtaProps } from "@/components/shared/page-cta";
import type { ServicePageData } from "@/content/services/details";

export function serviceDetailCta(
  service: ServicePageData,
  pilot?: ServiceExperience,
): PageCtaProps {
  return {
    eyebrow: service.category,
    ...pilot?.closing,
    title: pilot?.cta ?? service.cta,
    primaryAction: defaultPageCta.primaryAction,
    secondaryAction: defaultPageCta.secondaryAction,
  };
}
