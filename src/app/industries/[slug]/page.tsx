import type { Metadata } from "next";
import { shellMetadata } from "@/lib/shell-metadata";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { HealthcareExperience, IndustryExperience } from "@/components/pages/industries";
import { healthcare } from "@/content/industries/healthcare";
import { getIndustryMetadata, getIndustryProfile } from "@/content/industries/details";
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
  const profile = getIndustryMetadata(slug);
  if (!profile) notFound();
  return {
    ...shellMetadata(profile.title, item.href),
    description: profile.description,
    openGraph: { title: profile.title + " | CubixByte", description: profile.description, url: item.href, images: ["/brand/social/og-image.png"] },
    twitter: { card: "summary_large_image", title: profile.title, description: profile.description, images: ["/brand/social/twitter-image.png"] },
  };
}

async function IndustryContent({ params }: Props) {
  const { slug } = await getIndustry(params);
  if (slug === "healthcare") return <PageShell artwork={servicesArtwork} cta={healthcare.cta}><HealthcareExperience /></PageShell>;
  const profile = getIndustryProfile(slug);
  if (!profile) notFound();
  return <PageShell artwork={servicesArtwork} cta={profile.cta}><IndustryExperience profile={profile} /></PageShell>;
}

export default function IndustryPage({ params }: Props) {
  return (
    <Suspense fallback={<main id="main-content" tabIndex={-1} aria-busy="true" className="min-h-screen"><span className="sr-only" role="status">Loading industry details…</span></main>}>
      <IndustryContent params={params} />
    </Suspense>
  );
}
