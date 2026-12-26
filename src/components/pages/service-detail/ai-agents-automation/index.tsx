import { approaches, questions, rollout, uses } from "@/content/services/details/ai-agents-automation";
import { CapabilityModule } from "../modules/capability-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { ProcessModule } from "../modules/process-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { UseCasesModule } from "../modules/use-cases-module";
import { ApprovalDemo } from "./approval-demo";

export function AutomationPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <div id="capabilities" className="scroll-mt-28"><CapabilityModule {...approaches} /></div>
      <ApprovalDemo />
      <UseCasesModule {...uses} />
      <div id="rollout" className="scroll-mt-28"><ProcessModule kind="ownership" {...rollout} /></div>
      <RelatedWorkModule heading={["Connect the tools", "behind the task."]} slugs={["generative-ai", "custom-software-development", "data-engineering-analytics"]} />
      <div id="faq" className="scroll-mt-28">
        <ServiceDetailFaq items={questions} heading={["Before connecting", "your tools."]} />
      </div>
    </div>
  );
}
