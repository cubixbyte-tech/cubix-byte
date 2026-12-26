import { coverage, deliveryEvidence, questions } from "@/content/services/details/software-quality-assurance";
import { CapabilityModule } from "../modules/capability-module";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { Eyebrow } from "@/components/ui";
import { ReleaseGate } from "./release-gate";
import { FileSearch, ClipboardCheck, ListChecks, FileCheck2 } from "lucide-react";

const icons = [FileSearch, ClipboardCheck, ListChecks, FileCheck2];

export function QualityAssurancePage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <div id="capabilities" className="scroll-mt-28"><CapabilityModule {...coverage} /></div>
      <ReleaseGate />
      <section id="evidence" className="scroll-mt-28 rounded-xl bg-mineral p-6 sm:p-10">
        <Eyebrow>Delivery evidence</Eyebrow><h2 className="typography-h2 max-w-[25ch]">{deliveryEvidence.title}</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {deliveryEvidence.items.map(([name, body], i) => { const Icon = icons[i]; return <div key={name} className="flex gap-4 border-t border-border-strong py-6"><Icon aria-hidden className="size-8 shrink-0 text-primary" /><div><dt className="typography-h5">{name}</dt><dd className="mt-2">{body}</dd></div></div>; })}
        </dl>
      </section>
      <RelatedWorkModule heading={["Quality belongs", "in the delivery system."]} slugs={["cloud-devops", "custom-software-development", "cybersecurity"]} />
      <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before planning", "your test coverage."]} /></div>
    </div>
  );
}
