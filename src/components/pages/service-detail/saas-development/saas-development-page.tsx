import Link from "next/link";
import { ArrowUpRight, Layers3, Rocket, ShieldCheck, Users, Wallet, Activity, Plug } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { productPaths, platformLayers, tenantChoices, saasMilestones, saasFaq } from "@/content/services/details/saas-development";
import { getServicePage } from "@/content/services/details";
import { ServiceDetailFaq } from "../modules/faq-module";
import { WorkspaceDemo } from "./workspace-demo";

const layerIcons = [Users, ShieldCheck, Wallet, Plug, Activity];
export function SaasDevelopmentPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <section id="capabilities" className="scroll-mt-24">
        <Eyebrow>Product stage</Eyebrow>
        <h2 className="typography-h2 mb-8 max-w-3xl">The right first release depends on where the product stands.</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {productPaths.map((path,i) => { const Icon = i === 0 ? Rocket : Layers3; return (
            <article key={path.title} className="relative flex flex-col gap-4 rounded-xl border border-border bg-white p-6 lg:p-9">
              <Icon className="size-10 text-primary" strokeWidth={1.5} aria-hidden />
              <p className="typography-label text-primary">{path.focus}</p><h3 className="typography-h3">{path.title}</h3><p className="typography-body">{path.detail}</p><p className="mt-auto border-t border-border pt-4 text-sm font-semibold text-primary">{path.output}</p>
            </article>
          ); })}
        </div>
      </section>
      <WorkspaceDemo />
      <section className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div><Eyebrow>Product architecture</Eyebrow><h2 className="typography-h2">What sits behind <span className="text-primary">every workspace.</span></h2><p className="typography-body mt-5 text-muted-foreground">The application, its commercial rules and its operations need to work as a product—not as a separate project for every customer.</p></div>
        <ol className="grid gap-2">
          {platformLayers.map(([title, detail],i) => {const Icon=layerIcons[i];return <li key={title} className="flex gap-4 rounded-lg border border-border bg-white p-5"><span className="grid size-11 shrink-0 place-items-center rounded-md bg-mineral text-primary"><Icon size={23} aria-hidden /></span><div><h3 className="typography-h5">{title}</h3><p className="typography-body mt-1 text-muted-foreground">{detail}</p></div></li>;})}
        </ol>
      </section>
      <section data-surface="inverse" className="relative isolate py-12 text-ivory before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse lg:py-16">
        <Eyebrow light>Tenancy decisions</Eyebrow><h2 className="typography-h2 mb-8 max-w-3xl">Choose isolation deliberately, <span className="text-jade">not by default.</span></h2>
        <div className="grid gap-6 md:grid-cols-3">{tenantChoices.map(([title,detail],i)=><article key={title} className="border-t border-jade/60 pt-5"><div className="mb-5 flex gap-2" aria-hidden>{[0,1,2].map(n=><span key={n} className={`h-7 flex-1 rounded border border-jade/50 ${i === 0 || (i === 2&&n<2) ? "bg-jade/30" : "bg-forest"}`}/>)}</div><h3 className="typography-h4">{title}</h3><p className="typography-body mt-3 text-mineral">{detail}</p></article>)}</div>
      </section>
      <section id="delivery" className="grid scroll-mt-24 gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div><Eyebrow>Delivery milestones</Eyebrow><h2 className="typography-h2">Build a product you can operate.</h2><p className="typography-body mt-4 text-muted-foreground">Agree on commercial behavior and operational ownership as part of delivery, not after the first payment.</p></div>
        <ol className="divide-y divide-border-strong border-y border-border-strong">{saasMilestones.map(([title,detail],i)=><li key={title} className="flex gap-4 py-5"><span className="typography-label mt-1 text-primary">0{i+1}</span><div><h3 className="typography-h4">{title}</h3><p className="typography-body mt-2 text-muted-foreground">{detail}</p></div></li>)}</ol>
      </section>
      <section id="related" className="scroll-mt-24"><h2 className="typography-h3 mb-5">Build the capabilities your product needs next.</h2><div className="grid gap-4 md:grid-cols-3">{["custom-software-development","cloud-devops","data-engineering-analytics"].map(slug=>getServicePage(slug)).filter(v=>v!==undefined).map(v=><Link key={v.slug} href={v.href} className="flex items-center justify-between gap-3 border-t border-border-strong py-4 font-semibold hover:text-primary">{v.title}<ArrowUpRight size={18} className="shrink-0 text-primary" aria-hidden /></Link>)}</div></section>
      <div id="faq" className="scroll-mt-24"><ServiceDetailFaq items={saasFaq} heading={["Building a SaaS", "product."]} /></div>
    </div>
  );
}
