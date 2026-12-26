import { SearchEngineOptimizationPage } from "./search-engine-optimization";
import { StaffAugmentationPage } from "./staff-augmentation";
import { TechnicalSupportPage } from "./it-technical-support";
import { CustomerSupportPage } from "./customer-support-outsourcing";
import { GoogleWorkspacePage } from "./google-workspace";
import { BusinessCommunicationPage } from "./business-communication-voip";
import { DigitalMarketingPage } from "./digital-marketing";
import { DedicatedDevelopmentTeamsPage } from "./dedicated-development-teams";
import { GameDevelopmentPage } from "./game-development";
import { BrandingPage } from "./branding-design";
import { UiUxDesignPage } from "./ui-ux-design";
import { CloudDevopsPage } from "./cloud-devops";
import { CybersecurityPage } from "./cybersecurity";
import { ConsultingPage } from "./it-consulting";
import { QualityAssurancePage } from "./software-quality-assurance";
import { AnalyticsPage } from "./data-engineering-analytics";
import { AutomationPage } from "./ai-agents-automation";
import { GenerativePage } from "./generative-ai";
import { MachineLearningPage } from "./ai-machine-learning";
import type { ComponentType } from "react";
import type { ServiceSlug } from "@/content/services/registry";
import { WebDevelopmentPage } from "./web-development/web-development-page";
import { MobileDevelopmentPage } from "./mobile-app-development/mobile-development-page";
import { SaasDevelopmentPage } from "./saas-development/saas-development-page";
import { EcommerceDevelopmentPage } from "./ecommerce-development/ecommerce-development-page";
import { SoftwareModernizationPage } from "./software-modernization/software-modernization-page";
import { CustomSoftwarePage } from "./custom-software-development/custom-software-page";
import type { ServiceModule, ServiceExperience, Pilot } from "@/content/services/types";
import type { ServiceProps } from "@/content/services/details";
import { ServiceDetailHero } from "./modules/service-detail-hero";
import { ServiceDetailProblem } from "./service-detail-problem";
import { ServiceDetailCapabilities } from "./service-detail-capabilities";
import { ServiceDetailProcess } from "./service-detail-process";
import { ServiceDetailUseCases } from "./service-detail-use-cases";
import { ServiceDetailTechnology } from "./service-detail-technology";
import { ServiceDetailFaq } from "./modules/faq-module";
import { ProblemModule } from "./modules/problem-module";
import { WorkflowModule } from "./modules/workflow-module";
import { CapabilityModule } from "./modules/capability-module";
import { ProcessModule } from "./modules/process-module";
import { UseCasesModule } from "./modules/use-cases-module";
import { ArchitectureModule } from "./modules/architecture-module";
import { ServiceDetailRelatedWork } from "./service-detail-related-work";
import { SecurityModule } from "./modules/security-module";
import { OutcomesModule } from "./modules/outcomes-module";

// Add bespoke compositions here only when their service-specific sections are
// ready. The generic pilot/draft paths are transitional, not a design mandate.
const bespokePages: Partial<Record<ServiceSlug, ComponentType<ServiceProps>>> = {
  "search-engine-optimization": SearchEngineOptimizationPage,
  "staff-augmentation": StaffAugmentationPage,
  "it-technical-support": TechnicalSupportPage,
  "customer-support-outsourcing": CustomerSupportPage,
  "google-workspace": GoogleWorkspacePage,
  "business-communication-voip": BusinessCommunicationPage,
  "digital-marketing": DigitalMarketingPage,
  "dedicated-development-teams": DedicatedDevelopmentTeamsPage,
  "game-development": GameDevelopmentPage,
  "branding-design": BrandingPage,
  "ui-ux-design": UiUxDesignPage,
  "cloud-devops": CloudDevopsPage,
  "cybersecurity": CybersecurityPage,
  "it-consulting": ConsultingPage,
  "software-quality-assurance": QualityAssurancePage,

  "ai-machine-learning": MachineLearningPage,
  "generative-ai": GenerativePage,
  "ai-agents-automation": AutomationPage,
  "data-engineering-analytics": AnalyticsPage,
  "custom-software-development": CustomSoftwarePage,
  "web-development": WebDevelopmentPage,
  "mobile-app-development": MobileDevelopmentPage,
  "saas-development": SaasDevelopmentPage,
  "ecommerce-development": EcommerceDevelopmentPage,
  "software-modernization": SoftwareModernizationPage,
};

function renderModule(block: ServiceModule) {
  switch (block.kind) {
    case "readiness":
    case "exposure":
      return <ProblemModule {...block} kind={block.kind} />;
    case "controls":
    case "response":
    case "workflow":
      return <WorkflowModule {...block} kind={block.kind} />;
    case "capabilities":
      return <CapabilityModule {...block} />;
    case "ownership":
    case "scenario":
      return <ProcessModule {...block} kind={block.kind} />;
    case "uses":
      return <UseCasesModule {...block} />;
    case "architecture":
      return <ArchitectureModule {...block} />;
    case "security":
      return <SecurityModule {...block} />;
    case "evaluation":
    case "risk":
      return <OutcomesModule {...block} kind={block.kind} />;
    case "faq":
      return <ServiceDetailFaq items={block.items} heading={block.heading} />;
  }
}
export function ServiceDetailPage({
  service,
  experience,
}: ServiceProps & { experience?: ServiceExperience | Pilot }) {
  const BespokePage = bespokePages[service.slug];
  const pilot = experience && "modules" in experience ? experience : undefined;
  return (
    <>
      {experience?.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": experience.structuredData,
              name: service.title,
              description: experience.metadata.description,
              url: new URL(service.href, "https://cubixbyte.com").href,
              provider: {
                "@type": "Organization",
                name: "CubixByte",
                url: "https://cubixbyte.com",
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <ServiceDetailHero service={service} pilot={experience} />
      {BespokePage ? (
        <BespokePage service={service} />
      ) : pilot ? (
        <div id="service-guide" className="grid scroll-mt-28 gap-16 lg:gap-24">
          {pilot.modules.map((block) => (
            <div
              key={block.kind}
              id={typeof pilot.heroVisual === "object" ? block.kind : undefined}
              className="min-w-0 scroll-mt-24"
            >
              {renderModule(block)}
            </div>
          ))}
        </div>
      ) : (
        <>
          <ServiceDetailProblem service={service} />
          <ServiceDetailCapabilities service={service} />
          <ServiceDetailProcess service={service} />
          <ServiceDetailUseCases service={service} />
          <ServiceDetailTechnology service={service} />
          <ServiceDetailRelatedWork service={service} />
          <ServiceDetailFaq items={service.faq} />
        </>
      )}
    </>
  );
}
