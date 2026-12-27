import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import type { IndustryProfile } from "@/content/industries/types";

export function IndustryDetailHero({ profile }: { profile: IndustryProfile }) {
  return (
    <section className="[anchor-name:--ribbon-hero]">
      <Link href="/industries" className="typography-body-small inline-flex min-h-11 items-center gap-2 text-primary"><ArrowLeft size={16} aria-hidden="true" /> All industries</Link>
      <div className="mt-4 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <Eyebrow>{profile.label}</Eyebrow>
          <h1 className="typography-h1 mt-4 text-balance">{profile.headline} <span className="text-primary">{profile.accent}</span></h1>
          <p className="typography-body-large mt-5 text-muted-foreground">{profile.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="/start-a-project">Start a Project <ArrowUpRight size={16} aria-hidden="true" /></ButtonLink><ButtonLink href="/contact" variant="outline">Request a Private Consultation</ButtonLink></div>
        </div>
        <div className="min-w-0 overflow-hidden rounded-xl bg-surface-muted">
          <Image src={profile.image} alt={profile.alt} width={1200} height={800} sizes="(max-width: 1023px) 90vw, 50vw" preload className="aspect-[4/3] w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

export function IndustryContext({ profile, mode = "editorial" }: { profile: IndustryProfile; mode?: "editorial" | "panel" | "split" }) {
  return (
    <section className={mode === "panel" ? "rounded-xl bg-surface-muted p-6 sm:p-10" : ""}>
      <div className={mode === "split" ? "grid items-start gap-6 lg:grid-cols-[1fr_1fr]" : "max-w-[75ch]"}>
        <div><Eyebrow>The operating environment</Eyebrow><h2 className="typography-h2 mt-4 text-balance">{profile.contextTitle}</h2></div>
        <p className="typography-body-large mt-4 text-muted-foreground lg:mt-5">{profile.context}</p>
      </div>
      <div className={mode === "panel" ? "mt-8 grid gap-6 md:grid-cols-3" : "mt-8 grid border-y border-border-strong md:grid-cols-3 md:divide-x md:divide-border-strong"}>
        {profile.audiences.map((item) => <div key={item.title} className={mode === "panel" ? "border-t border-border-strong pt-5" : "border-b border-border p-5 last:border-b-0 md:border-b-0 md:p-6"}><h3 className="typography-h4">{item.title}</h3><p className="typography-body mt-3 text-muted-foreground">{item.description}</p></div>)}
      </div>
    </section>
  );
}

export function IndustryCapabilities({ profile, mode = "split" }: { profile: IndustryProfile; mode?: "split" | "columns" }) {
  return (
    <section className={mode === "split" ? "grid items-start gap-7 lg:grid-cols-[0.8fr_1.2fr]" : ""}>
      <div><Eyebrow>Engineering opportunities</Eyebrow><h2 className="typography-h2 mt-4 text-balance">Where technology can help.</h2></div>
      <div className={mode === "split" ? "divide-y divide-border-strong border-y border-border-strong" : "mt-7 grid gap-5 md:grid-cols-3"}>
        {profile.capabilities.map((item) => <div key={item.title} className={mode === "split" ? "py-6" : "border-t border-border-strong pt-6"}><h3 className="typography-h4">{item.title}</h3><p className="typography-body mt-3 text-muted-foreground">{item.description}</p></div>)}
      </div>
    </section>
  );
}

export function IndustryRelated({ profile }: { profile: IndustryProfile }) {
  return (
    <section className="grid gap-6 rounded-xl border border-border bg-surface-muted p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div><Eyebrow>Relevant capabilities</Eyebrow><h2 className="typography-h2 mt-4 text-balance">Choose your starting point.</h2></div>
      <ul className="divide-y divide-border-strong border-y border-border-strong">{profile.related.map((item) => <li key={item.href}><Link href={item.href} className="typography-body flex min-h-14 items-center justify-between gap-4 py-3 font-semibold hover:text-primary">{item.title}<ArrowUpRight size={16} className="shrink-0 text-primary" aria-hidden="true" /></Link></li>)}</ul>
    </section>
  );
}

export function IndustryFaq({ profile, additional = [] }: { profile: IndustryProfile; additional?: readonly { q: string; a: string }[] }) {
  return (
    <section className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr]">
      <div><Eyebrow>Frequently asked questions</Eyebrow><h2 className="typography-h2 mt-4">Before you start.</h2></div>
      <div className="divide-y divide-border-strong border-y border-border-strong">
        {[...profile.faq, ...additional].map((item) => <details key={item.q} className="group py-4"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 typography-body font-semibold">{item.q}<Plus size={18} className="shrink-0 text-primary group-open:rotate-45" aria-hidden="true" /></summary><p className="typography-body mt-2 pb-3 text-muted-foreground">{item.a}</p></details>)}
      </div>
    </section>
  );
}
