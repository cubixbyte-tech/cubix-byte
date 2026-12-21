import { ArrowRight, Check } from "lucide-react";

export function MobileShowcaseSection() {
  return (
    <section className="section mobile-showcase">
      <div className="container mobile-showcase-grid">
        <div>
          <p className="eyebrow">02 / MADE FOR THE WHOLE TEAM</p>
          <h2>A familiar experience on every screen.</h2>
          <p>
            Responsive layouts keep the essentials close: check what needs
            attention, understand the latest update and take the next
            appropriate action.
          </p>
          <ul className="check-list">
            <li>
              <Check size={17} aria-hidden="true" /> Clear daily priorities
            </li>
            <li>
              <Check size={17} aria-hidden="true" /> Useful on desktop and
              mobile
            </li>
            <li>
              <Check size={17} aria-hidden="true" /> Permission-aware actions
            </li>
          </ul>
        </div>
        <div className="phone-stage">
          <div className="phone-shell">
            <div className="phone-camera" />
            <div className="phone-ui">
              <div className="phone-top">
                <span>NexusOps</span>
                <span className="phone-avatar">AM</span>
              </div>
              <small>GOOD MORNING</small>
              <h3>Your team at a glance</h3>
              <div className="phone-stat">
                <span>Open requests</span>
                <b>08</b>
                <i>↓ 2 since yesterday</i>
              </div>
              <div className="phone-task-head">
                Needs attention <span>View all</span>
              </div>
              <div className="phone-task">
                <i className="queue-orange" />
                <span>
                  <b>Review supplier request</b>
                  <small>Operations · 12 min ago</small>
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
              <div className="phone-task">
                <i className="queue-blue" />
                <span>
                  <b>Approve new account</b>
                  <small>Customer team · 1 hr ago</small>
                </span>
                <ArrowRight size={14} aria-hidden="true" />
              </div>
              <div className="phone-bottom">
                <span>
                  ⌂<small>Home</small>
                </span>
                <span>
                  ▤<small>Work</small>
                </span>
                <span>
                  ◷<small>Activity</small>
                </span>
                <span>
                  ○<small>Profile</small>
                </span>
              </div>
            </div>
          </div>
          <span className="phone-glow" />
        </div>
      </div>
    </section>
  );
}
