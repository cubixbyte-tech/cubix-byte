import { Eyebrow } from "@/components/ui";
import { companyGlobalPresenceContent } from "@/content/company";

// Optimized hex-grid world landmass dots (587 points, single rounded-cap path).
const WORLD_MAP_DOTS_PATH =
  "M230 27h0M241 27h0M251 27h0M261 27h0M271 27h0M281 27h0M215 37h0M225 37h0M236 37h0M246 37h0M256 37h0M266 37h0M276 37h0M286 37h0M230 47h0M241 47h0M251 47h0M261 47h0M271 47h0M281 47h0M474 47h0M484 47h0M494 47h0M504 47h0M514 47h0M524 47h0M534 47h0M544 47h0M555 47h0M565 47h0M575 47h0M585 47h0M23 57h0M33 57h0M43 57h0M53 57h0M63 57h0M73 57h0M84 57h0M94 57h0M104 57h0M114 57h0M124 57h0M134 57h0M236 57h0M246 57h0M256 57h0M357 57h0M367 57h0M377 57h0M387 57h0M398 57h0M408 57h0M418 57h0M428 57h0M438 57h0M448 57h0M458 57h0M468 57h0M479 57h0M489 57h0M499 57h0M509 57h0M519 57h0M529 57h0M539 57h0M550 57h0M560 57h0M570 57h0M580 57h0M590 57h0M600 57h0M610 57h0M620 57h0M631 57h0M641 57h0M28 67h0M38 67h0M48 67h0M58 67h0M68 67h0M79 67h0M89 67h0M99 67h0M109 67h0M119 67h0M129 67h0M139 67h0M149 67h0M160 67h0M170 67h0M180 67h0M241 67h0M342 67h0M352 67h0M362 67h0M372 67h0M382 67h0M393 67h0M403 67h0M413 67h0M423 67h0M433 67h0M443 67h0M453 67h0M463 67h0M474 67h0M484 67h0M494 67h0M504 67h0M514 67h0M524 67h0M534 67h0M544 67h0M555 67h0M565 67h0M575 67h0M585 67h0M595 67h0M605 67h0M615 67h0M625 67h0M636 67h0M33 77h0M84 77h0M94 77h0M104 77h0M114 77h0M124 77h0M134 77h0M144 77h0M154 77h0M165 77h0M175 77h0M185 77h0M195 77h0M205 77h0M327 77h0M357 77h0M367 77h0M377 77h0M387 77h0M398 77h0M408 77h0M418 77h0M428 77h0M438 77h0M448 77h0M458 77h0M468 77h0M479 77h0M489 77h0M499 77h0M509 77h0M519 77h0M529 77h0M539 77h0M550 77h0M560 77h0M570 77h0M580 77h0M590 77h0M600 77h0M610 77h0M620 77h0M631 77h0M99 87h0M109 87h0M119 87h0M129 87h0M139 87h0M149 87h0M160 87h0M170 87h0M180 87h0M190 87h0M200 87h0M210 87h0M220 87h0M322 87h0M332 87h0M342 87h0M352 87h0M362 87h0M372 87h0M382 87h0M393 87h0M403 87h0M413 87h0M423 87h0M433 87h0M443 87h0M453 87h0M463 87h0M474 87h0M484 87h0M494 87h0M504 87h0M514 87h0M524 87h0M534 87h0M544 87h0M555 87h0M565 87h0M575 87h0M585 87h0M104 97h0M114 97h0M124 97h0M134 97h0M144 97h0M154 97h0M165 97h0M175 97h0M185 97h0M195 97h0M205 97h0M215 97h0M337 97h0M347 97h0M357 97h0M367 97h0M377 97h0M387 97h0M398 97h0M408 97h0M418 97h0M428 97h0M438 97h0M448 97h0M458 97h0M468 97h0M479 97h0M489 97h0M499 97h0M509 97h0M519 97h0M529 97h0M539 97h0M550 97h0M560 97h0M570 97h0M580 97h0M109 107h0M119 107h0M129 107h0M139 107h0M149 107h0M160 107h0M170 107h0M180 107h0M190 107h0M200 107h0M332 107h0M352 107h0M362 107h0M372 107h0M393 107h0M403 107h0M413 107h0M423 107h0M433 107h0M443 107h0M453 107h0M463 107h0M474 107h0M484 107h0M494 107h0M504 107h0M514 107h0M524 107h0M534 107h0M544 107h0M555 107h0M565 107h0M575 107h0M595 107h0M104 117h0M114 117h0M124 117h0M134 117h0M144 117h0M154 117h0M165 117h0M175 117h0M185 117h0M317 117h0M327 117h0M387 117h0M398 117h0M408 117h0M418 117h0M428 117h0M438 117h0M448 117h0M458 117h0M468 117h0M479 117h0M489 117h0M499 117h0M509 117h0M519 117h0M529 117h0M539 117h0M550 117h0M560 117h0M570 117h0M590 117h0M119 127h0M129 127h0M139 127h0M149 127h0M160 127h0M170 127h0M180 127h0M322 127h0M332 127h0M342 127h0M403 127h0M413 127h0M423 127h0M433 127h0M443 127h0M453 127h0M463 127h0M474 127h0M484 127h0M494 127h0M504 127h0M514 127h0M524 127h0M534 127h0M544 127h0M555 127h0M124 137h0M134 137h0M144 137h0M154 137h0M165 137h0M175 137h0M317 137h0M327 137h0M337 137h0M347 137h0M357 137h0M367 137h0M377 137h0M387 137h0M398 137h0M408 137h0M418 137h0M428 137h0M438 137h0M448 137h0M458 137h0M468 137h0M479 137h0M489 137h0M499 137h0M509 137h0M519 137h0M529 137h0M539 137h0M550 137h0M129 147h0M139 147h0M149 147h0M311 147h0M322 147h0M332 147h0M342 147h0M352 147h0M362 147h0M372 147h0M382 147h0M393 147h0M403 147h0M413 147h0M423 147h0M453 147h0M463 147h0M474 147h0M484 147h0M494 147h0M504 147h0M514 147h0M524 147h0M534 147h0M544 147h0M555 147h0M144 157h0M306 157h0M317 157h0M327 157h0M337 157h0M347 157h0M357 157h0M367 157h0M377 157h0M387 157h0M398 157h0M408 157h0M418 157h0M428 157h0M468 157h0M479 157h0M489 157h0M509 157h0M519 157h0M529 157h0M160 167h0M170 167h0M301 167h0M311 167h0M322 167h0M332 167h0M342 167h0M352 167h0M362 167h0M372 167h0M382 167h0M393 167h0M403 167h0M413 167h0M423 167h0M474 167h0M524 167h0M175 177h0M195 177h0M205 177h0M306 177h0M317 177h0M327 177h0M337 177h0M347 177h0M357 177h0M367 177h0M377 177h0M387 177h0M398 177h0M408 177h0M418 177h0M190 187h0M200 187h0M210 187h0M220 187h0M322 187h0M332 187h0M342 187h0M352 187h0M362 187h0M372 187h0M382 187h0M393 187h0M403 187h0M413 187h0M185 197h0M195 197h0M205 197h0M215 197h0M225 197h0M236 197h0M347 197h0M357 197h0M367 197h0M377 197h0M387 197h0M398 197h0M408 197h0M190 207h0M200 207h0M210 207h0M220 207h0M230 207h0M241 207h0M251 207h0M352 207h0M362 207h0M372 207h0M382 207h0M393 207h0M403 207h0M524 207h0M534 207h0M544 207h0M185 217h0M195 217h0M205 217h0M215 217h0M225 217h0M236 217h0M246 217h0M256 217h0M357 217h0M367 217h0M377 217h0M387 217h0M398 217h0M550 217h0M200 227h0M210 227h0M220 227h0M230 227h0M241 227h0M251 227h0M261 227h0M362 227h0M372 227h0M382 227h0M393 227h0M403 227h0M585 227h0M595 227h0M205 237h0M215 237h0M225 237h0M236 237h0M246 237h0M256 237h0M357 237h0M367 237h0M377 237h0M387 237h0M398 237h0M418 237h0M570 237h0M580 237h0M590 237h0M600 237h0M200 247h0M210 247h0M220 247h0M230 247h0M241 247h0M251 247h0M362 247h0M372 247h0M382 247h0M393 247h0M413 247h0M544 247h0M555 247h0M565 247h0M575 247h0M585 247h0M595 247h0M605 247h0M205 257h0M215 257h0M225 257h0M236 257h0M367 257h0M377 257h0M387 257h0M550 257h0M560 257h0M570 257h0M580 257h0M590 257h0M600 257h0M610 257h0M200 267h0M210 267h0M220 267h0M230 267h0M362 267h0M372 267h0M382 267h0M544 267h0M555 267h0M565 267h0M575 267h0M585 267h0M595 267h0M605 267h0M205 278h0M215 278h0M225 278h0M590 278h0M600 278h0M610 278h0M200 288h0M210 288h0M656 288h0M195 298h0M205 298h0M200 308h0";

