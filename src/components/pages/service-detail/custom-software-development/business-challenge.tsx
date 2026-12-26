import { CalendarDays, FileText, Users, Warehouse } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { orderRecords } from "@/content/services/details/custom-software-development";

const teams = [Users, Warehouse, FileText];

export function BusinessChallenge() {
  return (
    <section className="grid items-center gap-y-10 lg:grid-cols-[45%_10%_45%]">
      <div>
        <Eyebrow>ILLUSTRATIVE BUSINESS CHALLENGE</Eyebrow>
        <h2 className="typography-h2 text-balance">
          One request.
          <br />
          Three versions{" "}
          <span className="block text-primary">of the truth.</span>
        </h2>
        <p className="typography-body-large mt-5 max-w-[39ch]">
          A customer changes a delivery date. Which version of the order does
          each team see?
        </p>
        <div className="mt-8 w-full max-w-sm drop-shadow-md lg:w-4/5 lg:max-w-none">
          <div className="rounded-lg bg-surface px-6 py-5 [mask-image:radial-gradient(circle_at_left,transparent_5px,black_6px)] [mask-size:100%_24px] sm:px-9">
            <div className="border-b border-border-strong pb-3 font-mono font-semibold tracking-widest">
              ORDER / 1048
            </div>
            <div className="mt-4 flex items-center gap-4">
              <CalendarDays
                className="size-8 shrink-0 text-primary"
                aria-hidden
              />
              <div>
                New delivery date
                <div className="typography-h5 mt-1 flex flex-wrap gap-x-4">
                  <del>
                    <span className="sr-only">Previous date </span>12 May
                  </del>
                  <strong className="text-primary">16 May</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden className="relative hidden self-stretch lg:block">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute right-0 h-full w-[190%] overflow-visible text-primary"
          fill="none"
          stroke="currentColor"
        >
          {[16.67, 50, 83.33].map((y) => (
            <path
              key={y}
              d={`M0 81 C70 81 42 ${y} 100 ${y}`}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <span className="absolute top-[81%] right-[190%] size-3 translate-x-1/2 -translate-y-1/2 rounded-full bg-jade" />
      </div>
      <ul className="relative grid auto-rows-fr max-lg:border-l max-lg:border-primary max-lg:pl-5 divide-y divide-border-strong lg:self-stretch">
        {orderRecords.map(([team, status, copy], i) => {
          const Icon = teams[i];
          return (
            <li
              key={team}
              className="relative flex items-center gap-4 py-6 lg:pl-7"
            >
              <span
                aria-hidden
                className="absolute -left-1.5 size-3 rounded-full bg-jade max-lg:-left-[1.625rem]"
              />
              <Icon
                aria-hidden
                className="size-7 shrink-0 text-primary sm:size-10"
              />
              <div className="grow">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="typography-h4">{team}</h3>
                  <span className="rounded-full bg-mineral px-3 py-1 text-sm font-semibold">
                    {status}
                  </span>
                </div>
                <p className="mt-2">{copy}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
