"use client";
import { useState } from "react";
import {
  AppWindow,
  Workflow,
  Network,
  Database,
  Server,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { architectureLayers } from "@/content/services/details/custom-software-development";

const icons = [AppWindow, Workflow, Network, Database, Server];

export function SoftwareArchitecture() {
  const [active, select] = useState(2);
  const [title, copy, example] = architectureLayers[active];
  const ActiveIcon = icons[active];
  const count = architectureLayers.length;
  return (
    <section
      aria-labelledby="architecture-title"
      className="relative isolate grid items-center gap-10 py-16 mx-[calc(50%_-_50vw)] px-[calc(50vw_-_50%)] bg-mineral/50 lg:grid-cols-[1.12fr_1fr] lg:gap-16"
    >
      <div className="lg:col-start-2">
        <Eyebrow>SYSTEM ARCHITECTURE</Eyebrow>
        <h2 id="architecture-title" className="typography-h2 text-balance">
          Built to connect.
          <span className="block text-primary">Designed to change.</span>
        </h2>
      </div>
      <div
        role="group"
        aria-label="System layers"
        className="relative mx-auto grid aspect-[1.22] w-full max-w-2xl grid-rows-5 py-[4%] lg:col-start-1 lg:row-span-2 lg:row-start-1"
      >
        <svg
          className="pointer-events-none absolute h-full w-full overflow-visible"
          viewBox="0 0 600 500"
          aria-hidden
        >
          <defs>
            <linearGradient id="mineral-face" x2="1" y2="1">
              <stop stopColor="var(--palette-mineral)" />
              <stop offset=".54" stopColor="var(--palette-ivory)" />
              <stop
                offset="1"
                stopColor="var(--palette-jade)"
                stopOpacity=".32"
              />
            </linearGradient>
            <linearGradient id="jade-face" x2="1" y2="1">
              <stop stopColor="var(--palette-deep-jade)" />
              <stop offset=".6" stopColor="var(--palette-jade)" />
              <stop offset="1" stopColor="var(--palette-mineral)" />
            </linearGradient>
            <linearGradient id="edge">
              <stop stopColor="var(--palette-deep-jade)" />
              <stop offset=".48" stopColor="var(--palette-mineral)" />
              <stop offset="1" stopColor="var(--palette-deep-jade)" />
            </linearGradient>
            <path
              id="plate"
              d="M-145 -9 -19 -65 Q0 -73 19 -65 L145 -9 Q163 0 145 9 L19 65 Q0 73 -19 65 L-145 9 Q-163 0 -145 -9Z"
            />
            <pattern
              id="draft"
              width="96"
              height="44"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 0L96 44M96 0L0 44"
                stroke="var(--palette-forest)"
                opacity=".06"
                fill="none"
              />
            </pattern>
          </defs>
          <rect width="600" height="500" fill="url(#draft)" />
          <path
            d="M270 76V427M548 76V427"
            stroke="var(--palette-deep-jade)"
            opacity=".45"
            strokeDasharray="3 5"
          />
          {architectureLayers.map((layer, i) => {
            const Icon = icons[i];
            return (
              <g key={layer[0]} transform={`translate(410 ${66 + 90 * i})`}>
                <use
                  href="#plate"
                  y="14"
                  fill={
                    i === active ? "var(--palette-deep-jade)" : "url(#edge)"
                  }
                />
                <use
                  href="#plate"
                  fill={i === active ? "url(#jade-face)" : "url(#mineral-face)"}
                  stroke="var(--palette-white)"
                  strokeWidth="2"
                />
                <Icon
                  x="-24"
                  y="-27"
                  width="48"
                  height="48"
                  color={
                    i === active
                      ? "var(--palette-forest)"
                      : "var(--palette-deep-jade)"
                  }
                  strokeWidth={1.6}
                />
              </g>
            );
          })}
        </svg>
        {architectureLayers.map(([name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            aria-controls="layer-details"
            onClick={() => select(i)}
            className="relative flex min-h-11 cursor-pointer items-center gap-1 text-left text-xs font-semibold hover:text-primary aria-pressed:font-bold aria-pressed:text-primary sm:gap-3 sm:text-lg"
          >
            <span className="typography-label hidden sm:inline">0{i + 1}</span>
            {name}
            <span
              aria-hidden
              className="absolute left-[45%] size-2 rounded-full bg-current"
            />
            <span
              aria-hidden
              className="h-px flex-1 bg-current opacity-60 mr-[55%]"
            />
          </button>
        ))}
      </div>
      <div className="lg:self-start">
        <div className="flex items-center gap-3 border-y border-border-strong py-3">
          <span className="mr-auto font-mono font-semibold">
            0{active + 1} / 0{count}
          </span>
          <Button
            aria-label="Previous layer"
            variant="outline"
            className="size-11 p-0"
            onClick={() => select((active + count - 1) % count)}
          >
            <ArrowLeft aria-hidden />
          </Button>
          <Button
            aria-label="Next layer"
            variant="outline"
            className="size-11 p-0"
            onClick={() => select((active + 1) % count)}
          >
            <ArrowRight aria-hidden />
          </Button>
        </div>
        <div
          id="layer-details"
          aria-live="polite"
          aria-atomic="true"
          className="mt-6 min-h-56"
        >
          <h3 className="typography-h3">{title}</h3>
          <p className="typography-body-large mt-4">{copy}</p>
          <p className="mt-6 flex items-center gap-3 font-semibold">
            <ActiveIcon aria-hidden className="shrink-0 text-primary" />
            {example}
          </p>
        </div>
      </div>
    </section>
  );
}
