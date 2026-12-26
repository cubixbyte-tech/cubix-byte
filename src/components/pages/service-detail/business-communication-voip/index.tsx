import { Eyebrow } from "@/components/ui";
import { platforms, cutover, questions } from "@/content/services/details/business-communication-voip";
import { CallRouting } from "./call-routing";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
export function BusinessCommunicationPage(){
 return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24"><CallRouting/>
  <section id="platforms" className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_1.5fr]"><div><Eyebrow>Platform selection</Eyebrow><h2 className="typography-h2">Pick the system around the calling needs.</h2><p className="mt-4">These are independent providers to evaluate, not endorsements or partnership claims. Confirm plan, region, numbers and features directly.</p></div><dl>{platforms.map(([title,body])=><div key={title} className="border-t border-border-strong py-5"><dt className="typography-h4">{title}</dt><dd className="mt-2 text-muted-foreground">{body}</dd></div>)}</dl></section>
  <section id="cutover" className="scroll-mt-28 rounded-xl bg-mineral p-5 sm:p-10"><Eyebrow>Migration and setup</Eyebrow><h2 className="typography-h2">Do not move a live number before testing the route.</h2><ol className="mt-8 grid gap-5 md:grid-cols-4">{cutover.map(([stage,body])=><li key={stage} className="border-t-2 border-primary pt-4"><h3 className="typography-h5">{stage}</h3><p className="mt-3">{body}</p></li>)}</ol></section>
  <RelatedWorkModule heading={["Connect calling", "to daily operations."]} slugs={["google-workspace","customer-support-outsourcing","it-technical-support"]}/>
  <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before changing", "your phone system."]}/></div>
 </div>;
}
