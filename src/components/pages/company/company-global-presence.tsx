import { Eyebrow } from "@/components/ui";
import { companyGlobalPresenceContent } from "@/content/company";

function GlobalConnectivityVisual() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 360"
      className="w-full max-w-md justify-self-center lg:max-w-none"
      fill="none"
    >
      {/* Abstract architectural globe grid — no fake offices or client markers */}
      <circle
        cx="210"
        cy="180"
        r="138"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.22"
        strokeWidth="1.25"
      />
      <ellipse
        cx="210"
        cy="180"
        rx="138"
        ry="52"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.16"
      />
      <ellipse
        cx="210"
        cy="180"
        rx="138"
        ry="98"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.1"
      />
      <ellipse
        cx="210"
        cy="180"
        rx="54"
        ry="138"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.16"
      />
      <ellipse
        cx="210"
        cy="180"
        rx="102"
        ry="138"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.1"
      />
      <line
        x1="72"
        y1="180"
        x2="348"
        y2="180"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.18"
      />
      <line
        x1="210"
        y1="42"
        x2="210"
        y2="318"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.18"
      />

      {/* Outbound collaboration arcs from Lahore base (abstract orbital geometry) */}
      <path
        d="M254 156 C210 92, 130 92, 92 146"
        stroke="var(--palette-jade)"
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeDasharray="4 5"
      />
      <path
        d="M254 156 C238 118, 184 114, 152 132"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      <path
        d="M254 156 C288 128, 326 146, 336 184"
        stroke="var(--palette-jade)"
        strokeOpacity="0.55"
        strokeWidth="1.25"
        strokeDasharray="4 5"
      />
      <path
        d="M254 156 C268 206, 250 248, 212 276"
        stroke="var(--palette-mineral)"
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />

      {/* Lahore base indicator */}
      <circle
        cx="254"
        cy="156"
        r="16"
        fill="var(--palette-jade)"
        fillOpacity="0.18"
      />
      <circle
        cx="254"
        cy="156"
        r="6"
        fill="var(--palette-jade)"
      />
      <text
        x="270"
        y="152"
        fill="var(--palette-ivory)"
        fontSize="11"
        fontFamily="var(--font-code-stack)"
        letterSpacing="0.08em"
      >
        LAHORE, PK
      </text>
    </svg>
  );
}

export function CompanyGlobalPresence() {
  return (
    <section
      id="global-presence"
      aria-labelledby="company-global-title"
      data-surface="inverse"
      className="relative isolate scroll-mt-24 py-16 text-foreground-inverse before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse sm:py-20 lg:py-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Eyebrow light>{companyGlobalPresenceContent.eyebrow}</Eyebrow>
          <h2
            id="company-global-title"
            className="typography-h2 mt-3 text-balance text-foreground-inverse"
          >
            {companyGlobalPresenceContent.heading}
          </h2>
          <p className="typography-body-large mt-5 max-w-[54ch] text-mineral">
            {companyGlobalPresenceContent.description}
          </p>

          <p className="typography-label mt-8 text-accent">
            {companyGlobalPresenceContent.baseLabel}
          </p>
          <ul className="mt-4 grid gap-x-8 gap-y-3 border-t border-mineral/20 pt-6 sm:grid-cols-2">
            {companyGlobalPresenceContent.themes.map((theme) => (
              <li
                key={theme}
                className="typography-body-small flex items-start gap-2.5 text-mineral"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{theme}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <GlobalConnectivityVisual />
        </div>
      </div>
    </section>
  );
}
