import { ArrowRight, Check } from "lucide-react";
import { SiteContainer } from "@/components/ui";

export function MobileShowcaseSection() {
  return (
    <section className="section overflow-hidden bg-white">
      <SiteContainer className="grid items-center gap-7 lg:grid-cols-2 lg:gap-[70px]">
        <div>
          <p className="eyebrow">02 / MADE FOR THE WHOLE TEAM</p>
          <h2 className="type-section-title mb-0 max-w-[450px] text-ink">
            A familiar experience on every screen.
          </h2>
          <p className="my-[18px] max-w-[430px] type-body text-ink-soft">
            Responsive layouts keep the essentials close: check what needs
            attention, understand the latest update and take the next
            appropriate action.
          </p>
          <ul className="m-0 grid list-none gap-3 p-0">
            <li className="flex items-start gap-2 type-body text-ink-soft">
              <Check className="mt-1 shrink-0 text-success-strong" size={17} aria-hidden="true" />
              Clear daily priorities
            </li>
            <li className="flex items-start gap-2 type-body text-ink-soft">
              <Check className="mt-1 shrink-0 text-success-strong" size={17} aria-hidden="true" />
              Useful on desktop and mobile
            </li>
            <li className="flex items-start gap-2 type-body text-ink-soft">
              <Check className="mt-1 shrink-0 text-success-strong" size={17} aria-hidden="true" />
              Permission-aware actions
            </li>
          </ul>
        </div>
        <div className="relative flex min-h-[440px] items-center justify-center sm:min-h-[445px]">
          <span
            aria-hidden="true"
            className="absolute size-[300px] rounded-full bg-[#edf2ff] blur-[2px]"
          />
          <div className="relative z-10 h-[428px] w-[236px] rounded-[34px] border-[8px] border-[#19263c] bg-[#19263c] p-2 shadow-[0_23px_60px_rgba(29,52,93,0.2)]">
            <div
              aria-hidden="true"
              className="absolute top-[9px] left-1/2 z-20 h-3 w-[55px] -translate-x-1/2 rounded-b-[9px] bg-[#19263c]"
            />
            <div className="relative h-full overflow-hidden rounded-[21px] bg-white px-[13px] pt-[22px]">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#273752]">
                <span>NexusOps</span>
                <span className="grid size-[21px] place-items-center rounded-full bg-[#e6eefb] text-[7px] text-[#31599d]">
                  AM
                </span>
              </div>
              <small className="mt-[22px] block text-[8px] font-bold tracking-[0.1em] text-muted">
                GOOD MORNING
              </small>
              <h3 className="type-card-title-compact mt-1 mb-[13px] text-ink">
                Your team at a glance
              </h3>
              <div className="grid grid-cols-[1fr_auto] gap-[3px] rounded-[9px] border border-line p-[11px] text-[10px] text-muted">
                <span>Open requests</span>
                <b className="row-span-2 self-center text-[21px] text-ink">
                  08
                </b>
                <i className="text-[9px] not-italic text-success-strong">
                  ↓ 2 since yesterday
                </i>
              </div>
              <div className="mt-[17px] mb-[7px] flex justify-between text-[11px] font-bold text-ink-soft">
                Needs attention{" "}
                <span className="text-[9px] text-brand-hover">View all</span>
              </div>
              <div className="flex items-center gap-[7px] border-t border-line-soft py-2.5">
                <i
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-[#f2a94c]"
                />
                <span className="grid gap-[3px]">
                  <b className="text-[8px] text-ink-soft">
                    Review supplier request
                  </b>
                  <small className="text-[7px] text-muted">
                    Operations · 12 min ago
                  </small>
                </span>
                <ArrowRight
                  className="ml-auto text-slate-400"
                  size={14}
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center gap-[7px] border-t border-line-soft py-2.5">
                <i
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-[#5687ec]"
                />
                <span className="grid gap-[3px]">
                  <b className="text-[8px] text-ink-soft">
                    Approve new account
                  </b>
                  <small className="text-[7px] text-muted">
                    Customer team · 1 hr ago
                  </small>
                </span>
                <ArrowRight
                  className="ml-auto text-slate-400"
                  size={14}
                  aria-hidden="true"
                />
              </div>
              <div className="absolute right-0 bottom-0 left-0 flex justify-around border-t border-line-soft px-1 pt-2 pb-[7px] text-xs text-muted">
                <span className="grid justify-items-center gap-0.5 text-brand-hover">
                  ⌂<small className="text-[6px]">Home</small>
                </span>
                <span className="grid justify-items-center gap-0.5">
                  ▤<small className="text-[6px]">Work</small>
                </span>
                <span className="grid justify-items-center gap-0.5">
                  ◷<small className="text-[6px]">Activity</small>
                </span>
                <span className="grid justify-items-center gap-0.5">
                  ○<small className="text-[6px]">Profile</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
