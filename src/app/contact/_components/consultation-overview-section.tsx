import { Clock3 } from "lucide-react";
import { callDetails } from "../data";
import { SiteContainer } from "@/components/ui";

export function ConsultationOverviewSection() {
  return (
    <section className="bg-[radial-gradient(ellipse_at_83%_43%,rgba(220,233,255,0.65),transparent_34%),#fbfcfe] py-[75px] max-md:py-14">
      <SiteContainer>
        <div className="max-w-[920px]">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> A PRIVATE WORKING SESSION, NOT A
            SALES PITCH
          </p>
          <h1 className="type-page-title m-0">
            Request a Private
            <br />
            30-Minute Consultation.
          </h1>
          <p className="type-body-large! my-5 max-w-[870px] text-ink-soft!">
            No sales pitch, no obligation. Speak directly with a senior product
            architect about your goals, timeline, and budget—and leave with clear
            technical recommendations.
          </p>
          <div className="flex items-start gap-2.5 text-brand">
            <Clock3 className="mt-1 shrink-0" size={17} aria-hidden="true" />
            <span className="grid gap-1">
              <b className="text-sm text-ink">
                Focused advice. A written Project Approach Summary within 24
                hours after your call.
              </b>
              <small className="text-sm text-ink-soft">
                Choose a preferred slot below. We’ll confirm availability before
                sending an invite.
              </small>
            </span>
          </div>
        </div>
        <div className="mt-9 grid grid-cols-3 gap-4 max-md:mt-7 max-md:grid-cols-1 max-md:gap-3">
          {callDetails.map(({ icon: Icon, title, label, text }, index) => (
            <article className="rounded-[14px] border border-line bg-white p-5 shadow-[0_10px_26px_rgba(15,23,42,0.04)] max-md:p-[18px]" key={title}>
              <div className="mb-[17px] flex items-center justify-between max-md:mb-3">
                <span className="grid size-10 place-items-center rounded-[11px] bg-brand-tint text-brand">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="text-xs font-bold tracking-widest text-slate-400">0{index + 1}</span>
              </div>
              <p className="eyebrow">{label}</p>
              <h2 className="type-card-title mb-2">{title}</h2>
              <p className="m-0 type-body! text-ink-soft!">{text}</p>
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
