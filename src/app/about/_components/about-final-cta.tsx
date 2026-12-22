import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutFinalCta() {
  return (
    <section className="overflow-hidden bg-[linear-gradient(108deg,#0b1930,#122853)] py-[60px] text-white max-md:py-[46px]">
      <div className="container flex items-center justify-between gap-6 max-md:flex-col max-md:items-start">
        <div>
          <p className="eyebrow eyebrow-light">LET’S MAKE SOMETHING USEFUL</p>
          <h2>Tell us what you’re working on.</h2>
        </div>
        <Link className="button button-light" href="/contact">
          Tell Us About Your Plans <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
