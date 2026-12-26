import { safeguards, evidence, response, questions } from "@/content/services/details/cybersecurity";
import { CapabilityModule } from "../modules/capability-module";
import { SecurityModule } from "../modules/security-module";
import { WorkflowModule } from "../modules/workflow-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { AccessReview } from "./access-review";

export function CybersecurityPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <div id="capabilities" className="scroll-mt-28"><CapabilityModule {...safeguards} /></div>
      <AccessReview />
      <div id="incident" className="scroll-mt-28"><WorkflowModule kind="response" {...response} /></div>
      <SecurityModule {...evidence} />
      <RelatedWorkModule heading={["Strengthen", "the connected systems."]} slugs={["cloud-devops", "software-quality-assurance", "it-consulting"]} />
      <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before starting", "a security review."]} /></div>
    </div>
  );
}
