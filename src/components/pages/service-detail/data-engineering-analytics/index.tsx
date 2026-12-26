import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceProps } from "@/content/services/details";
import { decisions, governance, pipeline, questions } from "@/content/services/details/data-engineering-analytics";
import { ServiceDetailFaq } from "../modules/faq-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { SecurityModule } from "../modules/security-module";
import { UseCasesModule } from "../modules/use-cases-module";
import { WorkflowModule } from "../modules/workflow-module";
import { MetricTrace } from "./metric-trace";

export function AnalyticsPage({ service }: ServiceProps) {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <MetricTrace />
      <div id="capabilities" className="scroll-mt-28"><WorkflowModule kind="workflow" {...pipeline} /></div>
      <div>
        <UseCasesModule {...decisions} />
        <Link href={service.solution.href} className="mt-7 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          {service.solution.label}<ArrowUpRight size={18} aria-hidden />
        </Link>
      </div>
      <div id="ownership" className="scroll-mt-28"><SecurityModule {...governance} /></div>
      <RelatedWorkModule heading={["Put reliable data", "to work."]} slugs={["ai-machine-learning", "cloud-devops", "custom-software-development"]} />
      <div id="faq" className="scroll-mt-28">
        <ServiceDetailFaq items={questions} heading={["Planning your", "data platform."]} />
      </div>
    </div>
  );
}
