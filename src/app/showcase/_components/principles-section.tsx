import { principles } from "../data";

export function PrinciplesSection() {
  return (
    <section className="section section-pale">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">DESIGNED AROUND REAL WORK</p>
          <h2>
            Clarity in the details.
            <br />
            Confidence in the bigger picture.
          </h2>
          <p className="section-lede">
            The walkthrough explores the product choices behind a more
            connected operations experience.
          </p>
        </div>
        <div className="principle-grid">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article className="principle-card" key={title}>
              <span className="principle-number">0{index + 1}</span>
              <span className="principle-icon">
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
