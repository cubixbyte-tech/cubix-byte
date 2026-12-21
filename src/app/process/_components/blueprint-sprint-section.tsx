import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export function BlueprintSprintSection() {
  return (
    <section className="bg-[#07111f] py-16 text-white lg:py-24">
      <div className="container grid items-center gap-8 lg:grid-cols-[1fr_0.8fr] lg:gap-[75px]">
        <div>
          <p className="eyebrow eyebrow-light">START SMALL, LEARN FAST</p>
          <h2 className="mb-0 max-w-[550px] text-3xl leading-tight font-bold text-white md:text-4xl lg:text-[43px]">
            Try the working rhythm before a bigger commitment.
          </h2>
          <p className="my-4 max-w-[530px] text-base leading-relaxed text-slate-300">
            Our two-week Blueprint Sprint gives you a concrete plan, a usable
            experience direction and a delivery estimate. You choose whether to
            continue.
          </p>
          <Link className="button button-light min-h-[45px]" href="/contact">
            Explore the Blueprint Sprint{" "}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-3 border-t border-slate-700 pt-5 lg:gap-[15px] lg:border-t-0 lg:border-l lg:py-1 lg:pl-9">
          <span className="flex items-center gap-2.5 text-base leading-relaxed text-slate-200">
            <Check className="shrink-0 text-emerald-300" size={17} aria-hidden="true" />
            A clear product goal
          </span>
          <span className="flex items-center gap-2.5 text-base leading-relaxed text-slate-200">
            <Check className="shrink-0 text-emerald-300" size={17} aria-hidden="true" />
            A focused first-release scope
          </span>
          <span className="flex items-center gap-2.5 text-base leading-relaxed text-slate-200">
            <Check className="shrink-0 text-emerald-300" size={17} aria-hidden="true" />
            A prototype to react to
          </span>
          <span className="flex items-center gap-2.5 text-base leading-relaxed text-slate-200">
            <Check className="shrink-0 text-emerald-300" size={17} aria-hidden="true" />
            A decision you can make with confidence
          </span>
        </div>
      </div>
    </section>
  );
}
