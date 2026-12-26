import { decisions, roadmap, deliverables, questions } from "@/content/services/details/it-consulting";
import { CapabilityModule } from "../modules/capability-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { UseCasesModule } from "../modules/use-cases-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { OptionComparison } from "./option-comparison";
import { Eyebrow } from "@/components/ui";

export function ConsultingPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <div id="capabilities" className="scroll-mt-28"><CapabilityModule {...decisions} /></div>
      <OptionComparison />
      <section id="roadmap" className="scroll-mt-28 rounded-xl bg-mineral p-6 sm:p-10">
        <Eyebrow>Decision roadmap</Eyebrow><h2 className="typography-h2 max-w-[26ch]">{roadmap.title}</h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.items.map(([name, body], i) => <li key={name} className="relative min-w-0 border-t border-primary pt-6"><span className="typography-label text-primary">0{i+1}</span><h3 className="typography-h4 mt-3">{name}</h3><p className="mt-3">{body}</p></li>)}
        </ol>
      </section>
      <UseCasesModule {...deliverables} />
      <RelatedWorkModule heading={["Move from decision", "to delivery."]} slugs={["custom-software-development", "software-modernization", "cloud-devops"]} />
      <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before committing", "to a direction."]} /></div>
    </div>
  );
}
