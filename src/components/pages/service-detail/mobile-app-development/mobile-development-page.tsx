import Link from "next/link";
import { ArrowUpRight, Smartphone, Laptop, Layers3, Camera, Bell, LockKeyhole } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { platforms, mobileUseCases, mobileRelease, mobileFaq } from "@/content/services/details/mobile-app-development";
import { getServicePage } from "@/content/services/details";
import { ServiceDetailFaq } from "../modules/faq-module";
import { MobileOfflineDemo } from "./mobile-offline-demo";

const icons = [Smartphone, Layers3, Laptop];
export function MobileDevelopmentPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <section id="capabilities" className="scroll-mt-24">
        <Eyebrow>Platform choice</Eyebrow>
        <h2 className="typography-h2 mb-4">Choose the platform around the experience.</h2>
        <p className="typography-body mb-8 max-w-2xl text-muted-foreground">Start with the user’s device, the capabilities the app requires and the cost of maintaining it. No platform wins every time.</p>
        <div className="grid gap-4 md:grid-cols-3">
          {platforms.map((platform, i) => {
            const Icon = icons[i];
            return <article key={platform.name} className="flex min-w-0 flex-col rounded-xl border border-border bg-white p-6"><div className="grid min-h-24 place-items-center rounded-lg bg-mineral"><Icon className="size-12 text-primary" strokeWidth={1.25} aria-hidden /></div><p className="typography-label mt-5 text-primary">{platform.tech}</p><h3 className="typography-h4 mt-2">{platform.name}</h3><p className="typography-body mt-4">{platform.fit}</p><div className="mt-auto pt-5"><p className="text-sm font-semibold text-primary">Trade-off</p><p className="mt-2 text-sm text-muted-foreground">{platform.tradeoff}</p></div></article>;
          })}
        </div>
      </section>
      <MobileOfflineDemo />
      <section className="grid items-start gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div><Eyebrow>On-device capabilities</Eyebrow><h2 className="typography-h2">A device is more than a screen.</h2><p className="typography-body mt-5 text-muted-foreground">The app needs to earn access to the device, respond to interruptions, and make system behavior understandable.</p><div aria-hidden="true" className="mt-7 flex max-w-sm items-center justify-around rounded-xl bg-mineral p-6 text-primary"><Camera size={36} strokeWidth={1.4} /><Bell size={36} strokeWidth={1.4} /><LockKeyhole size={36} strokeWidth={1.4} /></div></div>
        <div className="divide-y divide-border-strong border-y border-border-strong">
          <div className="py-5"><h3 className="typography-h4">Capture & permissions</h3><p className="typography-body mt-2 text-muted-foreground">Request camera, location or other access when useful, explain why, and provide a usable path when access is declined.</p></div>
          <div className="py-5"><h3 className="typography-h4">Notifications & deep links</h3><p className="typography-body mt-2 text-muted-foreground">Send relevant updates and route users to the intended screen. Respect permission choices and validate signed-out behavior.</p></div>
          <div className="py-5"><h3 className="typography-h4">Accounts & local data</h3><p className="typography-body mt-2 text-muted-foreground">Define session handling, local storage, sync conflict rules and what must be removed when an account signs out.</p></div>
        </div>
      </section>
      <section className="rounded-xl bg-surface-muted p-6 md:p-10">
        <Eyebrow>Product contexts</Eyebrow><h2 className="typography-h2 mb-6">Where mobile makes a difference.</h2>
        <div className="grid gap-6 md:grid-cols-3">{mobileUseCases.map(([title, detail]) => <div key={title} className="border-t border-border-strong pt-4"><h3 className="typography-h4">{title}</h3><p className="typography-body mt-3">{detail}</p></div>)}</div>
      </section>
      <section id="release" className="scroll-mt-24">
        <Eyebrow>From prototype to distribution</Eyebrow><h2 className="typography-h2 mb-8">Be ready for the first install. And the next update.</h2>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {mobileRelease.map(([title, detail, artifact], i) => <li key={title} className="relative border-t border-border-strong pt-6"><span className="mb-4 grid size-10 place-items-center rounded-full bg-forest text-ivory font-mono text-sm">0{i+1}</span><h3 className="typography-h4">{title}</h3><p className="typography-body mt-3 text-muted-foreground">{detail}</p><p className="mt-4 text-sm font-semibold text-primary">{artifact}</p></li>)}
        </ol>
      </section>
      <section id="related" className="grid scroll-mt-24 gap-6 lg:grid-cols-2"><h2 className="typography-h3">Build the rest of the mobile experience.</h2><div>{["ui-ux-design","cloud-devops","software-quality-assurance"].map(slug=>getServicePage(slug)).filter(service=>service!==undefined).map(service => <Link key={service.slug} href={service.href} className="flex items-center justify-between gap-4 border-t border-border-strong py-4 font-semibold hover:text-primary">{service.title}<ArrowUpRight className="size-5 shrink-0 text-primary" aria-hidden /></Link>)}</div></section>
      <div id="faq" className="scroll-mt-24"><ServiceDetailFaq items={mobileFaq} heading={["Mobile app", "questions."]} /></div>
    </div>
  );
}
