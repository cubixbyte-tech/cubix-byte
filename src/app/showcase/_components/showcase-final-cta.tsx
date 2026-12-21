import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ShowcaseFinalCta() {
  return (
    <section className="final-cta">
      <div className="container final-cta-inner">
        <div>
          <p className="eyebrow eyebrow-light">HAVE A WORKFLOW IN MIND?</p>
          <h2>Let’s sketch a better way to work.</h2>
        </div>
        <Link className="button button-light" href="/contact">
          Tell Us About Your Plans <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
