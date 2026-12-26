import { SelectedCollaborations } from "@/components/shared/selected-collaborations";
import { SoftwareApplications } from "./custom-software-development/software-applications";
import {
  SoftwareDelivery,
  SoftwareStack,
  SoftwareOwnership,
} from "./custom-software-development/software-decisions";
import { BusinessChallenge } from "./custom-software-development/business-challenge";
import { SoftwareCapabilities } from "./custom-software-development/software-capabilities";
import { SoftwareArchitecture } from "./custom-software-development/software-architecture";
import { DecisionExplorer } from "./custom-software-development/decision-explorer";
import { OrderWorkflow } from "./custom-software-development/order-workflow";
import type { ServiceModule, Pilot } from "./service-detail-types";
import type { ServiceProps } from "./content";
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
import { RelatedWorkModule } from "./modules/related-work-module";
import { SecurityModule } from "./modules/security-module";
import { OutcomesModule } from "./modules/outcomes-module";

function renderModule(block: ServiceModule) {
  switch (block.kind) {
    case "approach":
      return <DecisionExplorer />;
    case "simulation":
      return <OrderWorkflow />;
    case "problem":
      return <BusinessChallenge />;
    case "readiness":
    case "exposure":
      return <ProblemModule {...block} kind={block.kind} />;
    case "controls":
    case "response":
    case "workflow":
      return <WorkflowModule {...block} kind={block.kind} />;
    case "capabilities":
      if ("explorer" in block) return <SoftwareCapabilities />;
      return <CapabilityModule {...block} />;
    case "applications":
      return <SoftwareApplications />;
    case "process":
      return <SoftwareDelivery />;
    case "technology":
      return <SoftwareStack />;
    case "safeguards":
      return <SoftwareOwnership />;
    case "collaborations":
      return <SelectedCollaborations />;
    case "ownership":
    case "scenario":
      return <ProcessModule {...block} kind={block.kind} />;
    case "uses":
      return <UseCasesModule {...block} />;
    case "architecture":
      if ("explorer" in block) return <SoftwareArchitecture />;
      return <ArchitectureModule {...block} />;
    case "security":
      return <SecurityModule {...block} />;
    case "evaluation":
    case "risk":
      return <OutcomesModule {...block} kind={block.kind} />;
    case "related":
      return <RelatedWorkModule {...block} />;
    case "faq":
      return <ServiceDetailFaq items={block.items} heading={block.heading} />;
  }
}
export function ServiceDetailPage({
  service,
  pilot,
}: ServiceProps & { pilot?: Pilot }) {
  return (
    <>
      {pilot?.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": pilot.structuredData,
              name: service.title,
              description: pilot.metadata.description,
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
      <ServiceDetailHero service={service} pilot={pilot} />
      {pilot ? (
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
          {/* <ServiceDetailRelatedWork service={service} /> */}
          <ServiceDetailFaq items={service.faq} />
        </>
      )}
    </>
  );
}
