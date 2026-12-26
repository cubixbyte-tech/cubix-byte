import Link from "next/link";
import { ArrowUpRight, Check, Globe2, LayoutDashboard, UsersRound } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { webProjects, webDecisions, launchChecks, webFaq } from "@/content/services/details/web-development";
import { getServicePage } from "@/content/services/details";
import { ServiceDetailFaq } from "../modules/faq-module";
import { WebResponsivePreview } from "./web-responsive-preview";

const projectIcons = [Globe2, LayoutDashboard, UsersRound];

export function WebDevelopmentPage() {
  return (
    <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
      <section id="capabilities" className="scroll-mt-24">
        <Eyebrow>Web capabilities</Eyebrow>
        <h2 className="typography-h2 mb-8 max-w-2xl">What kind of web experience do you need?</h2>
        {webProjects.map((project, i) => {
          const Icon = projectIcons[i];
          return (
            <div key={project.title} className="grid items-start gap-4 border-t border-border-strong py-7 sm:grid-cols-[2fr_3fr] lg:grid-cols-[1.1fr_1.5fr_.9fr]">
              <div className="flex items-start gap-3"><Icon className="mt-1 size-6 shrink-0 text-primary" aria-hidden /><h3 className="typography-h4">{project.title}</h3></div>
              <div><p className="font-semibold">{project.intent}</p><p className="typography-body mt-2 text-muted-foreground">{project.details}</p></div>
              <p className="flex items-start gap-2 text-sm font-semibold text-primary sm:col-start-2 lg:col-start-auto"><Check className="size-5 shrink-0" aria-hidden />{project.deliverable}</p>
            </div>
          );
        })}
      </section>
      <WebResponsivePreview />
      <section data-surface="inverse" className="relative isolate py-12 text-ivory before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse lg:py-16">
        <Eyebrow light>Behind the browser</Eyebrow>
        <h2 className="typography-h2 mb-10 max-w-3xl">The decisions that make a website <span className="text-jade">worth maintaining.</span></h2>
        <div className="grid gap-8 md:grid-cols-3">
          {webDecisions.map((decision) => <div key={decision.title} className="border-t border-jade/60 pt-5"><h3 className="typography-h4">{decision.title}</h3><p className="typography-body mt-3 text-mineral">{decision.detail}</p><p className="mt-5 text-sm font-semibold text-jade">{decision.evidence}</p></div>)}
        </div>
      </section>
      <section id="launch" className="grid scroll-mt-24 gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div><Eyebrow>Ready to go live</Eyebrow><h2 className="typography-h2">Launch is a checklist, <span className="text-primary">not a deadline.</span></h2><p className="typography-body mt-4 text-muted-foreground">Agree on the evidence that makes a release ready before the first deployment.</p></div>
        <ul className="divide-y divide-border-strong border-y border-border-strong">
          {launchChecks.map(([title, detail]) => <li key={title} className="flex gap-4 py-5"><span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-mineral text-primary"><Check size={18} aria-hidden /></span><div><h3 className="typography-h5">{title}</h3><p className="typography-body mt-2 text-muted-foreground">{detail}</p></div></li>)}
        </ul>
      </section>
      <section id="related" className="scroll-mt-24">
        <h2 className="typography-h3 mb-6">Connect the next part of your web project.</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {["ui-ux-design","ecommerce-development","digital-marketing"].map(slug => getServicePage(slug)).filter(service => service !== undefined).map(service => <Link key={service.slug} href={service.href} className="flex items-center justify-between gap-4 border-t border-border-strong py-4 font-semibold hover:text-primary">{service.title}<ArrowUpRight size={18} className="shrink-0 text-primary" aria-hidden /></Link>)}
        </div>
      </section>
      <div id="faq" className="scroll-mt-24"><ServiceDetailFaq items={webFaq} heading={["Web development", "questions."]} /></div>
    </div>
  );
}
