import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";
import { ConsultationScheduler } from "./consultation-scheduler";

export function ConsultationBookingSection() {
  return (
    <section
      className="section consultation-booking"
      id="consultation-request"
    >
      <div className="container consultation-booking-layout">
        <div className="consultation-aside">
          <p className="eyebrow">YOUR NEXT STEP</p>
          <h2>Choose a preferred time. Tell us what matters.</h2>
          <p>
            Share a little context so your consultation starts with useful
            questions, not a long introduction.
          </p>
          <div className="consultation-contact-line">
            <span>
              <Mail size={18} aria-hidden="true" />
            </span>
            <div>
              <small>Prefer email?</small>
              <a href="mailto:hello@cubixbyte.com">
                hello@cubixbyte.com <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="consultation-contact-line">
            <span>
              <MapPin size={18} aria-hidden="true" />
            </span>
            <div>
              <small>Based in Lahore, Pakistan</small>
              <b>Working with teams across time zones</b>
            </div>
          </div>
          <div className="consultation-aside-note">
            <Check size={17} aria-hidden="true" />
            <span>
              <b>No obligation to continue.</b>
              <small>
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
      </div>
    </section>
  );
}
