import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";

export function ProcessHero() {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <Eyebrow>HOW WE WORK</Eyebrow>
        <h1 className="type-display">
          Clear steps.
          <br />
          No hidden surprises.
        </h1>
        <p>
          We make the work visible from the first conversation to launch—so you
          can make good decisions without chasing updates.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/contact">
            Plan your first step <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link className="button button-outline" href="/services">
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
