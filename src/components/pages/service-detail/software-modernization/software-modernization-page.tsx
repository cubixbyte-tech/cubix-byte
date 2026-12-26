import Link from "next/link";
import { ArrowUpRight, CheckCircle2, GitBranch, Server, Repeat2, ShieldCheck } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { modernizationSignals, modernizationOptions, migrationEvidence, modernizationFaq } from "@/content/services/details/software-modernization";
import { getServicePage } from "@/content/services/details";
import { ServiceDetailFaq } from "../modules/faq-module";
import { MigrationPreview } from "./migration-preview";

const optionIcons=[ShieldCheck,GitBranch,Server,Repeat2];
export function SoftwareModernizationPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <section className="grid items-start gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div><Eyebrow>When to intervene</Eyebrow><h2 className="typography-h2">The problem is not necessarily <span className="text-primary">the age of the software.</span></h2><p className="typography-body mt-4 text-muted-foreground">It is the way the system restricts the next useful change. Assess the impact before choosing a technology.</p></div>
        <div className="divide-y divide-border-strong border-y border-border-strong">{modernizationSignals.map(([title,detail])=><article key={title} className="py-5"><h3 className="typography-h4">{title}</h3><p className="typography-body mt-2 text-muted-foreground">{detail}</p></article>)}</div>
      </section>
      <section id="capabilities" className="scroll-mt-24">
        <Eyebrow>Modernization choices</Eyebrow><h2 className="typography-h2 mb-7">Four decisions. A rewrite is only one of them.</h2>
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <div aria-hidden="true" className="hidden grid-cols-[.75fr_1.2fr_1.4fr] gap-5 bg-mineral p-5 font-semibold md:grid"><span>Approach</span><span>When it fits</span><span>What changes</span></div>
          {modernizationOptions.map((option,i)=>{const Icon=optionIcons[i];return <article key={option.name} className="grid gap-4 border-b border-border p-5 last:border-0 md:grid-cols-[.75fr_1.2fr_1.4fr] md:gap-5"><h3 className="typography-h4 flex items-center gap-3"><Icon className="size-6 shrink-0 text-primary" aria-hidden />{option.name}</h3><p className="typography-body"><span className="mb-1 block text-xs font-semibold text-primary md:hidden">When it fits</span>{option.fit}</p><p className="typography-body text-muted-foreground"><span className="mb-1 block text-xs font-semibold text-primary md:hidden">What changes</span>{option.change}</p></article>;})}
        </div>
      </section>
      <MigrationPreview />
      <section id="migration" data-surface="inverse" className="relative isolate grid scroll-mt-24 gap-8 py-12 text-ivory before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse lg:grid-cols-[.8fr_1.2fr] lg:py-16">
        <div><Eyebrow light>Risk-controlled delivery</Eyebrow><h2 className="typography-h2">Progress needs <span className="text-jade">evidence.</span></h2><p className="typography-body mt-5 text-mineral">A safe transition requires agreement on what stays correct, how the new behavior is measured, and who can stop the release.</p></div>
        <ul className="grid gap-4">{migrationEvidence.map(([title,detail])=><li key={title} className="flex gap-4 border-t border-mineral/30 pt-4"><CheckCircle2 className="mt-1 size-6 shrink-0 text-jade" aria-hidden /><div><h3 className="typography-h4">{title}</h3><p className="typography-body mt-2 text-mineral">{detail}</p></div></li>)}</ul>
      </section>
      <section className="grid gap-7 lg:grid-cols-[1fr_1fr]">
        <div><Eyebrow>Continuity</Eyebrow><h2 className="typography-h2">Keep business knowledge in the system.</h2><p className="typography-body mt-4 text-muted-foreground">Plan a migration with the people who know the exceptions: the records that cannot be lost, the reports that must agree, and the integrations that still depend on an old interface.</p></div>
        <div className="rounded-xl border border-border bg-white p-6"><p className="typography-label text-primary">Illustrative acceptance</p><h3 className="typography-h4 mt-3">An invoice is still the same invoice.</h3><p className="typography-body mt-3">Compare tax rounding, discounts, duplicate inputs and historical records with the agreed expected results. Make unexplained differences a release blocker, not an afterthought.</p></div>
      </section>
      <section id="related" className="grid scroll-mt-24 gap-6 lg:grid-cols-2"><h2 className="typography-h3">Support the next system boundary.</h2><div>{["custom-software-development","cloud-devops","software-quality-assurance"].map(slug=>getServicePage(slug)).filter(v=>v!==undefined).map(v=><Link key={v.slug} href={v.href} className="flex items-center justify-between gap-4 border-t border-border-strong py-4 font-semibold hover:text-primary">{v.title}<ArrowUpRight size={18} className="shrink-0 text-primary" aria-hidden /></Link>)}</div></section>
      <div id="faq" className="scroll-mt-24"><ServiceDetailFaq items={modernizationFaq} heading={["Modernization", "questions."]}/></div>
    </div>
  );
}
