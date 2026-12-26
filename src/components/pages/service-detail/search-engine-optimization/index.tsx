import { Eyebrow } from "@/components/ui";
import { crawlLayers, intent, monitoring, questions } from "@/content/services/details/search-engine-optimization";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { Link2, ScanSearch, FileText, ChartNoAxesCombined } from "lucide-react";

const icons=[Link2,ScanSearch,FileText,ChartNoAxesCombined];
export function SearchEngineOptimizationPage(){
 return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
  <section id="capabilities" className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-[1fr_1.2fr]"><div><Eyebrow>Technical discovery</Eyebrow><h2 className="typography-h2">Can a useful page actually be found?</h2><p className="mt-4">Begin with the pages that matter, inspect their technical accessibility and resolve issues in priority order. Search visibility depends on more than a title or keyword.</p></div><ol className="rounded-xl bg-surface-inverse p-5 text-ivory sm:p-8" data-surface="inverse">{crawlLayers.map(([title,body],i)=>{const Icon=icons[i];return <li key={title} className="flex gap-4 border-t border-mineral/30 py-5 first:border-t-0 first:pt-0 last:pb-0"><Icon aria-hidden className="size-8 shrink-0 text-jade"/><div><h3 className="typography-h5">{title}</h3><p className="mt-2 text-mineral">{body}</p></div></li>})}</ol></section>
  <section id="intent" className="scroll-mt-28"><Eyebrow>Search intent</Eyebrow><h2 className="typography-h2">Give each question the right destination.</h2><div className="mt-8 grid gap-3 rounded-xl bg-mineral p-4 sm:p-7">{intent.map(([goal,page,query])=><div key={goal} className="grid gap-3 rounded-lg bg-white p-5 md:grid-cols-[1fr_1fr_1.2fr] md:items-center"><h3 className="typography-h5">{goal}</h3><p className="font-semibold text-primary">{page}</p><p className="text-sm text-muted-foreground">{query}</p></div>)}</div><p className="mt-4 text-sm text-muted-foreground">Illustrative search questions, not keyword-volume data. Group related needs rather than creating near-duplicate pages.</p></section>
  <section id="monitoring" className="scroll-mt-28"><Eyebrow>Measurement</Eyebrow><h2 className="typography-h2">Look beyond a ranking report.</h2><dl className="mt-8 grid gap-6 md:grid-cols-3">{monitoring.map(([title,body])=><div key={title} className="border-t-2 border-primary pt-5"><dt className="typography-h4">{title}</dt><dd className="mt-3">{body}</dd></div>)}</dl></section>
  <RelatedWorkModule heading={["Connect organic search", "with the wider experience."]} slugs={["digital-marketing","web-development","data-engineering-analytics"]}/>
  <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before improving", "search visibility."]}/></div>
 </div>;
}
