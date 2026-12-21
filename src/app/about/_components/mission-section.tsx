import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function MissionSection() {
  return (
    <section className="section mission-section">
      <div className="container mission-grid">
        <div>
          <p className="eyebrow">WHY WE’RE HERE</p>
          <h2>Make the useful thing possible.</h2>
        </div>
        <div>
          <p className="mission-lede">
            Businesses don’t need more software to manage. They need thoughtful
            tools that remove friction, support good decisions and grow with the
            people who use them.
          </p>
          <p>
            That’s the work we want to do: understand the real problem, make a
            considered plan and build a solution your team can trust. We stay
            close to the people doing the work, keep progress visible and leave
            you better equipped than when we started.
          </p>
          <Link className="text-link" href="/process">
            The way we work <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
