import { Eyebrow } from "@/components/ui";
import { ownership, roles, agreements, questions } from "@/content/services/details/dedicated-development-teams";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { UsersRound, Code2, Palette, Database, ArrowDown } from "lucide-react";

const icons = [UsersRound, Code2, Palette, Database];
export function DedicatedDevelopmentTeamsPage() {
  return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
    <section id="capabilities" className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-[1fr_1.3fr]">
      <div><Eyebrow>Delivery ownership</Eyebrow><h2 className="typography-h2">One workstream. A team aligned to it.</h2><p className="mt-4">Dedicated delivery fits a sustained product area with clear goals. Agree responsibilities before engineering begins, so progress is measurable and the team is not just additional headcount.</p></div>
      <ol className="rounded-xl bg-surface-inverse p-5 text-ivory sm:p-7" data-surface="inverse">{ownership.map(([title,body],i)=><li key={title}>{i>0&&<ArrowDown aria-hidden className="mx-auto my-2 size-5 text-jade"/>}<div className="rounded-lg border border-mineral/30 p-4"><h3 className="typography-h5 text-jade">{title}</h3><p className="mt-2 text-mineral">{body}</p></div></li>)}</ol>
    </section>
    <section id="team" className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-[1fr_1.4fr]"><div><Eyebrow>Team composition</Eyebrow><h2 className="typography-h2">Build the team around the backlog.</h2><p className="mt-4">These are example roles, not a claim of immediate availability. Select the combination against scope and existing team strengths.</p></div><div className="grid grid-cols-2 gap-3 rounded-xl bg-mineral p-4 sm:p-6">{roles.map(([title,body],i)=>{const Icon=icons[i];return <div className="min-w-0 rounded-lg bg-white p-4" key={title}><Icon aria-hidden className="size-7 text-primary"/><h3 className="mt-3 font-semibold">{title}</h3><p className="mt-2 text-sm">{body}</p></div>})}</div></section>
    <section id="onboarding" className="scroll-mt-28"><Eyebrow>Working agreements</Eyebrow><h2 className="typography-h2">Make onboarding a delivery decision.</h2><ol className="mt-8 grid gap-5 md:grid-cols-4">{agreements.map(([title,body],i)=><li key={title} className="border-t border-border-strong pt-5"><span className="typography-label text-primary">Step {i+1}</span><h3 className="typography-h5 mt-3">{title}</h3><p className="mt-3">{body}</p></li>)}</ol></section>
    <RelatedWorkModule heading={["Choose the right", "delivery model."]} slugs={["staff-augmentation","custom-software-development","software-quality-assurance"]}/>
    <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before forming", "a dedicated team."]}/></div>
  </div>;
}
