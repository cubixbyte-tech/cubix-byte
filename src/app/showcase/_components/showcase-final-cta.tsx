import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ShowcaseFinalCta() {
  return (
    <section className="overflow-hidden bg-[linear-gradient(108deg,#0b1930,#122853)] py-[46px] text-white sm:py-[60px]">
      <div className="container flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center sm:gap-[25px]">
        <div>
          <p className="eyebrow eyebrow-light">HAVE A WORKFLOW IN MIND?</p>
          <h2 className="type-section-title-compact mb-0 max-w-[620px] text-white">
            Let’s sketch a better way to work.
          </h2>
        </div>
        <Link className="button button-light" href="/contact">
          Tell Us About Your Plans <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
