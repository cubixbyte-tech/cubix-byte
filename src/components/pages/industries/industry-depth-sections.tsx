import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "@/components/ui";
import type { IndustryDepth } from "@/content/industries/depth";

export function IndustrySolutionScope({ depth }: { depth: IndustryDepth }) {
  const stacked = ["calendar","dispatch","property","project"].includes(depth.concept.style);
  return <section id="what-we-build" className="scroll-mt-28">
    <div className="grid items-end gap-5 lg:grid-cols-[1fr_0.8fr]"><div><Eyebrow>What we can build</Eyebrow><h2 className="typography-h2 mt-4 text-balance">{depth.title}</h2></div><p className="typography-body text-muted-foreground">{depth.intro}</p></div>
    <div className={stacked?"mt-8 divide-y divide-border-strong border-y border-border-strong":"mt-8 grid gap-x-8 gap-y-7 md:grid-cols-2"}>
      {depth.solutions.map(item=><article key={item.name} className={stacked?"grid gap-3 py-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8":"border-t border-border-strong pt-5"}>
        <h3 className="typography-h4 text-balance">{item.name}</h3><div><p className="typography-body text-muted-foreground">{item.description}</p><p className="typography-body-small mt-3"><span className="font-semibold text-primary">Connects to: </span>{item.connects}</p></div></article>)}
    </div>
  </section>;
}

export function IndustryImplementation({ depth }: { depth: IndustryDepth }) {
  return <section className="grid gap-8 lg:grid-cols-[0.76fr_1.24fr]">
    <div><Eyebrow>Engineering considerations</Eyebrow><h2 className="typography-h2 mt-4 text-balance">{depth.decisionsTitle}</h2><Link href="/services/custom-software-development" className="typography-body-small mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">Explore engineering delivery <ArrowUpRight size={16} aria-hidden="true"/></Link></div>
    <ol className="divide-y divide-border-strong border-y border-border-strong">{depth.decisions.map((decision,i)=><li key={decision.name} className="grid grid-cols-[2rem_1fr] gap-4 py-5"><span className="flex size-8 items-center justify-center rounded-full bg-surface-muted typography-label text-primary">{String(i+1).padStart(2,"0")}</span><div><h3 className="typography-h4">{decision.name}</h3><p className="typography-body mt-2 text-muted-foreground">{decision.description}</p></div></li>)}</ol>
  </section>;
}

export function IndustrySuccessCriteria({ depth }: { depth: IndustryDepth }) {
  return <section className="rounded-xl border border-border bg-surface-muted p-6 sm:p-10">
    <div className="grid gap-4 lg:grid-cols-[1fr_0.65fr]"><div><Eyebrow>What to measure</Eyebrow><h2 className="typography-h2 mt-4 text-balance">{depth.measure.title}</h2></div><p className="typography-body text-muted-foreground">Choose the indicators during discovery and establish a baseline before release. These are proposed measures, not claimed client results.</p></div>
    <div className="mt-8 grid gap-6 md:grid-cols-3">{depth.measure.metrics.map(metric=><div key={metric.name} className="border-t border-border-strong pt-5"><CheckCircle2 size={23} className="text-primary" aria-hidden="true"/><h3 className="typography-h4 mt-4">{metric.name}</h3><p className="typography-body-small mt-2 text-muted-foreground">{metric.description}</p></div>)}</div>
  </section>;
}