function MapPin({
  x,
  y,
  label,
  sublabel,
  align = "center",
}: {
  x: number;
  y: number;
  label: string;
  sublabel: string;
  align?: "left" | "center" | "right";
}) {
  const pillWidth = 118;
  const pillX =
    align === "left" ? x - 18 : align === "right" ? x - pillWidth + 18 : x - pillWidth / 2;

  return (
    <g>
      {/* Subtle ground ring */}
      <circle cx={x} cy={y} r="14" fill="var(--palette-jade)" fillOpacity="0.18" />
      <circle cx={x} cy={y} r="5" fill="var(--palette-jade)" />

      {/* Crisp pin drop */}
      <path
        d={`M${x} ${y - 2} C${x - 9} ${y - 12}, ${x - 10} ${y - 24}, ${x} ${y - 24} C${x + 10} ${y - 24}, ${x + 9} ${y - 12}, ${x} ${y - 2}Z`}
        fill="var(--palette-deep-jade)"
        stroke="var(--palette-ivory)"
        strokeWidth="1.5"
      />
      <circle cx={x} cy={y - 15} r="3.5" fill="var(--palette-ivory)" />

      {/* Callout badge */}
      <rect
        x={pillX}
        y={y - 62}
        width={pillWidth}
        height="34"
        rx="6"
        fill="var(--palette-deep-forest)"
        stroke="var(--palette-jade)"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      <text
        x={pillX + pillWidth / 2}
        y={y - 47}
        textAnchor="middle"
        fill="var(--palette-ivory)"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-code-stack)"
        letterSpacing="0.06em"
      >
        {label}
      </text>
      <text
        x={pillX + pillWidth / 2}
        y={y - 35}
        textAnchor="middle"
        fill="var(--palette-mineral)"
        fillOpacity="0.85"
        fontSize="9"
        fontFamily="var(--font-body-stack)"
      >
        {sublabel}
      </text>
    </g>
  );
}

