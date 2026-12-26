import { Eyebrow } from "@/components/ui";
import { fits, integration, onboarding, questions } from "@/content/services/details/staff-augmentation";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { Braces, PanelsTopLeft, ShieldCheck, UsersRound, UserRoundPlus, FileCheck2 } from "lucide-react";

const fitIcons = [Braces, PanelsTopLeft, ShieldCheck];
const integrationIcons = [UsersRound, UserRoundPlus, FileCheck2];
export function StaffAugmentationPage() {
  return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
    <section id="capabilities" className="scroll-mt-28"><Eyebrow>Specialist fit</Eyebrow><h2 className="typography-h2 max-w-[25ch]">Start with the missing capability, not a job title.</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{fits.map(([title,body],i)=>{const Icon=fitIcons[i];return <article key={title} className="border-t border-border-strong pt-5"><Icon aria-hidden className="mb-4 size-8 text-primary"/><h3 className="typography-h4">{title}</h3><p className="mt-3">{body}</p></article>})}</div></section>
    <section id="integration" className="scroll-mt-28 rounded-xl bg-mineral p-5 sm:p-10"><Eyebrow>Embedded collaboration</Eyebrow><h2 className="typography-h2">Extend your team. Keep your delivery process.</h2><div className="mt-8 grid gap-3 md:grid-cols-3">{integration.map(([title,body],i)=>{const Icon=integrationIcons[i];return <article className={i===1?"rounded-xl bg-forest p-6 text-ivory":"rounded-xl border border-border-strong bg-white p-6"} key={title}><Icon aria-hidden className={i===1?"size-8 text-jade":"size-8 text-primary"}/><h3 className="typography-h4 mt-5">{title}</h3><p className="mt-3">{body}</p></article>})}</div><p className="mt-5 max-w-[65ch]">Illustrative ownership model; the client retains management of the workstream. For a separate owned workstream, consider a dedicated development team.</p></section>
    <section id="onboarding" className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_1.4fr]"><div><Eyebrow>Selection and handoff</Eyebrow><h2 className="typography-h2">Reduce the friction of joining a running team.</h2></div><ol>{onboarding.map(([title,body],i)=><li key={title} className="flex gap-4 border-t border-border-strong py-5"><span className="typography-label text-primary">0{i+1}</span><div><h3 className="typography-h5">{title}</h3><p className="mt-2">{body}</p></div></li>)}</ol></section>
    <RelatedWorkModule heading={["When the work needs", "a different model."]} slugs={["dedicated-development-teams","it-consulting","software-quality-assurance"]}/>
    <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before adding", "a specialist."]}/></div>
  </div>;
}
