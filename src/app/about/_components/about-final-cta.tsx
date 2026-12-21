import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function AboutFinalCta() {
  return (
    <section className="final-cta">
      <div className="container final-cta-inner">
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
