import { Eyebrow } from "@/components/ui";
import { scope, resolution, questions } from "@/content/services/details/it-technical-support";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { IncidentTriage } from "./incident-triage";
import { KeyRound, Monitor, Headphones, ArrowUpRight } from "lucide-react";
const icons=[KeyRound,Monitor,Headphones,ArrowUpRight];
export function TechnicalSupportPage(){
 return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24"><IncidentTriage/>
  <section id="scope" className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_1.4fr]"><div><Eyebrow>Support boundaries</Eyebrow><h2 className="typography-h2">Fix what is authorized. Escalate what is not.</h2><p className="mt-4">Agree systems, permissions, coverage and vendor responsibilities first. Technical support must never rely on shared passwords or unauthorized changes.</p></div><dl>{scope.map(([title,body],i)=>{const Icon=icons[i];return <div key={title} className="flex gap-4 border-t border-border-strong py-5"><Icon aria-hidden className="size-7 shrink-0 text-primary"/><div><dt className="typography-h5">{title}</dt><dd className="mt-2">{body}</dd></div></div>})}</dl></section>
  <section id="resolution" className="scroll-mt-28 rounded-xl bg-surface-inverse p-6 text-ivory sm:p-10" data-surface="inverse"><Eyebrow light>Resolution and reporting</Eyebrow><h2 className="typography-h2">Restore the service, preserve the evidence.</h2><ol className="mt-8 grid gap-5 md:grid-cols-4">{resolution.map(([title,body],i)=><li key={title} className="border-t border-mineral/30 pt-5"><span className="typography-label text-jade">Step {i+1}</span><h3 className="typography-h5 mt-3">{title}</h3><p className="mt-3 text-mineral">{body}</p></li>)}</ol></section>
  <RelatedWorkModule heading={["Connect troubleshooting", "to the right expertise."]} slugs={["google-workspace","cloud-devops","software-quality-assurance"]}/>
  <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before planning", "technical support."]}/></div>
 </div>;
}
