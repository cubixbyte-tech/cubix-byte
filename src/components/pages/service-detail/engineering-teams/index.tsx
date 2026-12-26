import { Eyebrow } from "@/components/ui";
import { models, roles, agreements, questions } from "@/content/services/details/engineering-teams";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { UsersRound, Code2, Palette, Database } from "lucide-react";

const icons = [UsersRound, Code2, Palette, Database];
export function EngineeringTeamsPage() {
  return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
    <section id="capabilities" className="scroll-mt-28">
      <Eyebrow>Engagement comparison</Eyebrow><h2 className="typography-h2 max-w-[25ch]">Choose the model around the work.</h2>
      <p className="mt-4 max-w-[65ch]">Both models can extend your capacity. What changes is who directs the work and owns delivery.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-surface-inverse p-6 text-ivory" data-surface="inverse"><UsersRound aria-hidden className="size-9 text-jade" /><h3 className="typography-h4 mt-6">Dedicated development team</h3><p className="mt-3 text-mineral">A defined team with an agreed product workstream and review cadence.</p></div>
        <div className="rounded-xl border border-border-strong bg-mineral p-6"><Code2 aria-hidden className="size-9 text-primary" /><h3 className="typography-h4 mt-6">Staff augmentation</h3><p className="mt-3">Specialists embedded within the client’s existing planning and engineering workflow.</p></div>
      </div>
      <table className="mt-6 w-full table-fixed border-collapse text-left text-sm sm:text-base"><caption className="sr-only">Comparison of ownership and delivery models</caption><thead><tr className="border-b border-border-strong"><th scope="col" className="w-[25%] p-2">Decision</th><th scope="col" className="p-2">Dedicated team</th><th scope="col" className="p-2">Staff augmentation</th></tr></thead><tbody>{models.map(([label, team, staff]) => <tr key={label} className="border-b border-border"><th scope="row" className="break-words p-2 align-top font-semibold">{label}</th><td className="break-words p-2 align-top">{team}</td><td className="break-words p-2 align-top">{staff}</td></tr>)}</tbody></table>
    </section>
    <section id="team" className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-[1fr_1.4fr]"><div><Eyebrow>Team composition</Eyebrow><h2 className="typography-h2">Build the team around the backlog.</h2><p className="mt-4">These are example roles, not a claim of immediate availability. Select the combination against scope and existing team strengths.</p></div><div className="grid grid-cols-2 gap-3 rounded-xl bg-mineral p-4 sm:p-6">{roles.map(([title,body],i)=>{const Icon=icons[i];return <div className="min-w-0 rounded-lg bg-white p-4" key={title}><Icon aria-hidden className="size-7 text-primary"/><h3 className="mt-3 font-semibold">{title}</h3><p className="mt-2 text-sm">{body}</p></div>})}</div></section>
    <section id="onboarding" className="scroll-mt-28"><Eyebrow>Working agreements</Eyebrow><h2 className="typography-h2">Make onboarding a delivery decision.</h2><ol className="mt-8 grid gap-5 md:grid-cols-4">{agreements.map(([title,body],i)=><li key={title} className="border-t border-border-strong pt-5"><span className="typography-label text-primary">Step {i+1}</span><h3 className="typography-h5 mt-3">{title}</h3><p className="mt-3">{body}</p></li>)}</ol></section>
    <RelatedWorkModule heading={["The team", "and the work it owns."]} slugs={["custom-software-development","it-consulting","software-quality-assurance"]}/>
    <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before adding", "engineering capacity."]}/></div>
  </div>;
}
