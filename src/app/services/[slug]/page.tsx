import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { servicePages } from "@/components/pages/service-detail/content";
import {
  ServiceDetailHero,
  ServiceDetailProblem,
  ServiceDetailCapabilities,
  ServiceDetailProcess,
  ServiceDetailUseCases,
  ServiceDetailTechnology,
  ServiceDetailRelatedWork,
  ServiceDetailFaq,
  serviceDetailCta,
} from "@/components/pages/service-detail";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Array.from(servicePages.keys(), (slug) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  return servicePages.get(slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, description, href } = await getService(params);
  return {
    title,
    description,
    alternates: { canonical: href },
    robots: { index: false, follow: false },
    openGraph: {
      title: title + " | CubixByte",
      description,
      url: href,
      images: ["/brand/social/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/brand/social/twitter-image.png"],
    },
  };
}

async function ServiceContent({ params }: Props) {
  const service = await getService(params);
  return (
    <PageShell artwork="subtle" cta={serviceDetailCta(service)}>
      <ServiceDetailHero service={service} />
      <ServiceDetailProblem service={service} />
      <ServiceDetailCapabilities service={service} />
      <ServiceDetailProcess service={service} />
      <ServiceDetailUseCases service={service} />
      <ServiceDetailTechnology service={service} />
      <ServiceDetailRelatedWork service={service} />
      <ServiceDetailFaq service={service} />
    </PageShell>
  );
}

export default function ServicePage({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
