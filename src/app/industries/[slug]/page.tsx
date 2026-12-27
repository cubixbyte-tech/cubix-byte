import type { Metadata } from "next";
import { shellMetadata } from "@/lib/shell-metadata";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { HealthcareExperience } from "@/components/pages/industries";
import { healthcare } from "@/content/industries/healthcare";
import { industries } from "@/config/navigation";
import { servicesArtwork } from "@/config/artwork";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((item) => ({ slug: item.href.split("/").pop()! }));
}

async function getIndustry(params: Props["params"]) {
  const { slug } = await params;
  const item = industries.find((entry) => entry.href === `/industries/${slug}`);
  if (!item) notFound();
  return { slug, item };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, item } = await getIndustry(params);
  if (slug !== "healthcare") return shellMetadata(item.label, item.href);
  return {
    ...shellMetadata(healthcare.title, item.href),
    description: healthcare.description,
    openGraph: { title: healthcare.title + " | CubixByte", description: healthcare.description, url: item.href, images: ["/brand/social/og-image.png"] },
    twitter: { card: "summary_large_image", title: healthcare.title, description: healthcare.description, images: ["/brand/social/twitter-image.png"] },
  };
}

async function IndustryContent({ params }: Props) {
  const { slug, item } = await getIndustry(params);
  if (slug === "healthcare") return <PageShell artwork={servicesArtwork} cta={healthcare.cta}><HealthcareExperience /></PageShell>;
  return <PageShell title={item.label} artwork={servicesArtwork} />;
}

export default function IndustryPage({ params }: Props) {
  return (
    <Suspense fallback={<main id="main-content" tabIndex={-1} aria-busy="true" className="min-h-screen"><span className="sr-only" role="status">Loading industry details…</span></main>}>
      <IndustryContent params={params} />
    </Suspense>
  );
}
