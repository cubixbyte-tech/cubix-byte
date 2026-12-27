import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import { IndustriesHero, IndustryDirectory, IndustryApproach, IndustryOpportunities } from "@/components/pages/industries";
import { industriesCta } from "@/content/industries/overview";
import { servicesArtwork } from "@/config/artwork";

const title = "Industries | Software Engineering & AI";
const description = "Explore how CubixByte approaches software and AI across ten business environments, from healthcare and finance to logistics, retail and digital products.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/industries" },
  robots: { index: false, follow: false },
  openGraph: { title, description, url: "/industries", images: ["/brand/social/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/brand/social/twitter-image.png"] },
};

export default function IndustriesPage() {
  return (
    <PageShell artwork={servicesArtwork} cta={industriesCta}>
      <div className="flex flex-col gap-[var(--layout-section-spacing)]">
        <IndustriesHero />
        <IndustryDirectory />
        <IndustryOpportunities />
        <IndustryApproach />
      </div>
    </PageShell>
  );
}
