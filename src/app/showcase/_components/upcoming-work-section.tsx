import { SiteContainer } from "@/components/ui";

const upcomingStories = [
  {
    title: "Customer self-service portal",
    description:
      "A clearer way to find answers, manage requests and stay up to date.",
    art: [
      "top-5 left-[27%] h-20 w-[110px] rotate-[-8deg] shadow-[22px_16px_0_-7px_rgba(255,255,255,0.75),22px_16px_0_-6px_rgba(66,109,190,0.16)]",
      "top-[37px] left-[36%] h-[59px] w-[100px] rotate-[7deg]",
    ],
    background: "bg-[#f4f7fc]",
  },
  {
    title: "Smarter back-office workflows",
    description:
      "Less manual follow-up across a growing team and its everyday tools.",
    art: [
      "top-[18px] left-[17%] h-[29px] w-[150px]",
      "top-[58px] left-[26%] h-12 w-40",
    ],
    background: "bg-[#f5f7fb]",
  },
  {
    title: "A focused product launch",
    description:
      "From early product decisions to a useful first release for real users.",
    art: [
      "top-[25px] left-[28%] h-[72px] w-[94px] rotate-[8deg]",
      "top-[45px] left-[40%] h-[65px] w-24 rotate-[-8deg]",
    ],
    background: "bg-[#f3f7ff]",
  },
];

export function UpcomingWorkSection() {
  return (
    <section className="section bg-[#fafbfd]">
      <SiteContainer>
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:mb-[30px] sm:flex-row sm:items-end sm:gap-[30px]">
          <div>
            <p className="eyebrow">MORE WORK, SHARED SOON</p>
            <h2 className="type-section-title mb-0 text-ink">
              Room for the next story.
            </h2>
          </div>
          <p className="mb-0 max-w-[430px] type-body text-ink-soft">
            We’re preparing more project write-ups. These spaces are
            intentionally marked as upcoming rather than presented as completed
            client work.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {upcomingStories.map((story) => (
            <article
              className="rounded-[13px] border border-line bg-white p-4"
              key={story.title}
            >
              <span className="text-xs font-bold tracking-[0.12em] text-muted">
                UPCOMING CASE STUDY
              </span>
              <div
                className={`relative my-4 h-[150px] overflow-hidden rounded-[9px] border border-line ${story.background} bg-[linear-gradient(rgba(59,96,156,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,96,156,0.05)_1px,transparent_1px)] bg-[size:18px_18px]`}
                aria-hidden="true"
              >
                {story.art.map((position, index) => (
                  <span
                    className={`absolute rounded-xl border border-blue-900/15 bg-white/75 ${position}`}
                    key={`${story.title}-${index}`}
                  />
                ))}
              </div>
              <h3 className="type-card-title mb-2 text-ink">
                {story.title}
              </h3>
              <p className="mb-0 min-h-10 type-body text-ink-soft">
                {story.description}
              </p>
              <span className="mt-3.5 inline-flex rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-muted">
                Story in preparation
              </span>
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
