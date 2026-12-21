import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CommunicationSection() {
  return (
    <section className="bg-[#f7f9fc] py-16 lg:py-24">
      <div className="container grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[75px]">
        <div>
          <p className="eyebrow">GOOD COMMUNICATION IS PART OF THE BUILD</p>
          <h2 className="mb-0">Updates that fit into your week.</h2>
          <p className="my-4 leading-relaxed text-slate-700">
            We agree on the channel that works for your team and keep the signal
            clear. No wall of status messages, no disappearing act.
          </p>
          <Link className="text-link" href="/contact">
            Ask us how the team would work with you{" "}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-2.5">
          <article className="grid grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:grid-cols-[38px_minmax(0,1fr)_auto]">
            <div className="grid size-[34px] place-items-center rounded-[9px] bg-purple-50 text-sm font-extrabold text-purple-700">
              S
            </div>
            <div>
              <h3 className="mb-1 text-base font-semibold text-slate-900">
                Quick updates in Slack or WhatsApp
              </h3>
              <p className="mb-0 text-base leading-relaxed text-slate-700">
                Small questions and decisions stay in a channel your team
                already checks.
              </p>
            </div>
            <span className="col-start-2 text-xs font-bold tracking-[0.1em] text-slate-500 sm:col-auto">
              AS NEEDED
            </span>
          </article>
          <article className="grid grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:grid-cols-[38px_minmax(0,1fr)_auto]">
            <div className="grid size-[34px] place-items-center rounded-[9px] bg-blue-50 text-sm font-extrabold text-blue-700">
              <span className="text-xs">▶</span>
            </div>
            <div>
              <h3 className="mb-1 text-base font-semibold text-slate-900">
                A Friday Loom demo
              </h3>
              <p className="mb-0 text-base leading-relaxed text-slate-700">
                See what changed, hear what we learned and share feedback before
                the next sprint.
              </p>
            </div>
            <span className="col-start-2 text-xs font-bold tracking-[0.1em] text-slate-500 sm:col-auto">
              EVERY WEEK
            </span>
          </article>
          <article className="grid grid-cols-[38px_minmax(0,1fr)] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:grid-cols-[38px_minmax(0,1fr)_auto]">
            <div className="grid size-[34px] place-items-center rounded-[9px] bg-emerald-50 text-sm font-extrabold text-emerald-700">
              ✓
            </div>
            <div>
              <h3 className="mb-1 text-base font-semibold text-slate-900">
                A shared plan and clear owners
              </h3>
              <p className="mb-0 text-base leading-relaxed text-slate-700">
                Know what is in progress, what needs a decision and who is
                responsible.
              </p>
            </div>
            <span className="col-start-2 text-xs font-bold tracking-[0.1em] text-slate-500 sm:col-auto">
              ALWAYS ON
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}