function DottedWorldMap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 680 330"
      className="w-full"
      fill="none"
    >
      <defs>
        <linearGradient id="global-route-arc" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="var(--palette-jade)" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="var(--palette-mineral)" />
          <stop offset="1" stopColor="var(--palette-jade)" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Optimized hex-grid world continents */}
      <path
        d={WORLD_MAP_DOTS_PATH}
        stroke="var(--palette-mineral)"
        strokeOpacity="0.28"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Connecting arc: Virginia, US ↔ Lahore, Pakistan */}
      <path
        d="M185 119 C280 42, 374 48, 469 132"
        stroke="url(#global-route-arc)"
        strokeWidth="1.75"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />

      <MapPin
        x={185}
        y={119}
        label="VIRGINIA, US"
        sublabel="Registered LLC"
        align="center"
      />
      <MapPin
        x={469}
        y={132}
        label="LAHORE, PK"
        sublabel="Engineering base"
        align="center"
      />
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
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Eyebrow light>{companyGlobalPresenceContent.eyebrow}</Eyebrow>
          <h2
            id="company-global-title"
            className="typography-h2 mt-3 text-balance text-foreground-inverse"
          >
            {companyGlobalPresenceContent.heading}
          </h2>
          <p className="typography-body mt-5 max-w-[50ch] text-mineral">
            {companyGlobalPresenceContent.description}
          </p>

          <div className="mt-8 grid gap-6 border-t border-mineral/20 pt-6 sm:grid-cols-2">
            {companyGlobalPresenceContent.locations.map((location) => (
              <div key={location.id} className="space-y-2">
                <p className="typography-label text-accent">{location.label}</p>
                <h3 className="typography-h5 text-foreground-inverse">
                  {location.region}
                </h3>
                <ul className="space-y-1">
                  {location.details.map((detail) => (
                    <li
                      key={detail}
                      className="typography-body-small flex items-start gap-2 text-mineral"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <ul className="mt-7 grid gap-x-6 gap-y-2 border-t border-mineral/15 pt-5 sm:grid-cols-2">
            {companyGlobalPresenceContent.themes.map((theme) => (
              <li
                key={theme}
                className="typography-caption flex items-center gap-2 text-mineral/85"
              >
                <span aria-hidden="true" className="text-accent">
                  —
                </span>
                <span>{theme}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-mineral/15 bg-forest/40 p-4 sm:p-6">
            <DottedWorldMap />
          </div>
        </div>
      </div>
    </section>
  );
}
