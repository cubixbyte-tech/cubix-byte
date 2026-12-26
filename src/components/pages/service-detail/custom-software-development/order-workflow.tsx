"use client";
import { useState } from "react";
import { Check, ArrowRight, RotateCcw } from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { scenarios } from "@/content/services/details/custom-software-development";

function OrderPath({
  question,
  review,
  step,
}: {
  question: string;
  review: boolean;
  step: number;
}) {
  const active = "var(--palette-jade)",
    muted = "var(--palette-mineral)";
  const outcome = review ? "Manual review" : "Update order";
  return (
    <div
      aria-hidden
      className="grid place-items-center bg-[radial-gradient(var(--palette-forest)_1px,transparent_1px)] bg-size-[16px_16px]"
    >
      <svg
        viewBox="0 0 690 320"
        className="hidden w-full sm:block"
        fill="none"
        stroke={muted}
        strokeWidth="2"
      >
        <g stroke={active}>
          <rect x="6" y="132" width="125" height="56" rx="10" />
          <path d="M131 160H156m-9-7 9 7-9 7" />
          <path
            d="M158 160 244 80 330 160 244 240Z"
            fill="var(--palette-forest)"
          />
        </g>
        {[true, false].map((yes, i) => {
          const y = yes ? 68 : 252,
            chosen = step > 0 && yes === review;
          return (
            <g
              key={i}
              className="motion-safe:transition-colors duration-normal"
              opacity={chosen ? 1 : 0.72}
              stroke={chosen ? active : muted}
            >
              <path
                d={`M288 ${yes ? 121 : 199} Q305 ${y} 332 ${y} H372m-9 -7 9 7-9 7`}
              />
              <rect
                x="374"
                y={y - 26}
                width="150"
                height="52"
                rx="10"
                fill={chosen ? "var(--palette-forest)" : "none"}
              />
              <g textAnchor="middle" stroke="none" fill={muted} fontSize="17">
                <text x="336" y={y - 14}>
                  {yes ? "Yes" : "No"}
                </text>
                <text x="449" y={y + 6}>
                  {yes ? "Manual review" : "Update order"}
                </text>
              </g>
              {chosen && (
                <>
                  <circle cx="336" cy={y} r="6" fill={muted} />
                  <path
                    strokeDasharray={step === 2 ? "none" : "5 5"}
                    d={`M524 ${y}H558m-9-7 9 7-9 7`}
                  />
                  <rect
                    x="560"
                    y={y - 26}
                    width="124"
                    height="52"
                    rx="10"
                    stroke={step === 2 ? active : muted}
                  />
                  <text
                    x="622"
                    y={y + 6}
                    fill={muted}
                    stroke="none"
                    textAnchor="middle"
                    fontSize="17"
                  >
                    Audit record
                  </text>
                </>
              )}
            </g>
          );
        })}
        <g textAnchor="middle" fontSize="17" fill={muted} stroke="none">
          <text x="68" y="156">
            Change
            <tspan x="68" dy="20">
              requested
            </tspan>
          </text>
          <text x="244" y={question.includes(" ") ? 155 : 166}>
            {question.split(" ").map((word, i) => (
              <tspan key={word} x="244" dy={i ? 20 : 0}>
                {word}
              </tspan>
            ))}
          </text>
        </g>
      </svg>
      <ol className="w-full border-l border-jade pl-5 sm:hidden">
        {[
          "Change requested",
          question + " " + (review ? "Yes" : "No"),
          outcome,
          "Audit record",
        ].map((name, i) => (
          <li
            key={name}
            className={
              "py-2 " +
              (i === step + 1 ? "font-bold text-jade" : "text-mineral")
            }
          >
            {name}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function OrderWorkflow() {
  const [selected, select] = useState(1),
    [step, setStep] = useState(1);
  const current = scenarios[selected];
  const stages = [
    "Check order",
    current.review ? "Manual review" : "Update order",
    "Audit record",
  ];
  return (
    <section
      data-surface="inverse"
      aria-labelledby="order-title"
      className="relative isolate py-16 text-ivory mx-[calc(50%_-_50vw)] px-[calc(50vw_-_50%)] bg-surface-inverse"
    >
      <Eyebrow light>ILLUSTRATIVE WORKFLOW</Eyebrow>
      <h2 id="order-title" className="typography-h2 text-balance">
        One customer request. One connected system.
      </h2>
      <p className="typography-body-large mt-4 text-mineral">
        Choose an order status to see when a date change needs approval.
      </p>
      <div
        role="group"
        aria-label="Order scenario"
        className="my-8 flex flex-wrap gap-3"
      >
        {scenarios.map(({ label }, i) => (
          <Button
            key={label}
            variant="quiet"
            aria-pressed={i === selected}
            className="border-mineral/70 text-ivory hover:bg-forest aria-pressed:border-jade aria-pressed:bg-jade aria-pressed:text-deep-forest max-sm:w-full"
            onClick={() => {
              select(i);
              setStep(1);
            }}
          >
            {label}
          </Button>
        ))}
      </div>
      <div className="grid items-stretch gap-8 lg:grid-cols-[1.65fr_1fr]">
        <OrderPath
          question={current.question}
          review={current.review}
          step={step}
        />
        <div
          data-surface="light"
          className="flex flex-col rounded-lg bg-ivory [--focus-ring-inverse:var(--palette-deep-jade)] p-5 text-forest md:p-8"
        >
          <div aria-live="polite" aria-atomic="true" className="flex-1">
            <span className="typography-label">
              ORDER / 1048 · STEP {step + 1} OF 3
            </span>
            <h3 className="typography-h4 my-3">{stages[step]}</h3>
            <span className="rounded-full bg-mineral px-3 py-1 text-sm font-semibold">
              {current.status}
            </span>
            <ul className="my-6 min-h-24 space-y-3">
              {(step === 0
                ? [current.question + " " + (current.review ? "Yes" : "No")]
                : step === 1
                  ? current.events
                  : [...current.events, "Decision history saved"]
              ).map((event) => (
                <li key={event} className="flex items-start gap-3">
                  <Check
                    aria-hidden
                    className="mt-1 size-5 shrink-0 rounded-full bg-primary p-1 text-ivory"
                  />
                  {event}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-strong pt-4">
            <Button variant="quiet" className="px-2" onClick={() => setStep(0)}>
              <RotateCcw aria-hidden size={16} />
              Reset
            </Button>
            <Button onClick={() => setStep((step + 1) % 3)}>
              {step === 2 ? "Replay" : "Next step"}
              <ArrowRight aria-hidden size={16} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
