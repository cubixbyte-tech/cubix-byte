import { ArrowRight } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";

export function ServicesPromiseSection() {
  return (
    <section className="bg-[#0b0f19] py-16 text-white lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 lg:grid-cols-[1fr_0.8fr_auto] lg:items-center lg:gap-10 lg:px-12">
        <div>
          <Eyebrow light>NOT SURE WHICH SERVICE FITS?</Eyebrow>
          <h2 className="mb-0 text-3xl leading-tight font-bold tracking-tight md:text-4xl lg:text-5xl">
            Start with the challenge. We’ll help shape the work.
          </h2>
        </div>
        <p className="mb-0 text-base leading-relaxed text-slate-300">
          We’ll help you choose a first step that matches your goals, budget and
          timing. If a smaller solution is enough, we’ll say so.
        </p>
        <ButtonLink
          href="/contact"
          variant="light"
          className="justify-self-start"
        >
          Request a Private Consultation{" "}
          <ArrowRight size={17} aria-hidden="true" />
        </ButtonLink>
      </div>
    </section>
  );
}
