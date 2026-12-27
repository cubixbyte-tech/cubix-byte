import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { profiles, getSolutionLabel } from "@/content/solutions/profiles";
import { productDecisions } from "@/content/solutions/overview";
import { ProductPreview } from "./product-preview";

export function SolutionsHero() {
  return <section className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] [anchor-name:--ribbon-hero]">
    <div><Eyebrow>Solutions</Eyebrow><h1 className="typography-h1 mt-5 text-balance">See the product <span className="text-primary">before you build it.</span></h1><p className="typography-body-large mt-5 max-w-[44ch]">Explore the software platforms that connect everyday business work, from learning and bookings to enterprise operations and AI-assisted decisions.</p><div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="#solution-catalogue">Explore solutions <ArrowDown size={16}/></ButtonLink><ButtonLink href="/start-a-project" variant="outline">Discuss your product <ArrowUpRight size={16}/></ButtonLink></div></div>
    <div className={profiles[0].image ? "relative grid min-w-0 gap-3" : "relative grid gap-3 rounded-xl bg-surface-muted p-3 sm:p-6"}><ProductPreview profile={profiles[0]}/><div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><div className="rounded-lg bg-surface-inverse p-4 text-foreground-inverse"><div className="text-xs text-mineral">Connected workflows</div><div className="mt-3 grid grid-cols-3 items-center gap-2">{["Input","Review","Action"].map(x=><div key={x} className="rounded border border-accent/50 px-1 py-2 text-center text-[0.65rem]">{x}</div>)}</div></div><div className="rounded-lg border border-border bg-surface p-4"><div className="text-xs text-muted-foreground">Operational visibility</div><div className="mt-3 flex h-12 items-end gap-2">{[30,55,40,80,65,95].map((n,i)=><div key={i} className="flex-1 rounded-t bg-primary/70" style={{height:`${n}%`}}/>)}</div></div></div></div>
  </section>;
}
export function SolutionsCatalogue() {
  return <section id="solution-catalogue" className="scroll-mt-28">
    <div className="grid gap-4 md:grid-cols-2 md:items-end"><div><Eyebrow>Product catalogue</Eyebrow><h2 className="typography-h2 mt-4">Find the system you need.</h2></div><p className="typography-body max-w-[48ch]">Each solution starts with a different operational problem. Explore its capabilities, decision points and an example of the product experience.</p></div>
    <div className="mt-9 grid gap-x-8 gap-y-12 lg:grid-cols-2">{profiles.map(profile=><article key={profile.slug} className="min-w-0 border-t border-border-strong pt-5"><div className={profile.image ? "min-w-0" : "rounded-xl bg-surface-muted p-3 sm:p-5"}><ProductPreview profile={profile} compact/></div><h3 className="typography-h3 mt-5"><Link className="group inline-flex items-start gap-2 hover:text-primary" href={`/solutions/${profile.slug}`}>{getSolutionLabel(profile.slug)} <ArrowUpRight size={19} className="mt-1 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"/></Link></h3><p className="typography-body mt-3">{profile.intro}</p><Link href={`/solutions/${profile.slug}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline">Explore {profile.short.toLowerCase()} <ArrowUpRight size={14}/></Link></article>)}</div>
  </section>;
}
export function SolutionsDecisions() {
  return <section className="rounded-xl bg-surface-inverse p-6 text-foreground-inverse sm:p-10" data-surface="inverse"><Eyebrow light>Product discovery</Eyebrow><h2 className="typography-h2 mt-4 text-foreground-inverse">Before committing to a platform.</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{productDecisions.map(item=><div key={item.title} className="border-t border-accent/50 pt-4"><h3 className="typography-h4 text-foreground-inverse">{item.title}</h3><p className="typography-body mt-3 text-mineral">{item.description}</p></div>)}</div></section>;
}
