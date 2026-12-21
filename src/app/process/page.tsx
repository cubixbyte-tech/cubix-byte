import type { Metadata } from "next";
import { BlueprintSprintSection } from "./_components/blueprint-sprint-section";
import { CommunicationSection } from "./_components/communication-section";
import { DeliveryTimelineSection } from "./_components/delivery-timeline-section";
import { ProcessFinalCta } from "./_components/process-final-cta";
import { ProcessHero } from "./_components/process-hero";

export const metadata: Metadata = {
  title: "Our software delivery process",
  description:
    "A clear, collaborative way to plan, build, launch and improve software—with weekly demos and regular updates throughout.",
  openGraph: {
    title: "Our software delivery process | CubixByte",
    description:
      "Know what we’re solving, what comes next and how we’ll measure progress.",
    url: "/process",
  },
};

export default function ProcessPage() {
  return (
    <main id="main-content">
      <ProcessHero />
      <DeliveryTimelineSection />
      <CommunicationSection />
      <BlueprintSprintSection />
      <ProcessFinalCta />
    </main>
  );
}
