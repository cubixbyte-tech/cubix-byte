import type { Metadata } from "next";
import { AboutFinalCta } from "./_components/about-final-cta";
import { AboutHero } from "./_components/about-hero";
import { EngineeringStandardsSection } from "./_components/engineering-standards-section";
import { LeadershipSection } from "./_components/leadership-section";
import { LocationSection } from "./_components/location-section";
import { MissionSection } from "./_components/mission-section";
import { ValuesSection } from "./_components/values-section";

export const metadata: Metadata = {
  title: "About CubixByte",
  description:
    "Meet the principles behind CubixByte: useful software, careful engineering and a collaborative team based in Lahore and working globally.",
  openGraph: {
    title: "About CubixByte",
    description: "A thoughtful software partner for growing businesses.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <AboutHero />
      <MissionSection />
      <EngineeringStandardsSection />
      <ValuesSection />
      <LeadershipSection />
      <LocationSection />
      <AboutFinalCta />
    </main>
  );
}
