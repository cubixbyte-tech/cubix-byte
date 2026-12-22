import { Check } from "lucide-react";
import { offerings } from "../data";
import { SiteContainer } from "@/components/ui";

export function ServiceOfferingsSection() {
  return (
    <section className="section bg-wash">
      <SiteContainer className="grid gap-5">
        {offerings.map(
          ({
            number,
            icon: Icon,
            title,
            tagline,
            intro,
            outcomes,
            deliverables,
            uses,
          }) => (
            <article
              className="grid gap-7 rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-10 lg:p-10"
              id={`service-${number}`}
              key={title}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-grid size-11 place-items-center rounded-xl border border-brand-border bg-brand-tint text-brand-hover">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold tracking-[0.12em] text-slate-400">
                    {number}
                  </span>
                </div>
                <h2 className="type-section-title-compact mt-5 mb-2 text-ink">
                  {title}
                </h2>
                <p className="mb-0 type-body font-semibold text-brand-hover">
                  {tagline}
                </p>
              </div>

              <div className="border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
                <p className="mb-6 type-body text-ink-soft">
                  {intro}
                </p>
                <div className="grid gap-6 sm:grid-cols-2 sm:gap-7">
                  <div>
                    <h3 className="type-card-title-compact mb-3 text-ink">
                      What changes
                    </h3>
                    <ul className="m-0 grid list-none gap-3 p-0">
                      {outcomes.map((item) => (
                        <li
                          className="flex items-start gap-2.5 type-body text-ink-soft"
                          key={item}
                        >
                          <Check
                            className="mt-1 shrink-0 text-success-strong"
                            size={18}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="type-card-title-compact mb-3 text-ink">
                      What you get
                    </h3>
                    <ul className="m-0 grid list-none gap-3 p-0">
                      {deliverables.map((item) => (
                        <li
                          className="flex items-start gap-2.5 type-body text-ink-soft"
                          key={item}
                        >
                          <Check
                            className="mt-1 shrink-0 text-success-strong"
                            size={18}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-1 border-t border-line pt-4 sm:flex-row sm:gap-4">
                  <span className="shrink-0 text-xs leading-relaxed font-bold tracking-[0.1em] text-muted">
                    GOOD FIT FOR
                  </span>
                  <p className="mb-0 type-body text-ink-soft">
                    {uses}
                  </p>
                </div>
              </div>
            </article>
          ),
        )}
      </SiteContainer>
    </section>
  );
}
