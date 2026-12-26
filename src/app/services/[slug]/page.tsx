import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { servicesArtwork } from "@/config/artwork";
import { PageShell } from "@/components/shared/page-shell";
import { serviceRoutes } from "@/content/services/registry";
import {
  ServiceDetailPage,
  serviceDetailCta,
} from "@/components/pages/service-detail";
import { serviceDetail } from "@/content/services/details";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceRoutes.map(({ slug }) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  return serviceDetail(slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const {
    metadata: { title, description },
    service: { href, publication },
  } = await getService(params);
  return {
    title,
    description,
    alternates: { canonical: href },
    robots: { index: publication === "published", follow: publication === "published" },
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
  const { service, experience } = await getService(params);
  return (
    <PageShell artwork={servicesArtwork} cta={serviceDetailCta(service, experience)}>
      <ServiceDetailPage service={service} experience={experience} />
    </PageShell>
  );
}

export default function ServicePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main id="main-content" tabIndex={-1} aria-busy="true" className="min-h-screen">
          <span className="sr-only" role="status">Loading service details…</span>
        </main>
      }
    >
      <ServiceContent params={params} />
    </Suspense>
  );
}
