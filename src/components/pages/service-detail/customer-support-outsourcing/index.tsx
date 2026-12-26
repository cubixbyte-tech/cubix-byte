import { Eyebrow } from "@/components/ui";
import { supportScope, handoff, quality, questions } from "@/content/services/details/customer-support-outsourcing";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { MessageCircle, Headphones, Truck, CheckCircle2 } from "lucide-react";
const icons=[MessageCircle,Headphones,Truck,CheckCircle2];
export function CustomerSupportPage(){
 return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
  <section id="capabilities" className="scroll-mt-28"><Eyebrow>Support scope</Eyebrow><h2 className="typography-h2">Define what the team can resolve.</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{supportScope.map(([title,body])=><article key={title} className="border-t border-border-strong pt-5"><h3 className="typography-h4">{title}</h3><p className="mt-3">{body}</p></article>)}</div><p className="mt-6 max-w-[65ch] text-muted-foreground">Coverage hours, languages, channels, staffing and service targets must be agreed before an engagement.</p></section>
  <section id="handoff" className="grid scroll-mt-28 items-start gap-8 rounded-xl bg-mineral p-5 sm:p-10 lg:grid-cols-[.8fr_1.2fr]"><div><Eyebrow>Illustrative customer request</Eyebrow><h2 className="typography-h2">A conversation that keeps its context.</h2><p className="mt-4">A late delivery involves more than a polite message. Here is how the original case can stay intact while two teams work toward a resolution.</p></div><ol className="space-y-4">{handoff.map(([speaker,message],i)=>{const Icon=icons[i];return <li key={speaker+message} className={"flex gap-3 "+(i%2?"sm:ml-8":"sm:mr-8")}><Icon aria-hidden className="mt-3 size-6 shrink-0 text-primary"/><div className={"min-w-0 rounded-xl p-4 "+(i%2?"bg-white":"bg-forest text-ivory")}><h3 className="text-sm font-semibold">{speaker}</h3><p className="mt-2">{message}</p></div></li>})}</ol></section>
  <section id="quality" className="scroll-mt-28"><Eyebrow>Quality and reporting</Eyebrow><h2 className="typography-h2">Review the work, not merely the queue.</h2><dl className="mt-8 grid gap-6 sm:grid-cols-2">{quality.map(([title,body])=><div key={title} className="flex gap-3 border-t border-border-strong pt-5"><CheckCircle2 aria-hidden className="size-6 shrink-0 text-primary"/><div><dt className="typography-h5">{title}</dt><dd className="mt-2">{body}</dd></div></div>)}</dl></section>
  <RelatedWorkModule heading={["Support that works", "with the rest of the business."]} slugs={["business-communication-voip","it-technical-support","ai-agents-automation"]}/>
  <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before outsourcing", "customer support."]}/></div>
 </div>;
}
