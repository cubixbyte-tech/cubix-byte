import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import {
  CompanyGlobalPresence,
  CompanyHero,
  CompanyLeadership,
  CompanyMissionVision,
  CompanyPrinciples,
  CompanyProcess,
  CompanyStory,
} from "@/components/pages/company";
import { companyPageCta } from "@/content/company";
import { servicesArtwork } from "@/config/artwork";

const title = "About CubixByte";
const description =
  "Discover the story, principles and people behind CubixByte, a Pakistan-based technology company bringing software engineering, AI and business understanding together since 2023.";

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/company" },
  robots: { index: false, follow: false },
  description,
  openGraph: {
    title: `${title} | CubixByte`,
    description,
    url: "/company",
  },
};

export default function CompanyPage() {
  return (
    <PageShell artwork={servicesArtwork} cta={companyPageCta}>
      <CompanyHero />
      <CompanyStory />
      <CompanyMissionVision />
      <CompanyLeadership />
      <CompanyPrinciples />
      <CompanyGlobalPresence />
      <CompanyProcess />
    </PageShell>
  );
}
