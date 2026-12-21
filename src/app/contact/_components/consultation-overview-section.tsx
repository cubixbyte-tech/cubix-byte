import { Clock3 } from "lucide-react";
import { callDetails } from "../data";

export function ConsultationOverviewSection() {
  return (
    <section className="contact-hero consultation-hero">
      <div className="container">
        <div className="consultation-hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> A PRIVATE WORKING SESSION, NOT A
            SALES PITCH
          </p>
          <h1>
            Request a Private
            <br />
            30-Minute Consultation.
          </h1>
          <p>
            No sales pitch, no obligation. Speak directly with a senior product
            architect about your goals, timeline, and budget—and leave with clear
            technical recommendations.
          </p>
          <div className="consultation-promise">
            <Clock3 size={17} aria-hidden="true" />
            <span>
              <b>
                Focused advice. A written Project Approach Summary within 24
                hours after your call.
              </b>
              <small>
                Choose a preferred slot below. We’ll confirm availability before
                sending an invite.
              </small>
            </span>
          </div>
        </div>
        <div className="consultation-cards">
          {callDetails.map(({ icon: Icon, title, label, text }, index) => (
            <article className="consultation-detail-card" key={title}>
              <div className="consultation-detail-top">
                <span className="consultation-detail-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span>0{index + 1}</span>
              </div>
              <p className="eyebrow">{label}</p>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
