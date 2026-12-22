import { principles } from "../data";
import { SiteContainer } from "@/components/ui";

export function PrinciplesSection() {
  return (
    <section className="section bg-wash">
      <SiteContainer>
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
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <article
              className="relative min-h-[235px] rounded-[13px] border border-line bg-white p-4 sm:min-h-[250px] sm:p-[21px]"
              key={title}
            >
              <span className="absolute top-5 right-5 text-xs font-bold tracking-[0.1em] text-slate-400">
                0{index + 1}
              </span>
              <span className="grid size-[37px] place-items-center rounded-[10px] border border-brand-border bg-brand-tint text-brand-hover">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="type-card-title-compact mt-5 mb-2.5 text-ink">
                {title}
              </h3>
              <p className="mb-0 type-body text-ink-soft">
                {text}
              </p>
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
