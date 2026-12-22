import { Check } from "lucide-react";
import { phases } from "../data";
import { SiteContainer } from "@/components/ui";

export function DeliveryTimelineSection() {
  return (
    <section className="section bg-white">
      <SiteContainer>
        <div className="section-heading">
          <p className="eyebrow">FROM FIRST CONVERSATION TO WHAT’S NEXT</p>
          <h2>A steady rhythm you can count on.</h2>
          <p className="section-lede">
            The right amount of structure to keep quality high and decisions
            moving.
          </p>
        </div>
        <div className="mx-auto max-w-[1060px]">
          {phases.map(({ number, icon: Icon, title, time, text, outputs }, index) => (
            <article
              className="grid grid-cols-[43px_minmax(0,1fr)] gap-2.5 sm:grid-cols-[66px_minmax(0,1fr)] sm:gap-[18px]"
              key={title}
            >
              <div className="flex flex-col items-center">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-brand-border bg-brand-tint text-xs font-bold text-brand-hover">
                  {number}
                </span>
                {index < phases.length - 1 && (
                  <i
                    aria-hidden="true"
                    className="mt-[7px] min-h-9 w-px flex-1 bg-slate-200"
                  />
                )}
              </div>
              <div className="mb-[18px] rounded-[13px] border border-line p-[17px_15px] sm:mb-[30px] sm:p-[22px_25px]">
                <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-[15px]">
                  <div className="flex items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-brand-tint text-brand-hover">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="type-card-title-compact mb-0 text-ink">
                      {title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-sm font-medium text-muted">
                    {time}
                  </span>
                </div>
                <p className="my-[15px] max-w-[710px] type-body text-ink-soft">
                  {text}
                </p>
                <div className="border-t border-line pt-3">
                  <span className="text-xs font-bold tracking-[0.1em] text-muted">
                    YOU CAN EXPECT
                  </span>
                  <div className="mt-2 grid gap-2 sm:flex sm:flex-wrap sm:gap-x-[18px] sm:gap-y-2.5">
                    {outputs.map((item) => (
                      <span
                        className="inline-flex items-start gap-1.5 type-body text-ink-soft"
                        key={item}
                      >
                        <Check
                          className="mt-1 shrink-0 text-success-strong"
                          size={15}
                          aria-hidden="true"
                        />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
