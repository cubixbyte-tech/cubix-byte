import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { industryOpportunities } from "@/content/industries/overview";

export function IndustryOpportunities() {
  return <section>
    <div className="grid items-end gap-5 lg:grid-cols-[1fr_0.8fr]"><div><Eyebrow>Find the right opportunity</Eyebrow><h2 className="typography-h2 mt-4 text-balance">{industryOpportunities.title}</h2></div><p className="typography-body text-muted-foreground">{industryOpportunities.intro}</p></div>
    <div className="mt-8 grid gap-7 md:grid-cols-3">{industryOpportunities.paths.map(item=><article key={item.href} className="min-w-0"><div className="overflow-hidden rounded-lg bg-surface-muted"><Image src={item.image} alt={item.alt} width={1200} height={800} sizes="(max-width: 767px) 90vw, 30vw" className="aspect-[3/2] w-full object-cover"/></div><h3 className="typography-h4 mt-5 text-balance">{item.title}</h3><p className="typography-body mt-3 text-muted-foreground">{item.description}</p><Link href={item.href} className="typography-body-small mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">{item.label}<ArrowUpRight size={16} className="shrink-0" aria-hidden="true"/></Link></article>)}</div>
    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border-strong pt-5"><p className="typography-body-small max-w-[70ch] text-muted-foreground">{industryOpportunities.next}</p><Link href="/solutions" className="typography-body-small inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">Solutions <ArrowUpRight size={16} aria-hidden="true"/></Link><Link href="/services" className="typography-body-small inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">Services <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
  </section>;
}
