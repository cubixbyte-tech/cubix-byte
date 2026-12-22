import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteContainer } from "@/components/ui";

export function CommunicationSection() {
  return (
    <section className="section bg-wash">
      <SiteContainer className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[75px]">
        <div>
          <p className="eyebrow">GOOD COMMUNICATION IS PART OF THE BUILD</p>
          <h2 className="mb-0">Updates that fit into your week.</h2>
          <p className="my-4 leading-relaxed text-ink-soft">
            We agree on the channel that works for your team and keep the signal
            clear. No wall of status messages, no disappearing act.
          </p>
          <Link className="text-link" href="/contact">
            Ask us how the team would work with you{" "}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-2.5">
          <article className="grid grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-line bg-white p-3.5 sm:grid-cols-[38px_minmax(0,1fr)_auto]">
            <div className="grid size-[34px] place-items-center rounded-[9px] bg-purple-50 text-sm font-extrabold text-purple-700">
              S
            </div>
            <div>
              <h3 className="type-card-title-compact mb-1 text-ink">
                Quick updates in Slack or WhatsApp
              </h3>
              <p className="mb-0 type-body text-ink-soft">
                Small questions and decisions stay in a channel your team
                already checks.
              </p>
            </div>
            <span className="col-start-2 text-xs font-bold tracking-[0.1em] text-muted sm:col-auto">
              AS NEEDED
            </span>
          </article>
          <article className="grid grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-line bg-white p-3.5 sm:grid-cols-[38px_minmax(0,1fr)_auto]">
            <div className="grid size-[34px] place-items-center rounded-[9px] bg-brand-tint text-sm font-extrabold text-brand-hover">
              <span className="text-xs">▶</span>
            </div>
            <div>
              <h3 className="type-card-title-compact mb-1 text-ink">
                A Friday Loom demo
              </h3>
              <p className="mb-0 type-body text-ink-soft">
                See what changed, hear what we learned and share feedback before
                the next sprint.
              </p>
            </div>
            <span className="col-start-2 text-xs font-bold tracking-[0.1em] text-muted sm:col-auto">
              EVERY WEEK
            </span>
          </article>
          <article className="grid grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-line bg-white p-3.5 sm:grid-cols-[38px_minmax(0,1fr)_auto]">
            <div className="grid size-[34px] place-items-center rounded-[9px] bg-success-soft text-sm font-extrabold text-success-strong">
              ✓
            </div>
            <div>
              <h3 className="type-card-title-compact mb-1 text-ink">
                A shared plan and clear owners
              </h3>
              <p className="mb-0 type-body text-ink-soft">
                Know what is in progress, what needs a decision and who is
                responsible.
              </p>
            </div>
            <span className="col-start-2 text-xs font-bold tracking-[0.1em] text-muted sm:col-auto">
              ALWAYS ON
            </span>
          </article>
        </div>
      </SiteContainer>
    </section>
  );
}
