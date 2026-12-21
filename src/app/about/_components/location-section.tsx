import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function LocationSection() {
  return (
    <section className="section location-section">
      <div className="container location-panel">
        <div>
          <p className="eyebrow eyebrow-light">OUR HOME BASE</p>
          <h2>
            Lahore roots.
            <br />
            Global delivery.
          </h2>
          <p>
            Our headquarters are in Lahore, Pakistan. We collaborate remotely
            with businesses and teams across time zones, with a working rhythm
            shaped around your people.
          </p>
          <Link className="button button-light" href="/contact">
            Request a Private Consultation{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div
          className="map-visual"
          aria-label="Abstract map illustration showing Lahore as a home base"
        >
          <span className="map-label map-label-lahore">
            <i /> LAHORE
          </span>
          <span className="map-label map-label-world">
            <i /> YOUR TEAM
          </span>
          <svg viewBox="0 0 500 310" role="img" aria-labelledby="map-title">
            <title id="map-title">
              Connection between Lahore and teams worldwide
            </title>
            <path
              d="M92 205 C175 35 324 255 410 96"
              fill="none"
              stroke="rgba(100,166,255,.55)"
              strokeWidth="2"
              strokeDasharray="5 8"
            />
            <circle cx="92" cy="205" r="7" fill="#22d3ee" />
            <circle cx="410" cy="96" r="7" fill="#8b9cff" />
            <circle
              cx="92"
              cy="205"
              r="17"
              fill="none"
              stroke="rgba(34,211,238,.3)"
            />
            <circle
              cx="410"
              cy="96"
              r="17"
              fill="none"
              stroke="rgba(139,156,255,.3)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
