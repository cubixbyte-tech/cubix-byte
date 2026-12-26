import { Eyebrow } from "@/components/ui";
import { production, milestones, questions } from "@/content/services/details/game-development";
import { GameLoop } from "./game-loop";
import { RelatedWorkModule } from "../modules/related-work-module";
import { ServiceDetailFaq } from "../modules/faq-module";
import { Gamepad2, Palette, Code2, Gauge } from "lucide-react";

const icons = [Gamepad2, Palette, Code2, Gauge];

export function GameDevelopmentPage() {
  return <div id="service-guide" className="grid min-w-0 gap-16 lg:gap-24">
    <GameLoop />
    <section id="production" className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_1.5fr]"><div><Eyebrow>Production scope</Eyebrow><h2 className="typography-h2 max-w-[17ch]">Bring the experience together.</h2><p className="mt-4">Art, mechanics and engineering need to support the same player experience. Agree the platform, style and scope before estimating production.</p></div><dl className="grid gap-x-6 sm:grid-cols-2">{production.map(([title, body], i) => { const Icon = icons[i]; return <div key={title} className="border-t border-border-strong py-5"><Icon aria-hidden className="mb-4 size-8 text-primary" /><dt className="typography-h5">{title}</dt><dd className="mt-2">{body}</dd></div>; })}</dl></section>
    <section id="milestones" className="scroll-mt-28 rounded-xl bg-mineral p-5 sm:p-10"><Eyebrow>Production milestones</Eyebrow><h2 className="typography-h2">Learn early. Build in playable increments.</h2><ol className="mt-8 grid gap-5 md:grid-cols-4">{milestones.map(([stage, heading, evidence]) => <li key={stage} className="relative border-t-2 border-primary pt-5"><span className="typography-label text-primary">{stage}</span><h3 className="typography-h5 mt-3">{heading}</h3><p className="mt-3 text-sm">{evidence}</p></li>)}</ol><div className="mt-8 border-t border-border-strong pt-5"><h3 className="typography-h5">Performance is a design constraint.</h3><p className="mt-2 max-w-[70ch]">Agree device targets, frame-time goals, memory budgets and loading behavior. Profile representative scenes and test input, accessibility options and save behavior as the build evolves.</p></div></section>
    <RelatedWorkModule heading={["Beyond the", "playable build."]} slugs={["ui-ux-design", "software-quality-assurance", "mobile-app-development"]} />
    <div id="faq" className="scroll-mt-28"><ServiceDetailFaq items={questions} heading={["Before starting", "game production."]} /></div>
  </div>;
}
