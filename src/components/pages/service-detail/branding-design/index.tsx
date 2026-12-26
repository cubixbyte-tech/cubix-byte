import { Eyebrow } from "@/components/ui";
import { identityScope, toolkit, questions } from "@/content/services/details/branding-design";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";

function ConceptMark({ className = "" }: { className?: string }) {
  return <span aria-hidden className={"relative inline-block size-10 shrink-0 " + className}><span className="absolute inset-0 bg-current [clip-path:polygon(0_25%,50%_0,50%_25%,25%_38%,50%_50%,50%_75%,0_50%)]" /><span className="absolute inset-0 bg-current opacity-65 [clip-path:polygon(50%_25%,100%_50%,100%_75%,50%_100%,50%_75%,75%_62%,50%_50%)]" /></span>;
}

export function BrandingPage() {
  return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
    <section id="capabilities" className="scroll-mt-28"><Eyebrow>Identity design</Eyebrow><h2 className="typography-h2 max-w-[24ch]">Create a language, not just a logo.</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{identityScope.map(([title, description]) => <div key={title} className="border-t border-border-strong pt-5"><h3 className="typography-h4">{title}</h3><p className="mt-3">{description}</p></div>)}</div></section>
    <section id="applications" className="scroll-mt-28"><div className="flex flex-wrap items-end justify-between gap-4"><div><Eyebrow>Illustrative identity study</Eyebrow><h2 className="typography-h2">One identity. Different surfaces.</h2></div><p className="max-w-[40ch] text-muted-foreground">An original concept, not client work. See how one graphic motif, type hierarchy and palette adapt without becoming a different brand.</p></div>
      <figure className="mt-8 grid gap-3 lg:grid-cols-[1fr_1fr]">
        <div className="flex min-h-80 flex-col justify-between overflow-hidden rounded-xl bg-forest p-7 text-ivory sm:p-10 lg:row-span-2" data-surface="inverse"><ConceptMark className="size-20 text-jade" /><div><span className="typography-label text-mineral">Poster concept</span><p className="typography-display mt-4 max-w-[10ch]">Space to do good work.</p></div><div className="mt-5 flex gap-3"><span className="h-2 w-16 bg-jade" /><span className="h-2 w-8 bg-mineral" /></div></div>
        <div className="rounded-xl bg-mineral p-6 sm:p-8"><div className="flex items-center justify-between gap-3"><ConceptMark className="text-forest" /><span className="typography-label">Digital application</span></div><p className="typography-h2 mt-8 max-w-[12ch]">Room for new ideas.</p><div className="mt-8 h-1 w-24 bg-primary" /></div>
        <div className="grid gap-3 sm:grid-cols-[1.1fr_1fr]"><div className="flex min-h-44 flex-col justify-between rounded-xl bg-white p-6"><ConceptMark className="text-forest" /><div><p className="font-semibold">Good work starts here.</p><p className="mt-1 text-sm text-muted-foreground">Compact application</p></div></div><div className="grid overflow-hidden rounded-xl grid-cols-3"><div className="flex items-end justify-center bg-forest p-2 text-xs text-ivory">Forest</div><div className="flex items-end justify-center bg-jade p-2 text-xs text-forest">Jade</div><div className="flex items-end justify-center bg-mineral p-2 text-xs text-forest">Mineral</div></div></div>
        <figcaption className="text-sm text-muted-foreground lg:col-span-2">Example applications use CubixByte&apos;s palette for demonstration; a client identity would be developed for its own audience and positioning.</figcaption>
      </figure>
    </section>
    <section id="toolkit" className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_1.4fr]"><div><Eyebrow>Brand toolkit</Eyebrow><h2 className="typography-h2">An identity your team can actually use.</h2><p className="mt-4">Agree the final applications and licensing requirements before production.</p></div><dl>{toolkit.map(([title, description]) => <div key={title} className="border-t border-border-strong py-5"><dt className="typography-h5">{title}</dt><dd className="mt-2 text-muted-foreground">{description}</dd></div>)}</dl></section>
    <RelatedWorkModule heading={["Take the identity", "into the experience."]} slugs={["ui-ux-design", "web-development", "digital-marketing"]} />
    <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before developing", "your identity."]} /></div>
  </div>;
}
