import type { Metadata } from "next";
import { MobileShowcaseSection } from "./_components/mobile-showcase-section";
import { OperationsSection } from "./_components/operations-section";
import { PrinciplesSection } from "./_components/principles-section";
import { ShowcaseFinalCta } from "./_components/showcase-final-cta";
import { ShowcaseHero } from "./_components/showcase-hero";
import { UpcomingWorkSection } from "./_components/upcoming-work-section";

export const metadata: Metadata = {
  title: "NexusOps product walkthrough",
  description:
    "Explore the NexusOps concept: an operations workspace for requests, teams, useful AI assistance and clear access controls.",
  openGraph: {
    title: "NexusOps product walkthrough | CubixByte",
    description:
      "A closer look at an operations platform concept designed around real team workflows.",
    url: "/showcase",
  },
};

export default function ShowcasePage() {
  return (
    <main id="main-content">
      <ShowcaseHero />
      <OperationsSection />
      <PrinciplesSection />
      <MobileShowcaseSection />
      <UpcomingWorkSection />
      <ShowcaseFinalCta />
    </main>
  );
}
