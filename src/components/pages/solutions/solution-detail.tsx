import { FaqSection } from "@/components/shared/faq-section";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { getIndustryLinks, getServiceLinks, getSolutionLabel, type SolutionProfile } from "@/content/solutions/profiles";
import { ProductPreview } from "./product-preview";

function SolutionHero({profile}:{profile:SolutionProfile}) {
  return <section className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] [anchor-name:--ribbon-hero]"><div><Link href="/solutions" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><ArrowLeft size={16}/> All solutions</Link><Eyebrow>{getSolutionLabel(profile.slug)}</Eyebrow><h1 className="typography-h1 mt-4 text-balance">{profile.headline}</h1><p className="typography-body-large mt-5 max-w-[45ch]">{profile.intro}</p><div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="/start-a-project">Start a project <ArrowUpRight size={16}/></ButtonLink><ButtonLink href="#solution-capabilities" variant="outline">Explore capabilities <ArrowRight size={16}/></ButtonLink></div></div><div className={profile.image ? "min-w-0" : "rounded-xl bg-surface-muted p-3 sm:p-6"}><ProductPreview profile={profile}/></div></section>;
}
function Context({profile}:{profile:SolutionProfile}) {
  return <section className="grid gap-6 border-y border-border-strong py-8 md:grid-cols-[0.7fr_1.3fr]"><div><Eyebrow>Who it is for</Eyebrow><p className="typography-body mt-3 max-w-[35ch]">{profile.audience}</p></div><div><Eyebrow>The operational problem</Eyebrow><h2 className="typography-h3 mt-3 text-balance">{profile.challenge}</h2></div></section>;
}
function Capabilities({profile}:{profile:SolutionProfile}) {
  const workspace=profile.layout==="workspace";
  return <section id="solution-capabilities" className="scroll-mt-28"><div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr] md:items-end"><div><Eyebrow>Product capabilities</Eyebrow><h2 className="typography-h2 mt-3">{workspace?"A workspace built around the real work.":profile.layout==="architecture"?"The foundations behind the product.":"Every moment of the experience."}</h2></div><p className="typography-body max-w-[50ch]">These are possible product modules, not a fixed bundle. Scope depends on the users, systems and constraints discovered with your team.</p></div>
  <div className={`mt-8 ${workspace?"grid gap-4 md:grid-cols-2":profile.layout==="architecture"?"divide-y divide-border border-y border-border":"grid gap-5 sm:grid-cols-2 lg:grid-cols-3"}`}>{profile.modules.map((module,i)=><div key={module.title} className={workspace?`rounded-lg border border-border bg-surface p-5 sm:p-6 ${i===0?"md:col-span-2":""}`:profile.layout==="architecture"?"grid gap-3 py-6 md:grid-cols-[auto_0.75fr_1.25fr] md:items-start":"border-t border-primary/40 pt-5"}><span className="font-mono text-xs text-primary">{String(i+1).padStart(2,"0")}</span><h3 className="typography-h4 mt-2">{module.title}</h3><p className="typography-body mt-2">{module.description}</p></div>)}</div></section>;
}
function Journey({profile}:{profile:SolutionProfile}) {
  return <section className={profile.layout==="architecture"?"rounded-xl bg-surface-inverse p-6 text-foreground-inverse sm:p-10":"rounded-xl bg-surface-muted p-6 sm:p-10"} data-surface={profile.layout==="architecture"?"inverse":undefined}>
    <Eyebrow light={profile.layout==="architecture"}>Illustrative workflow</Eyebrow><h2 className={`typography-h2 mt-3 ${profile.layout==="architecture"?"text-foreground-inverse":""}`}>{profile.workflowTitle}</h2>
    <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{profile.stages.map((stage,i)=><li key={stage.title} className="min-w-0"><div className="flex items-center gap-3"><span className={`grid size-10 shrink-0 place-items-center rounded-full font-mono text-sm ${profile.layout==="architecture"?"border border-accent text-accent":"bg-primary text-primary-foreground"}`}>{i+1}</span>{i<3&&<span aria-hidden="true" className="h-px flex-1 bg-primary/50"/>}</div><h3 className={`typography-h4 mt-4 ${profile.layout==="architecture"?"text-foreground-inverse":""}`}>{stage.title}</h3><p className={`typography-body mt-2 ${profile.layout==="architecture"?"text-mineral":""}`}>{stage.detail}</p></li>)}</ol>
  </section>;
}
function Decisions({profile}:{profile:SolutionProfile}) {
  return <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><Eyebrow>Architecture & integration</Eyebrow><h2 className="typography-h2 mt-3">Decisions to make before implementation.</h2><p className="typography-body mt-4">We confirm system access, security boundaries, delivery priorities and the operating model during discovery. No integration is assumed to be available without verification.</p></div><div className="divide-y divide-border border-y border-border">{profile.decisions.map(item=><div key={item.title} className="py-5"><h3 className="typography-h4">{item.title}</h3><p className="typography-body mt-2">{item.description}</p></div>)}</div></section>;
}
function Measures({profile}:{profile:SolutionProfile}) {
  return <section className="border-y border-border-strong py-8"><Eyebrow>Acceptance & measurement</Eyebrow><h2 className="typography-h2 mt-3">Know whether the product is doing its job.</h2><div className="mt-7 grid gap-6 md:grid-cols-3">{profile.measures.map(item=><div key={item.title} className="flex items-start gap-3"><CheckCircle2 size={22} className="mt-1 shrink-0 text-primary"/><div><h3 className="typography-h4">{item.title}</h3><p className="typography-body mt-2">{item.description}</p></div></div>)}</div></section>;
}
function Related({profile}:{profile:SolutionProfile}) {
  return <section className="grid gap-8 md:grid-cols-2"><div><h2 className="typography-h3">Engineering behind the solution</h2><ul className="mt-4 divide-y divide-border border-y border-border">{getServiceLinks(profile).map(item=><li key={item.href}><Link href={item.href} className="flex items-center justify-between gap-3 py-4 font-semibold hover:text-primary">{item.label}<ArrowUpRight size={16} className="shrink-0 text-primary"/></Link></li>)}</ul></div><div><h2 className="typography-h3">Related business environments</h2><ul className="mt-4 divide-y divide-border border-y border-border">{getIndustryLinks(profile).map(item=><li key={item.href}><Link href={item.href} className="flex items-center justify-between gap-3 py-4 font-semibold hover:text-primary">{item.label}<ArrowUpRight size={16} className="shrink-0 text-primary"/></Link></li>)}</ul></div></section>;
}
function Questions({profile}:{profile:SolutionProfile}) {
  return <FaqSection className="gap-8 md:grid-cols-[0.75fr_1.25fr] lg:grid-cols-[0.75fr_1.25fr]" items={profile.faq} heading={<><Eyebrow>FAQ</Eyebrow><h2 className="typography-h2 mt-3">Before you build.</h2></>} />;
}
export function SolutionExperience({profile}:{profile:SolutionProfile}) {
  return <div className="flex flex-col gap-[var(--layout-section-spacing)]"><SolutionHero profile={profile}/><Context profile={profile}/>{profile.layout==="journey"&&<Journey profile={profile}/>}<Capabilities profile={profile}/>{profile.layout==="workspace"&&<Journey profile={profile}/>}<Decisions profile={profile}/>{profile.layout==="architecture"&&<Journey profile={profile}/>}<Measures profile={profile}/><Related profile={profile}/><Questions profile={profile}/></div>;
}
