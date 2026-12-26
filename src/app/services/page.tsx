import type { Metadata } from "next";
import { SelectedCollaborations } from "@/components/shared/selected-collaborations";
import { servicesArtwork } from "@/config/artwork";
import { PageShell } from "@/components/shared/page-shell";
import {
  ServicesHero,
  ServicesStartingPoints,
  ServicesCapabilityMap,
  ServicesEngagementModels,
  ServicesPlatforms,
  ServicesProcess,
  ServicesFaq,
} from "@/components/pages/services";
import { finalCta } from "@/content/services/overview";
import { services } from "@/content/services/registry";

const title = "Software Engineering & AI Services";
const description =
  `Choose a starting point for software development, AI, cloud, design, digital growth or business support. Explore ${services.length} CubixByte service offerings.`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  robots: { index: false, follow: false },
  openGraph: {
    title: title + " | CubixByte",
    description,
    url: "/services",
    images: ["/brand/social/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/brand/social/twitter-image.png"],
  },
};
export default function ServicesPage() {
  return (
    <PageShell artwork={servicesArtwork} cta={finalCta}>
      <ServicesHero />
      <ServicesStartingPoints />
      <ServicesCapabilityMap />
      <ServicesEngagementModels />
      <ServicesPlatforms />
      <SelectedCollaborations />
      <ServicesProcess />
      <ServicesFaq />
    </PageShell>
  );
}
