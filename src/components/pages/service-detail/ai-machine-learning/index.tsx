import { decisions, production, questions, readiness } from "@/content/services/details/ai-machine-learning";
import { ServiceDetailFaq } from "../modules/faq-module";
import { OutcomesModule } from "../modules/outcomes-module";
import { ProblemModule } from "../modules/problem-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { UseCasesModule } from "../modules/use-cases-module";
import { ForecastTrial } from "./forecast-trial";

export function MachineLearningPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <div id="capabilities" className="scroll-mt-28"><UseCasesModule {...decisions} /></div>
      <ForecastTrial />
      <div id="readiness" className="scroll-mt-28"><ProblemModule kind="readiness" {...readiness} /></div>
      <OutcomesModule kind="evaluation" {...production} />
      <RelatedWorkModule heading={["Other ways to use", "your data."]} slugs={["data-engineering-analytics", "generative-ai", "ai-agents-automation"]} />
      <div id="faq" className="scroll-mt-28">
        <ServiceDetailFaq items={questions} heading={["Before training", "a model."]} />
      </div>
    </div>
  );
}
