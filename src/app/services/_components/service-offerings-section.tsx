import { Check } from "lucide-react";
import { offerings } from "../data";

export function ServiceOfferingsSection() {
  return (
    <section className="bg-[#f7f9fc] py-16 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-5 px-6 lg:px-12">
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
              className="grid gap-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-10 lg:p-10"
              id={`service-${number}`}
              key={title}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-grid size-11 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold tracking-[0.12em] text-slate-400">
                    {number}
                  </span>
                </div>
                <h2 className="mt-5 mb-2 text-2xl leading-tight font-bold tracking-tight text-slate-950 md:text-3xl">
                  {title}
                </h2>
                <p className="mb-0 text-base leading-relaxed font-semibold text-blue-700">
                  {tagline}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
                <p className="mb-6 text-base leading-relaxed text-slate-700">
                  {intro}
                </p>
                <div className="grid gap-6 sm:grid-cols-2 sm:gap-7">
                  <div>
                    <h3 className="mb-3 text-base font-bold text-slate-900">
                      What changes
                    </h3>
                    <ul className="m-0 grid list-none gap-3 p-0">
                      {outcomes.map((item) => (
                        <li
                          className="flex items-start gap-2.5 text-base leading-relaxed text-slate-700"
                          key={item}
                        >
                          <Check
                            className="mt-1 shrink-0 text-emerald-600"
                            size={18}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-3 text-base font-bold text-slate-900">
                      What you get
                    </h3>
                    <ul className="m-0 grid list-none gap-3 p-0">
                      {deliverables.map((item) => (
                        <li
                          className="flex items-start gap-2.5 text-base leading-relaxed text-slate-700"
                          key={item}
                        >
                          <Check
                            className="mt-1 shrink-0 text-emerald-600"
                            size={18}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-1 border-t border-slate-200 pt-4 sm:flex-row sm:gap-4">
                  <span className="shrink-0 text-xs leading-relaxed font-bold tracking-[0.1em] text-slate-500">
                    GOOD FIT FOR
                  </span>
                  <p className="mb-0 text-base leading-relaxed text-slate-700">
                    {uses}
                  </p>
                </div>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}
