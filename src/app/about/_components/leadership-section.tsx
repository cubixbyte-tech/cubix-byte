import Link from "next/link";
import { ArrowRight, Check, Code2, Compass } from "lucide-react";

export function LeadershipSection() {
  return (
    <section className="section leadership-section">
      <div className="container">
        <div className="leadership-heading">
          <div>
            <p className="eyebrow">THE PEOPLE BEHIND THE WORK</p>
            <h2>Founders stay close to every build.</h2>
          </div>
          <p>
            Our founding product and engineering leads work hands-on with
            clients—from shaping the first product decisions to delivering
            reliable software.
          </p>
        </div>
        <div className="founder-grid">
          <article className="founder-card">
            <div className="founder-card-top">
              <span className="founder-avatar founder-avatar-product">
                <Compass size={21} aria-hidden="true" />
              </span>
              <span className="founder-card-index">01 / PRODUCT</span>
            </div>
            <h3>Founder &amp; Lead Product Architect</h3>
            <p>
              Works directly with growing businesses to turn a complex idea
              into clear user journeys, a focused product scope and a practical
              delivery plan.
            </p>
            <span className="founder-focus">
              <span /> PRODUCT DIRECTION · UX · DELIVERY PLANNING
            </span>
          </article>
          <article className="founder-card">
            <div className="founder-card-top">
              <span className="founder-avatar founder-avatar-engineering">
                <Code2 size={21} aria-hidden="true" />
              </span>
              <span className="founder-card-index">02 / ENGINEERING</span>
            </div>
            <h3>Co-Founder &amp; Head of Engineering</h3>
            <p>
              Brings hands-on engineering leadership to scalable web and mobile
              applications, thoughtful system integrations and practical AI
              automation.
            </p>
            <span className="founder-focus">
              <span /> WEB · MOBILE · AI SYSTEMS
            </span>
          </article>
        </div>
        <div className="founder-accountability">
          <span>
            <Check size={20} aria-hidden="true" />
          </span>
          <p>
            <b>Direct Founder Accountability</b>
            <small>
              Every CubixByte client works directly with our founding engineers
              from day one.
            </small>
          </p>
          <Link className="button button-outline" href="/contact">
            Request a Private Consultation{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
