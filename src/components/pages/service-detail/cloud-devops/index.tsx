import { platform, operations, delivery, questions } from "@/content/services/details/cloud-devops";
import { CapabilityModule } from "../modules/capability-module";
import { ArchitectureModule } from "../modules/architecture-module";
import { UseCasesModule } from "../modules/use-cases-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { ReleaseSimulator } from "./release-simulator";

export function CloudDevopsPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <div id="capabilities" className="scroll-mt-28"><CapabilityModule {...platform} /></div>
      <ReleaseSimulator />
      <div id="operations" className="scroll-mt-28"><ArchitectureModule {...operations} /></div>
      <UseCasesModule {...delivery} />
      <RelatedWorkModule heading={["Build confidence", "across the platform."]} slugs={["software-quality-assurance", "cybersecurity", "software-modernization"]} />
      <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before changing", "your delivery path."]} /></div>
    </div>
  );
}
