import { Eyebrow } from "@/components/ui";
import { companyHeroContent } from "@/content/company";

function ConvergingPathsArtwork() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 440 360"
      className="w-full max-w-md justify-self-center lg:max-w-none"
      fill="none"
    >
      <defs>
        <pattern
          id="company-grid"
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M44 0H0V44"
            stroke="var(--palette-mineral)"
            strokeOpacity="0.1"
          />
        </pattern>
        <linearGradient id="path-a" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="var(--palette-mineral)" stopOpacity="0.2" />
          <stop offset="0.7" stopColor="var(--palette-mineral)" stopOpacity="0.75" />
          <stop offset="1" stopColor="var(--palette-jade)" />
        </linearGradient>
        <linearGradient id="path-b" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="var(--palette-slate)" stopOpacity="0.25" />
          <stop offset="0.65" stopColor="var(--palette-jade)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--palette-jade)" />
        </linearGradient>
      </defs>

      <rect
        x="16"
        y="16"
        width="408"
        height="328"
        rx="12"
        fill="url(#company-grid)"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.14"
      />

      {/* Two independent paths converging into one shared direction */}
      <path
        d="M36 96 C140 96, 175 180, 260 180 H404"
        stroke="url(#path-a)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M36 264 C140 264, 175 180, 260 180 H404"
        stroke="url(#path-b)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Origin rings */}
      <circle
        cx="64"
        cy="96"
        r="10"
        fill="var(--palette-deep-forest)"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.65"
        strokeWidth="2"
      />
      <circle
        cx="64"
        cy="264"
        r="10"
        fill="var(--palette-deep-forest)"
        stroke="var(--palette-jade)"
        strokeOpacity="0.75"
        strokeWidth="2"
      />

      {/* Convergence architecture */}
      <circle
        cx="260"
        cy="180"
        r="46"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.16"
        strokeDasharray="4 6"
      />
      <circle
        cx="260"
        cy="180"
        r="24"
        fill="var(--palette-forest)"
        stroke="var(--palette-jade)"
        strokeWidth="1.5"
      />
      <circle cx="260" cy="180" r="6" fill="var(--palette-jade)" />

      {/* Shared horizon marker */}
      <line
        x1="260"
        y1="44"
        x2="260"
        y2="316"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.12"
      />
      <text
        x="268"
        y="64"
        fill="var(--palette-mineral)"
        fillOpacity="0.7"
        fontSize="11"
        fontFamily="var(--font-code-stack)"
        letterSpacing="0.12em"
      >
        EST. 2023
      </text>

      {/* Shared forward vector */}
      <path
        d="M394 172 L404 180 L394 188"
        stroke="var(--palette-jade)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CompanyHero() {
  return (
    <section
      aria-labelledby="company-hero-title"
      data-surface="inverse"
      className="relative isolate -mt-(--layout-section-spacing) py-16 text-foreground-inverse before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse sm:py-20 lg:py-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <Eyebrow light>{companyHeroContent.eyebrow}</Eyebrow>
          <h1
            id="company-hero-title"
            className="typography-h1 mt-4 text-balance text-foreground-inverse"
          >
            {companyHeroContent.lines.map(({ text, accent }) => (
              <span
                key={text}
                className={accent ? "block text-accent" : "block"}
              >
                {text}
              </span>
            ))}
          </h1>
          <p className="typography-body-large mt-6 max-w-[54ch] text-mineral">
            {companyHeroContent.description}
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-mineral/20 pt-6">
            {companyHeroContent.metadata.map((item) => (
              <li
                key={item}
                className="typography-label flex items-center gap-2.5 text-mineral"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <ConvergingPathsArtwork />
        </div>
      </div>
    </section>
  );
}
