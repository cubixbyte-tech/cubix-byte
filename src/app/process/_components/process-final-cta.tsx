import Link from "next/link";
import { ArrowUpRight, LifeBuoy } from "lucide-react";

export function ProcessFinalCta() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <span className="grid size-[46px] shrink-0 place-items-center rounded-[13px] border border-blue-100 bg-blue-50 text-blue-700">
          <LifeBuoy size={22} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="eyebrow mb-1.5">THINGS CHANGE. WE PLAN FOR THAT.</p>
          <h2 className="mb-0 text-2xl font-bold text-slate-950">
            Want to see whether the approach fits?
          </h2>
          <p className="mb-0 mt-1 text-base leading-relaxed text-slate-700">
            We’ll talk through your timeline, budget and what’s already in
            place—then recommend a sensible next step.
          </p>
        </div>
        <Link className="button button-primary sm:shrink-0" href="/contact">
          Request a Private Consultation{" "}
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
