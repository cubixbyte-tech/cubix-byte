"use client";
import { useState } from "react";
import Image from "next/image";
import {
  Search,
  Layers,
  Code2,
  Rocket,
  ChartColumn,
  ShieldCheck,
  Activity,
  GitBranch,
} from "lucide-react";
import { Eyebrow } from "@/components/ui";
import {
  delivery,
  stack,
  ownership,
} from "@/content/services/details/custom-software-development";

const stages = [Search, Layers, Code2, Rocket, ChartColumn];
const controls = [ShieldCheck, Activity, GitBranch];

export function SoftwareDelivery() {
  const [active, select] = useState(0);
  return (
    <section className="relative isolate py-16 mx-[calc(50%_-_50vw)] px-[calc(50vw_-_50%)] bg-mineral/50">
      <Eyebrow>DELIVERY PROCESS</Eyebrow>
      <h2 className="typography-h2 text-balance">
        From discovery to a working system.
      </h2>
      <div
        role="group"
        aria-label="Delivery stage"
        className="relative mt-8 grid gap-4 before:absolute before:inset-y-8 before:left-7 before:w-px before:bg-primary lg:h-80 lg:grid-cols-5 lg:items-center lg:gap-0 lg:before:hidden"
      >
        <svg
          viewBox="0 0 1000 120"
          preserveAspectRatio="none"
          aria-hidden
          className="absolute hidden h-[120px] w-full text-primary lg:block"
        >
          <path
            d="M0 60 Q50 28 100 28 C200 28 200 92 300 92 S400 28 500 28 S600 92 700 92 S800 28 900 28 Q950 28 1000 60"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        {delivery.map(([name, result], i) => {
          const Icon = stages[i];
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active === i}
              onClick={() => select(i)}
              className="group relative flex cursor-pointer motion-safe:transition-colors duration-normal items-center gap-4 text-left lg:justify-center lg:text-center lg:even:-translate-y-8 lg:odd:translate-y-8"
            >
              <span className="grid size-14 shrink-0 place-items-center bg-surface text-primary [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] motion-safe:transition-colors duration-normal group-hover:bg-mineral group-aria-pressed:bg-primary group-aria-pressed:text-ivory">
                <Icon aria-hidden />
              </span>
              <span
                className={
                  i % 2
                    ? "lg:absolute lg:bottom-full lg:mb-5"
                    : "lg:absolute lg:top-full lg:mt-5"
                }
              >
                <span
                  aria-hidden
                  className="typography-h2 absolute -top-6 right-0 hidden text-primary/10 lg:block"
                >
                  0{i + 1}
                </span>
                <span className="typography-h5 block group-aria-pressed:text-primary">
                  {name}
                </span>
                <span className="text-sm">{result}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p
        aria-live="polite"
        className="mt-8 max-w-3xl border-l-2 border-primary pl-5 lg:mx-auto lg:mt-0"
      >
        <strong>{delivery[active][1]} · </strong>
        {delivery[active][2]}
      </p>
    </section>
  );
}

function Records({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <dl className="mt-6">
      {rows.map(([key, value]) => (
        <div
          key={key}
          className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-current/20 py-4"
        >
          <dt>{key}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SoftwareStack() {
  const [index, setIndex] = useState(1),
    item = stack[index];
  return (
    <section>
      <Eyebrow>TECHNOLOGY</Eyebrow>
      <h2 className="typography-h2">What belongs in your stack?</h2>
      <div
        role="group"
        aria-label="Technology layer"
        className="mt-8 flex justify-between gap-2 border-b border-border text-sm sm:justify-start sm:gap-10 sm:text-base"
      >
        {stack.map(({ label }, i) => (
          <button
            type="button"
            key={label}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className="cursor-pointer motion-safe:transition-colors duration-fast border-b-2 border-transparent py-4 font-semibold hover:text-primary aria-pressed:border-primary aria-pressed:text-primary"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid items-center gap-6 md:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[3/2]">
          <Image
            src={`/services/custom-software-development/${item.image}.webp`}
            fill
            sizes="(min-width: 1440px) 624px, (min-width: 768px) 45vw, 92vw"
            alt=""
            className="object-contain mix-blend-multiply"
          />
        </div>
        <div aria-live="polite" aria-atomic="true" className="max-w-lg">
          <Eyebrow>ORDER / 1048</Eyebrow>
          <h3 className="typography-h3">{item.title}</h3>
          <p className="typography-body-large mt-4">{item.description}</p>
          <Records rows={item.rows} />
        </div>
      </div>
    </section>
  );
}

export function SoftwareOwnership() {
  const [index, setIndex] = useState(0),
    item = ownership[index],
    Icon = controls[index];
  return (
    <section
      data-surface="inverse"
      className="relative isolate grid items-center gap-12 py-16 text-ivory mx-[calc(50%_-_50vw)] px-[calc(50vw_-_50%)] bg-deep-forest lg:grid-cols-2 lg:py-24"
    >
      <div>
        <Eyebrow light>SECURITY &amp; OWNERSHIP</Eyebrow>
        <h2 className="typography-h2 max-w-[19ch] text-balance">
          Who controls the system after launch?
        </h2>
        <div
          role="group"
          aria-label="Ownership topic"
          className="mt-8 grid max-w-lg gap-2"
        >
          {ownership.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className="flex cursor-pointer items-center gap-4 rounded-lg border border-mineral/30 p-4 text-left font-semibold hover:border-jade aria-pressed:bg-jade aria-pressed:text-deep-forest"
            >
              <span className="typography-label">0{i + 1}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div
        aria-live="polite"
        aria-atomic="true"
        className="relative mx-auto my-6 w-[90%] max-w-md rounded-2xl border border-jade bg-forest p-5 shadow-lg before:absolute before:inset-0 before:-z-10 before:-rotate-6 before:rounded-2xl before:border before:border-jade/60 before:bg-jade/10 after:absolute after:inset-0 after:-z-10 after:rotate-6 after:rounded-2xl after:border after:border-jade/40 after:bg-jade/10 sm:p-10"
      >
        <Icon aria-hidden className="mb-6 size-10 text-jade" />
        <h3 className="typography-h4">{item.title}</h3>
        <Records rows={item.rows} />
        <p className="typography-label mt-5 text-mineral">
          {item.caption} · Order 1048
        </p>
      </div>
    </section>
  );
}
