import { ArrowUpRight } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[#fbfcfe] bg-[image:radial-gradient(ellipse_at_82%_45%,rgba(224,235,255,0.64),transparent_33%)] py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[max(calc((100vw-1280px)/2),0px)] size-[340px] rounded-full border border-blue-900/[0.09] shadow-[0_0_0_38px_rgba(52,102,194,0.025),0_0_0_76px_rgba(52,102,194,0.02)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-12">
        <Eyebrow>OUR SERVICES</Eyebrow>
        <h1 className="max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
          Good software starts with the right problem.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-700">
          From a first product idea to a smarter daily workflow, we bring the
          people and practical expertise to move it forward.
        </p>
        <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/contact" className="sm:w-auto">
            Request a Private Consultation{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/process" variant="outline" className="sm:w-auto">
            See How We’d Approach Your Project
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
