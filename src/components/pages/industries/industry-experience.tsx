import { IndustryCapabilities, IndustryContext, IndustryDetailHero, IndustryFaq, IndustryRelated } from "./industry-detail-parts";
import { FinanceDecision, RetailAvailability, TravelChange, TenantBoundary } from "./industry-exhibits";
import { EducationProgress, LogisticsDispatch, PropertyJourney, ScopeChange, MediaRights } from "./industry-static-exhibits";
import { IndustrySolutionScope, IndustryImplementation, IndustrySuccessCriteria } from "./industry-depth-sections";
import { IndustryProductConcept } from "./industry-product-concept";
import { industryDepth } from "@/content/industries/depth";
import type { IndustryProfile } from "@/content/industries/types";

const exhibits = { fintech: FinanceDecision, "retail-ecommerce": RetailAvailability, education: EducationProgress, "travel-hospitality": TravelChange, logistics: LogisticsDispatch, "real-estate": PropertyJourney, "technology-saas": TenantBoundary, "professional-services": ScopeChange, "media-entertainment": MediaRights } as const;

export function IndustryExperience({ profile }: { profile: IndustryProfile }) {
  // An industry chooses its emphasis and section order instead of inheriting
  // the Healthcare page layout. The shared elements are primitives within this module.
  const scenarioFirst = ["retail-ecommerce", "travel-hospitality", "technology-saas"].includes(profile.slug);
  const contextMode = ["education", "professional-services", "media-entertainment"].includes(profile.slug) ? "panel" : ["fintech", "logistics", "real-estate"].includes(profile.slug) ? "split" : "editorial";
  const capabilityMode = ["education", "travel-hospitality", "real-estate"].includes(profile.slug) ? "columns" : "split";
  const capabilitiesFirst = ["logistics", "media-entertainment"].includes(profile.slug);
  const depth = industryDepth[profile.slug];
  const conceptFirst = ["fintech", "retail-ecommerce", "technology-saas", "media-entertainment"].includes(profile.slug);
  const Exhibit = exhibits[profile.slug as keyof typeof exhibits];
  return <div className="flex flex-col gap-[var(--layout-section-spacing)]">
    <IndustryDetailHero profile={profile}/>
    {scenarioFirst && <Exhibit exhibit={profile.exhibit}/>}
    <IndustryContext profile={profile} mode={contextMode}/>
    {conceptFirst && <IndustryProductConcept concept={depth.concept}/>}
    <IndustrySolutionScope depth={depth}/>
    {!conceptFirst && <IndustryProductConcept concept={depth.concept}/>}
    {capabilitiesFirst && <IndustryCapabilities profile={profile} mode={capabilityMode}/>}
    {!scenarioFirst && <Exhibit exhibit={profile.exhibit}/>}
    {!capabilitiesFirst && <IndustryCapabilities profile={profile} mode={capabilityMode}/>}
    <IndustryImplementation depth={depth}/>
    <IndustrySuccessCriteria depth={depth}/>
    <IndustryRelated profile={profile}/>
    <IndustryFaq profile={profile} additional={depth.questions}/>
  </div>;
}
