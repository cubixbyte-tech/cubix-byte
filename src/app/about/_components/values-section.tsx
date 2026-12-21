import { values } from "../data";

export function ValuesSection() {
  return (
    <section className="section values-section">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">WHAT WE VALUE</p>
            <h2>
              Principles you can feel
              <br />
              in the day-to-day.
            </h2>
          </div>
          <p className="section-lede">
            How we make decisions matters just as much as what we make.
          </p>
        </div>
        <div className="values-grid">
          {values.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <span className="value-icon">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
