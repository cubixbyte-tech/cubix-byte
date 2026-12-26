import { Search, Network, Code2, Activity } from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";
import { delivery } from "@/content/services/overview";

const icons = [Search, Network, Code2, Activity];

export function ServicesProcess() {
  return (
    <section
      id="delivery"
      className="relative isolate my-10 scroll-mt-20 py-16 before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-mineral/50"
    >
      <Eyebrow>Delivery approach</Eyebrow>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h2 className="typography-h2 text-balance">
          From the first question to the next release
        </h2>
        <ButtonLink href="/company#process" variant="outline">
          Explore our process
        </ButtonLink>
      </div>
      <div className="relative mt-12">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 160"
          preserveAspectRatio="none"
          className="absolute top-1/2 hidden h-40 w-full -translate-y-1/2 overflow-visible text-primary lg:block"
          fill="none"
        >
          <path
            id="delivery-curve"
            d="M0 138 H100 C200 138 200 22 300 22 S400 138 500 138 S600 22 700 22 H800"
            stroke="currentColor"
            strokeWidth="2"
          />
          <use
            href="#delivery-curve"
            stroke="var(--palette-jade)"
            strokeWidth="12"
            opacity=".14"
          />
        </svg>
        <ol className="lg:grid lg:grid-cols-4">
          {delivery.map(([name, copy], index) => {
            const Icon = icons[index];
            return (
              <li
                key={name}
                className="group relative flex flex-col pl-16 pb-10 last:pb-0 max-lg:before:absolute max-lg:before:inset-y-0 max-lg:before:left-6 max-lg:before:border-l max-lg:before:border-primary max-lg:last:before:hidden lg:px-4 lg:pb-0 lg:odd:justify-start lg:odd:pb-44 lg:even:justify-end lg:even:pt-44"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 grid size-12 place-items-center rounded-full bg-forest text-jade ring-4 ring-mineral lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:group-odd:top-[calc(50%+3.625rem)] lg:group-even:top-[calc(50%-3.625rem)]"
                >
                  <Icon />
                </span>
                <span
                  aria-hidden="true"
                  className="typography-label mb-2 text-primary"
                >
                  0{index + 1}
                </span>
                <h3 className="typography-h5">{name}</h3>
                <p className="typography-body mt-2 text-muted-foreground">
                  {copy}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
