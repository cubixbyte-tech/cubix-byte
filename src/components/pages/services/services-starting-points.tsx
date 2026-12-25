import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { services } from "@/config/navigation";
import { Eyebrow } from "@/components/ui";
import { pathways } from "./content";

export function ServicesStartingPoints() {
  return (
    <section id="start" className="scroll-mt-24 py-16 md:py-24">
      <Eyebrow>Choose a direction</Eyebrow>
      <h2 className="typography-h2 mb-9 max-w-[24ch] text-balance">
        What are you trying to move forward?
      </h2>
      <div className="divide-y divide-border-strong border-y border-border-strong">
        {pathways.map(({ goal, question, guidance, routes }, i) => (
          <details
            key={goal}
            name="service-goal"
            open={i === 0}
            className="group open:bg-surface-muted"
          >
            <summary className="flex cursor-pointer items-center gap-4 px-2 py-6 hover:underline md:px-4">
              <span
                className="typography-label text-primary"
                aria-hidden="true"
              >
                0{i + 1}
              </span>
              <h3 className="typography-h5 grow">{goal}</h3>
              <ChevronDown
                className="size-5 shrink-0 text-primary group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="grid gap-5 px-4 pb-7 md:grid-cols-[1.4fr_1fr] md:gap-12 md:pr-6 md:pl-14">
              <div>
                <strong>{question}</strong>
                <p className="typography-body mt-2 text-muted-foreground">
                  {guidance}
                </p>
              </div>
              <ul className="space-y-2 border-l-2 border-primary pl-5">
                {routes.map((slug) => {
                  const url = "/services/" + slug;
                  return (
                    <li key={slug}>
                      <Link
                        className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                        href={url}
                      >
                        {services
                          .filter((item) => item.href === url)
                          .map((item) => item.label)
                          .join(" & ")}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 shrink-0"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
