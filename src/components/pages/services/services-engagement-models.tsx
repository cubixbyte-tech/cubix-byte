import {
  Compass,
  PackageCheck,
  RefreshCw,
  UserPlus,
  Users,
} from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { models } from "@/content/services/overview";

const icons = [PackageCheck, Users, UserPlus, Compass, RefreshCw];

export function ServicesEngagementModels() {
  return (
    <section
      id="models"
      className="relative isolate my-12 grid scroll-mt-24 gap-10 py-16 text-foreground before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-mineral/50 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24"
    >
      <div className="relative">
        <Eyebrow>Engagement models</Eyebrow>
        <h2 className="typography-h2 text-balance lg:max-w-[12ch]">
          How the work <span className="text-primary">can begin</span>
        </h2>
        <svg
          aria-hidden="true"
          viewBox="0 0 400 320"
          className="mt-12 hidden w-full max-w-sm text-primary lg:block"
        >
          <defs>
            <linearGradient id="model-plane" x2="1" y2="1">
              <stop stopColor="var(--palette-jade)" stopOpacity=".7" />
              <stop
                offset="1"
                stopColor="var(--palette-forest)"
                stopOpacity=".25"
              />
            </linearGradient>
          </defs>
          <g
            fill="none"
            stroke="currentColor"
            opacity=".45"
            strokeDasharray="3 5"
          >
            <path d="M32 94v132M200 12v296M368 94v132M116 53v214M284 53v214" />
            <ellipse cx="200" cy="207" rx="198" ry="98" />
          </g>
          {models.map(([name], index) => (
            <g key={name} transform={`translate(200 ${226 - index * 33})`}>
              <path
                d="M-168 0 0-82 168 0 0 82Z"
                fill="url(#model-plane)"
                stroke="currentColor"
              />
              <path
                d="M-168 0 0 82 168 0"
                fill="none"
                stroke="var(--palette-mineral)"
                opacity=".65"
              />
              <circle cy="82" r="4" fill="var(--palette-ivory)" />
            </g>
          ))}
          <path
            d="M136 94 200 63 264 94 200 125Z"
            fill="none"
            stroke="currentColor"
          />
          <path
            d="M176 94 200 82 224 94 200 106Z"
            fill="var(--palette-ivory)"
          />
        </svg>
      </div>
      <ul className="divide-y divide-forest/20">
        {models.map(([name, fit, role], index) => {
          const Icon = icons[index];
          return (
            <li
              key={name}
              className="grid gap-4 py-7 first:pt-0 last:pb-0 sm:grid-cols-[auto_1fr] sm:gap-x-6"
            >
              <Icon
                aria-hidden="true"
                className="size-7 text-primary"
                strokeWidth={1.5}
              />
              <h3 className="typography-h4">{name}</h3>
              <dl className="grid gap-4 sm:col-start-2 sm:grid-cols-2 sm:gap-8">
                <div>
                  <dt className="typography-label mb-1 text-primary">
                    Choose this when
                  </dt>
                  <dd className="typography-body text-muted-foreground">{fit}</dd>
                </div>
                <div>
                  <dt className="typography-label mb-1 text-primary">Your role</dt>
                  <dd className="typography-body text-muted-foreground">{role}</dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
