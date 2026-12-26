import type { ServiceModule, Pilot } from "./service-detail-types";
import type { ServiceProps } from "./content";
import { ServiceDetailHero } from "./modules/service-detail-hero";
import { ServiceDetailProblem } from "./service-detail-problem";
import { ServiceDetailCapabilities } from "./service-detail-capabilities";
import { ServiceDetailProcess } from "./service-detail-process";
import { ServiceDetailUseCases } from "./service-detail-use-cases";
import { ServiceDetailTechnology } from "./service-detail-technology";
import { ServiceDetailRelatedWork } from "./service-detail-related-work";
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
    case "problem":
    case "readiness":
    case "exposure":
      return <ProblemModule {...block} kind={block.kind} />;
    case "controls":
    case "response":
    case "workflow":
      return <WorkflowModule {...block} kind={block.kind} />;
    case "capabilities":
      return <CapabilityModule {...block} />;
    case "process":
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
    case "related":
      return <RelatedWorkModule {...block} />;
    case "faq":
      return <ServiceDetailFaq items={block.items} />;
  }
}
export function ServiceDetailPage({
  service,
  pilot,
}: ServiceProps & { pilot?: Pilot }) {
  return (
    <>
      <ServiceDetailHero service={service} pilot={pilot} />
      {pilot ? (
        <div id="service-guide" className="grid scroll-mt-28 gap-16 lg:gap-24">
          {pilot.modules.map((block) => (
            <div key={block.kind} className="min-w-0">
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
