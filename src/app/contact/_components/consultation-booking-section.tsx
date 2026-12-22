import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";
import { SiteContainer } from "@/components/ui";
import { ConsultationScheduler } from "./consultation-scheduler";

export function ConsultationBookingSection() {
  return (
    <section
      className="section bg-neutral-50"
      id="consultation-request"
    >
      <SiteContainer className="grid items-start gap-[50px] lg:grid-cols-[0.78fr_1fr] max-md:gap-7">
        <div className="lg:sticky lg:top-[100px]">
          <p className="eyebrow">YOUR NEXT STEP</p>
          <h2 className="m-0 max-w-[465px]">Choose a preferred time. Tell us what matters.</h2>
          <p className="my-4 max-w-[450px] text-ink-soft!">
            Share a little context so your consultation starts with useful
            questions, not a long introduction.
          </p>
          <div className="my-3.5 flex items-center gap-2.5">
            <span className="grid size-[37px] shrink-0 place-items-center rounded-[10px] bg-brand-tint text-brand">
              <Mail size={18} aria-hidden="true" />
            </span>
            <div className="grid gap-1">
              <small className="text-xs text-muted">Prefer email?</small>
              <a className="inline-flex items-center gap-1.5 text-sm font-bold text-ink" href="mailto:hello@cubixbyte.com">
                hello@cubixbyte.com <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="my-3.5 flex items-center gap-2.5">
            <span className="grid size-[37px] shrink-0 place-items-center rounded-[10px] bg-brand-tint text-brand">
              <MapPin size={18} aria-hidden="true" />
            </span>
            <div className="grid gap-1">
              <small className="text-xs text-muted">Based in Lahore, Pakistan</small>
              <b className="text-sm text-ink">Working with teams across time zones</b>
            </div>
          </div>
          <div className="my-6 flex gap-2.5 border-t border-line pt-[18px]">
            <Check size={17} aria-hidden="true" />
            <span className="grid gap-1">
              <b className="text-sm text-ink">No obligation to continue.</b>
              <small className="text-sm leading-snug text-ink-soft">
                You’ll get useful next steps even if we’re not the right fit to
                build it.
              </small>
            </span>
          </div>
          <Link className="text-link" href="/process">
            See how project delivery works{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ConsultationScheduler />
      </SiteContainer>
    </section>
  );
}
