import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";
import { healthcare } from "@/content/industries/healthcare";
import { industryDepth } from "@/content/industries/depth";
import { IndustrySolutionScope, IndustryImplementation, IndustrySuccessCriteria } from "../industry-depth-sections";
import { IndustryProductConcept } from "../industry-product-concept";
import { HealthcareHandoff } from "./healthcare-handoff";

export function HealthcareExperience() {
  const depth = industryDepth.healthcare;
  return (
    <div className="flex flex-col gap-[var(--layout-section-spacing)]">
      <section className="[anchor-name:--ribbon-hero]">
        <Link href="/industries" className="typography-body-small inline-flex min-h-11 items-center gap-2 text-primary"><ArrowLeft size={16} aria-hidden="true" /> All industries</Link>
        <div className="mt-4 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <Eyebrow>Healthcare · Digital care operations</Eyebrow>
            <h1 className="typography-h1 mt-4 text-balance">More connected care. <span className="text-primary">Less coordination friction.</span></h1>
            <p className="typography-body-large mt-5 text-muted-foreground">Build software around how patients, coordinators and care teams move through the day, with clear responsibilities and understandable information boundaries.</p>
            <div className="mt-7 flex flex-wrap gap-3"><ButtonLink href="/start-a-project">Start a Project <ArrowUpRight size={16} aria-hidden="true" /></ButtonLink><ButtonLink href="/contact" variant="outline">Request a Private Consultation</ButtonLink></div>
          </div>
          <div className="min-w-0 overflow-hidden rounded-xl bg-surface-muted">
            <Image src="/industries/healthcare.webp" alt="Two healthcare professionals coordinating appointments at a reception workstation" width={1200} height={800} sizes="(max-width: 1023px) 90vw, 50vw" preload className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
      </section>
      <section>
        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div><Eyebrow>The environment</Eyebrow><h2 className="typography-h2 mt-4 text-balance">Care does not stop at the first screen.</h2></div>
          <p className="typography-body-large text-muted-foreground">An appointment is only the start of the work. A patient may need a confirmation, staff may need to resolve a scheduling conflict, and someone must own the follow-up. We start by mapping the moment those responsibilities change hands.</p>
        </div>
        <div className="mt-9 grid border-y border-border-strong md:grid-cols-3 md:divide-x md:divide-border-strong">
          {healthcare.audiences.map((item) => <div key={item.title} className="border-b border-border p-5 last:border-b-0 md:border-b-0 md:p-7"><h3 className="typography-h4">{item.title}</h3><p className="typography-body mt-3 text-muted-foreground">{item.description}</p></div>)}
        </div>
      </section>
      <IndustrySolutionScope depth={depth}/>
      <HealthcareHandoff />
      <IndustryProductConcept concept={depth.concept}/>
      <section className="grid items-start gap-7 lg:grid-cols-[0.85fr_1.15fr]">
        <div><Eyebrow>Design boundaries</Eyebrow><h2 className="typography-h2 mt-4 text-balance">Connect carefully. Keep responsibility clear.</h2><p className="typography-body mt-4 text-muted-foreground">A system must fit the care environment. We establish requirements and boundaries with the responsible stakeholders rather than assuming one universal design.</p></div>
        <div className="divide-y divide-border-strong border-y border-border-strong">
          {healthcare.boundaries.map((item) => <div key={item.title} className="py-6"><h3 className="typography-h4">{item.title}</h3><p className="typography-body mt-2 text-muted-foreground">{item.description}</p></div>)}
        </div>
      </section>
      <IndustryImplementation depth={depth}/>
      <IndustrySuccessCriteria depth={depth}/>
      <section className="rounded-xl border border-border bg-surface-muted p-6 sm:p-10">
        <Eyebrow>Relevant capabilities</Eyebrow><h2 className="typography-h2 mt-4">Choose a practical place to start.</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">{healthcare.related.map((item) => <li key={item.href} className="border-t border-border-strong pt-5"><Link href={item.href} className="typography-h4 inline-flex items-center gap-2 hover:text-primary">{item.title}<ArrowUpRight size={16} className="shrink-0 text-primary" aria-hidden="true" /></Link><p className="typography-body-small mt-2 text-muted-foreground">{item.description}</p></li>)}</ul>
      </section>
      <section className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr]">
        <div><Eyebrow>Frequently asked questions</Eyebrow><h2 className="typography-h2 mt-4">Before you start.</h2></div>
        <div className="divide-y divide-border-strong border-y border-border-strong">
          {[...healthcare.faq, ...depth.questions].map((item) => <details key={item.q} className="group py-4"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 typography-body font-semibold">{item.q}<Plus size={18} className="shrink-0 text-primary group-open:rotate-45" aria-hidden="true" /></summary><p className="typography-body mt-2 pb-3 text-muted-foreground">{item.a}</p></details>)}
        </div>
      </section>
    </div>
  );
}
