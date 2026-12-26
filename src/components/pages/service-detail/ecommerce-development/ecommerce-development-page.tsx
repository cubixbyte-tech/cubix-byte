import Link from "next/link";
import { ArrowUpRight, ShoppingBag, Search, PackageCheck, CreditCard, Store, Building2, Boxes } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { commerceModels, purchaseJourney, commerceApproaches, commerceLaunch, commerceFaq } from "@/content/services/details/ecommerce-development";
import { getServicePage } from "@/content/services/details";
import { ServiceDetailFaq } from "../modules/faq-module";
import { CommerceOrderDemo } from "./commerce-order-demo";

const modelIcons=[Store,Building2,Boxes];
const journeyIcons=[Search,ShoppingBag,CreditCard,PackageCheck];

export function EcommerceDevelopmentPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <section id="capabilities" className="scroll-mt-24">
        <Eyebrow>Commerce models</Eyebrow><h2 className="typography-h2 mb-8 max-w-3xl">The way people buy shapes the way a store should work.</h2>
        <div className="grid gap-4 md:grid-cols-3">{commerceModels.map((model,i)=>{const Icon=modelIcons[i];return <article key={model.title} className="flex flex-col gap-4 rounded-xl border border-border bg-white p-6"><div className="grid h-24 place-items-center rounded-lg bg-mineral"><Icon className="size-12 text-primary" strokeWidth={1.4} aria-hidden /></div><h3 className="typography-h4">{model.title}</h3><p className="typography-body">{model.detail}</p><p className="mt-auto border-t border-border pt-4 text-sm text-muted-foreground">{model.decision}</p></article>;})}</div>
      </section>
      <section className="grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div><Eyebrow>Customer journey</Eyebrow><h2 className="typography-h2">Make every step <span className="text-primary">worth continuing.</span></h2><p className="typography-body mt-4 text-muted-foreground">A compelling product page is only useful if the rest of the purchase is equally clear.</p></div>
        <ol className="grid gap-3 sm:grid-cols-2">{purchaseJourney.map(([title,detail],i)=>{const Icon=journeyIcons[i];return <li key={title} className="rounded-lg border border-border bg-white p-5"><Icon className="size-7 text-primary" aria-hidden /><h3 className="typography-h4 mt-4">{title}</h3><p className="typography-body mt-2 text-muted-foreground">{detail}</p></li>;})}</ol>
      </section>
      <CommerceOrderDemo />
      <section className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
        <div><Eyebrow>Platform strategy</Eyebrow><h2 className="typography-h2">Build where the business <span className="text-primary">needs flexibility.</span></h2></div>
        <div>{commerceApproaches.map(([title,detail],i)=><article key={title} className="grid grid-cols-[auto_1fr] gap-4 border-t border-border-strong py-5"><span className="typography-label text-primary">0{i+1}</span><div><h3 className="typography-h4">{title}</h3><p className="typography-body mt-2 text-muted-foreground">{detail}</p></div></article>)}</div>
      </section>
      <section id="launch" className="scroll-mt-24 rounded-xl bg-surface-muted p-5 sm:p-8 lg:p-12">
        <Eyebrow>Before accepting real orders</Eyebrow><h2 className="typography-h2 mb-8">Release with the storefront and operations in sync.</h2>
        <div className="grid gap-6 md:grid-cols-2">{commerceLaunch.map(([title,detail])=><article key={title} className="border-t border-border-strong pt-4"><h3 className="typography-h4">{title}</h3><p className="typography-body mt-3">{detail}</p></article>)}</div>
      </section>
      <section id="related" className="scroll-mt-24"><h2 className="typography-h3 mb-5">Expand the commerce experience.</h2><div className="grid gap-3 md:grid-cols-3">{["web-development","ui-ux-design","digital-marketing"].map(slug=>getServicePage(slug)).filter(v=>v!==undefined).map(v=><Link key={v.slug} href={v.href} className="flex items-center justify-between gap-3 border-t border-border-strong py-4 font-semibold hover:text-primary">{v.title}<ArrowUpRight size={18} className="shrink-0 text-primary" aria-hidden /></Link>)}</div></section>
      <div id="faq" className="scroll-mt-24"><ServiceDetailFaq items={commerceFaq} heading={["Commerce", "questions."]}/></div>
    </div>
  );
}
