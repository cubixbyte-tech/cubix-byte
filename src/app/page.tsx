import { CaseStudySection } from "./_components/case-study-section";
import { EstimatorSection } from "./_components/estimator-section";
import { FaqSection } from "./_components/faq-section";
import { FinalCta } from "./_components/final-cta";
import { HomeHero } from "./_components/home-hero";
import { LifecycleSection } from "./_components/lifecycle-section";
import { ProblemSection } from "./_components/problem-section";
import { ServicesPreview } from "./_components/services-preview";
import { SprintSection } from "./_components/sprint-section";

export default function Home() {
  return (
    <main className="home-page" id="main-content">
      <HomeHero />
      <ProblemSection />
      <ServicesPreview />
      <LifecycleSection />
      <CaseStudySection />
      <SprintSection />
      <EstimatorSection />
      <FaqSection />
      <FinalCta />
    </main>
  );
}
