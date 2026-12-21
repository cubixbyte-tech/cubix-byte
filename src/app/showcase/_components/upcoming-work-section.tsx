export function UpcomingWorkSection() {
  return (
    <section className="section upcoming-section">
      <div className="container">
        <div className="showcase-caption">
          <div>
            <p className="eyebrow">MORE WORK, SHARED SOON</p>
            <h2>Room for the next story.</h2>
          </div>
          <p>
            We’re preparing more project write-ups. These spaces are
            intentionally marked as upcoming rather than presented as completed
            client work.
          </p>
        </div>
        <div className="upcoming-grid">
          <article className="upcoming-card">
            <span className="upcoming-label">UPCOMING CASE STUDY</span>
            <div className="upcoming-art art-one">
              <span className="art-shape" />
              <span className="art-lines" />
            </div>
            <h3>Customer self-service portal</h3>
            <p>
              A clearer way to find answers, manage requests and stay up to
              date.
            </p>
            <span className="upcoming-status">Story in preparation</span>
          </article>
          <article className="upcoming-card">
            <span className="upcoming-label">UPCOMING CASE STUDY</span>
            <div className="upcoming-art art-two">
              <span className="art-shape" />
              <span className="art-lines" />
            </div>
            <h3>Smarter back-office workflows</h3>
            <p>
              Less manual follow-up across a growing team and its everyday
              tools.
            </p>
            <span className="upcoming-status">Story in preparation</span>
          </article>
          <article className="upcoming-card">
            <span className="upcoming-label">UPCOMING CASE STUDY</span>
            <div className="upcoming-art art-three">
              <span className="art-shape" />
              <span className="art-lines" />
            </div>
            <h3>A focused product launch</h3>
            <p>
              From early product decisions to a useful first release for real
              users.
            </p>
            <span className="upcoming-status">Story in preparation</span>
          </article>
        </div>
      </div>
    </section>
  );
}
