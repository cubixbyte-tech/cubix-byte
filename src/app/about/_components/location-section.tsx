import { ArrowUpRight } from "lucide-react";
import { ButtonLink, SiteContainer } from "@/components/ui";

export function LocationSection() {
  return (
    <section className="pb-24 pt-[30px] max-md:pb-16 max-md:pt-2.5">
      <SiteContainer className="grid items-center gap-8 overflow-hidden rounded-[17px] bg-[radial-gradient(ellipse_at_77%_35%,rgba(29,82,163,0.25),transparent_32%),#081426] p-11 text-white md:grid-cols-[0.8fr_1.2fr] md:gap-[30px] max-md:p-7 max-sm:p-5">
        <div>
          <p className="eyebrow eyebrow-light">OUR HOME BASE</p>
          <h2>
            Lahore roots.
            <br />
            Global delivery.
          </h2>
          <p className="mb-5 mt-3 max-w-[430px] text-slate-300!">
            Our headquarters are in Lahore, Pakistan. We collaborate remotely
            with businesses and teams across time zones, with a working rhythm
            shaped around your people.
          </p>
          <ButtonLink href="/contact" variant="light">
            Request a Private Consultation{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </ButtonLink>
        </div>
        <div
          className="relative min-h-[260px] overflow-hidden rounded-xl border border-[rgba(111,147,198,0.16)] bg-[linear-gradient(rgba(120,158,213,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(120,158,213,0.07)_1px,transparent_1px)] bg-[size:24px_24px] max-md:min-h-[205px]"
        >
          <span className="absolute left-[12%] top-[69%] z-[1] flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-blue-100">
            <i className="size-1.5 rounded-full bg-cyan-400 shadow-[0_0_9px_#22d3ee]" /> LAHORE
          </span>
          <span className="absolute right-[11%] top-[27%] z-[1] flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-blue-100">
            <i className="size-1.5 rounded-full bg-indigo-300 shadow-[0_0_9px_#8b9cff]" /> YOUR TEAM
          </span>
          <svg className="absolute inset-0 size-full" viewBox="0 0 500 310" role="img" aria-labelledby="map-title">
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
      </SiteContainer>
    </section>
  );
}
