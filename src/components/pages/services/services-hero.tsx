import Link from "next/link";
import { defaultPageCta } from "@/content/page-cta";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";

function SystemDiagram() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-250 -206 500 412"
      className="w-full max-w-sm justify-self-center overflow-visible text-jade md:max-w-none"
    >
      <defs>
        <pattern
          id="service-grid"
          width="80"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 0L80 44M80 0L0 44" stroke="currentColor" opacity=".13" />
        </pattern>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="var(--palette-mineral)" />
          <stop offset=".54" stopColor="var(--palette-jade)" />
          <stop offset="1" stopColor="var(--palette-deep-jade)" />
        </linearGradient>
        <g id="module" stroke="currentColor" strokeLinejoin="round">
          <path d="M-40 0v16l40 22V22z" fill="var(--palette-deep-jade)" />
          <path d="M40 0v16L0 38V22z" fill="var(--palette-forest)" />
          <path d="M-40 0L0 -22 40 0 0 22z" fill="url(#glass)" />
          <path
            d="M-24 0L0 -13 24 0 0 13z"
            fill="none"
            stroke="var(--palette-ivory)"
            opacity=".75"
          />
        </g>
      </defs>
      <radialGradient id="aura">
        <stop stopColor="var(--palette-jade)" stopOpacity=".27" />
        <stop offset="1" stopColor="var(--palette-jade)" stopOpacity="0" />
      </radialGradient>
      <ellipse rx="340" ry="235" fill="url(#aura)" />
      <mask id="lattice">
        <ellipse rx="350" ry="240" fill="url(#fade)" />
      </mask>
      <radialGradient id="fade">
        <stop offset=".4" stopColor="var(--palette-ivory)" />
        <stop offset="1" stopOpacity="0" />
      </radialGradient>
      <rect
        mask="url(#lattice)"
        x="-350"
        y="-240"
        width="700"
        height="480"
        fill="url(#service-grid)"
      />
      <g fill="none" stroke="currentColor">
        <path d="M-240 0L0 -132 240 0 0 132z" strokeDasharray="3 6" />
        <path d="M-160 -44L160 44M-160 44L160 -44M0 -132V132" opacity=".85" />
        <ellipse rx="193" ry="113" opacity=".42" />
      </g>
      {[
        [0, -144],
        [-160, -56],
        [160, -56],
        [-160, 32],
        [160, 32],
        [0, 120],
      ].map(([x, y]) => (
        <g key={x + "-" + y} transform={`translate(${x} ${y})`}>
          <use href="#module" />
          <circle r="4" fill="var(--palette-ivory)" />
        </g>
      ))}
      <g transform="scale(1.95)">
        {[12, -2, -16].map((y) => (
          <use key={y} href="#module" y={y} />
        ))}
        <path
          d="M-11 -23L0 -29 11 -23V-11L0 -5 -11 -11Z"
          fill="var(--palette-forest)"
          stroke="var(--palette-ivory)"
        />
        <path d="M-11 -23L0 -17 11 -23 0 -29Z" fill="var(--palette-ivory)" />
        <path d="M0 -17L11 -23V-11L0 -5Z" fill="currentColor" />
      </g>
    </svg>
  );
}

export function ServicesHero() {
  return (
    <section
      data-surface="inverse"
      className="relative isolate -mt-(--layout-section-spacing) text-foreground-inverse before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse"
    >
      <div className="grid items-center gap-6 pt-14 pb-6 md:grid-cols-[1.1fr_1fr] md:py-20 lg:py-16">
        <div>
          <Eyebrow light>Services / Overview</Eyebrow>
          <h1 className="typography-h1 max-w-[16ch] text-balance">
            Find the right <span className="text-jade">starting point</span>
          </h1>
          <p className="typography-body-large mt-6 max-w-[46ch] text-mineral">
            Explore software engineering, AI, cloud, product design and
            business support. Start with what you want to achieve and find
            the expertise that fits the work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={defaultPageCta.primaryAction.href} variant="light">
              {defaultPageCta.primaryAction.label} <ArrowUpRight size={17} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="#delivery"
              variant="quiet"
              className="text-ivory hover:bg-forest"
            >
              Explore how we work
            </ButtonLink>
          </div>
        </div>
        <SystemDiagram />
      </div>
      <nav
        aria-label="On this page"
        className="grid grid-cols-2 border-t border-mineral/25 md:grid-cols-4"
      >
        {[
          ["Find a service", "start"],
          ["All capabilities", "capabilities"],
          ["Engagement models", "models"],
          ["FAQs", "faq"],
        ].map(([label, id]) => (
          <Link
            className="flex items-center justify-between gap-2 border-mineral/20 px-4 py-5 text-sm font-semibold hover:bg-forest even:border-l md:border-l md:px-6 md:first:border-0"
            key={id}
            href={"#" + id}
          >
            {label}
            <ArrowDown
              aria-hidden="true"
              className="size-4 shrink-0 text-jade"
            />
          </Link>
        ))}
      </nav>
    </section>
  );
}
