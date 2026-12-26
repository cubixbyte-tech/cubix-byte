import { applications, quality, questions, retrieval } from "@/content/services/details/generative-ai";
import { ArchitectureModule } from "../modules/architecture-module";
import { CapabilityModule } from "../modules/capability-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { SecurityModule } from "../modules/security-module";
import { SourceCheck } from "./source-check";

export function GenerativePage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <div id="capabilities" className="scroll-mt-28"><CapabilityModule {...applications} /></div>
      <SourceCheck />
      <div id="evaluation" className="scroll-mt-28"><SecurityModule {...quality} /></div>
      <ArchitectureModule {...retrieval} />
      <RelatedWorkModule heading={["Beyond the", "first answer."]} slugs={["ai-machine-learning", "ai-agents-automation", "data-engineering-analytics"]} />
      <div id="faq" className="scroll-mt-28">
        <ServiceDetailFaq items={questions} heading={["Choosing an", "assistant."]} />
      </div>
    </div>
  );
}
