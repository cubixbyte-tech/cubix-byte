"use client";
import Image from "next/image";
import { defaultPageCta } from "@/content/page-cta";
import { useState } from "react";
import { Check, ArrowUpRight } from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";
import { approaches } from "@/content/services/details/custom-software-development";

export function DecisionExplorer() {
  const [selected, select] = useState(1);
  return (
    <section
      aria-labelledby="approach-title"
      className="relative isolate py-16 before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-mineral/60"
    >
      <Eyebrow>CHOOSING THE RIGHT APPROACH</Eyebrow>
      <h2 id="approach-title" className="typography-h2 text-balance">
        Do you need new software at all?
      </h2>
      <div
        role="tablist"
        aria-label="Software approach"
        className="mt-8 grid grid-cols-3 border-b border-border-strong"
      >
        {approaches.map(({ image, label }, i) => (
          <button
            type="button"
            role="tab"
            key={image}
            id={"tab-" + image}
            aria-controls={"panel-" + image}
            tabIndex={selected === i ? 0 : -1}
            aria-selected={selected === i}
            className="cursor-pointer motion-safe:transition-colors duration-fast border-b-4 border-transparent py-4 text-sm hover:text-primary aria-selected:border-primary aria-selected:font-bold md:py-6 md:text-left md:text-xl"
            onClick={() => select(i)}
            onKeyDown={(e) => {
              const n = approaches.length;
              const next = (
                {
                  ArrowLeft: (i + n - 1) % n,
                  ArrowRight: (i + 1) % n,
                  Home: 0,
                  End: n - 1,
                } as Record<string, number>
              )[e.key];
              if (next === undefined) return;
              e.preventDefault();
              select(next);
              document.getElementById("tab-" + approaches[next].image)?.focus();
            }}
          >
            <span className="typography-label mr-4 hidden md:inline">
              0{i + 1}
            </span>
            {label}
          </button>
        ))}
      </div>
      {approaches.map(({ image, title, copy, benefits, action }, i) => (
        <div
          key={image}
          id={"panel-" + image}
          role="tabpanel"
          aria-labelledby={"tab-" + image}
          hidden={i !== selected}
        >
          {selected === i && (
            <div className="grid items-center gap-6 pt-8 md:grid-cols-[1.15fr_1fr] md:gap-12">
              <div className="relative mx-auto aspect-[5/4] w-full max-w-xl">
                <Image
                  src={
                    "/services/custom-software-development/" + image + ".webp"
                  }
                  fill
                  sizes="(min-width: 1200px) 576px, (min-width:768px) 48vw, 95vw"
                  alt=""
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="typography-h3 max-w-[20ch] text-balance">
                  {title}
                </h3>
                <p className="typography-body-large mt-5 max-w-[44ch]">
                  {copy}
                </p>
                <ul className="my-7 space-y-3">
                  {benefits.map((b) => (
                    <li key={b} className="flex gap-3">
                      <Check aria-hidden className="shrink-0 text-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={defaultPageCta.secondaryAction.href}>
                  {action}
                  <ArrowUpRight aria-hidden size={17} />
                </ButtonLink>
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
