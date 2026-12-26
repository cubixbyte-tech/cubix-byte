import { Eyebrow } from "@/components/ui";
import { designScopes, handoff, questions } from "@/content/services/details/ui-ux-design";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { JourneyPrototype } from "./journey-prototype";

export function UiUxDesignPage() {
  return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
    <section id="capabilities" className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_1.4fr]">
      <div><Eyebrow>Product design</Eyebrow><h2 className="typography-h2 max-w-[17ch]">Design for the product you have, and the one you need.</h2></div>
      <dl>{designScopes.map(([title, body]) => <div key={title} className="border-t border-border-strong py-5"><dt className="typography-h5">{title}</dt><dd className="mt-2 max-w-[60ch] text-muted-foreground">{body}</dd></div>)}</dl>
    </section>
    <JourneyPrototype />
    <section id="handoff" className="scroll-mt-28"><Eyebrow>From research to implementation</Eyebrow><h2 className="typography-h2 max-w-[25ch]">Give engineering more than a picture.</h2>
      <ol className="mt-8 grid gap-x-8 md:grid-cols-2">{handoff.map(([title, body, output]) => <li key={title} className="border-t border-border-strong py-6"><h3 className="typography-h4">{title}</h3><p className="mt-3">{body}</p><p className="mt-4 border-l-2 border-primary pl-3 text-sm font-semibold">{output}</p></li>)}</ol>
      <div className="mt-6 rounded-xl bg-surface-inverse p-6 text-ivory sm:p-9" data-surface="inverse"><h3 className="typography-h4">Design the states between success and failure.</h3><div className="mt-6 grid gap-3 sm:grid-cols-3">{[["Loading", "Fetching availability…"], ["Empty", "No slots left. Try another day."], ["Recovery", "Your selection expired. Choose a new time."]].map(([label, example]) => <div key={label} className="rounded-md border border-mineral/30 p-4"><span className="typography-label text-jade">{label}</span><p className="mt-2 text-mineral">{example}</p></div>)}</div></div>
    </section>
    <RelatedWorkModule heading={["From interaction", "to implementation."]} slugs={["web-development", "mobile-app-development", "software-quality-assurance"]} />
    <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Questions about", "product design."]} /></div>
  </div>;
}
