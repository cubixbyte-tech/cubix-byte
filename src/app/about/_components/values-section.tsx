import { values } from "../data";
import { SiteContainer } from "@/components/ui";

export function ValuesSection() {
  return (
    <section className="section">
      <SiteContainer>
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
        <div className="grid gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <article className="border-t border-line pt-[18px] max-sm:pt-[13px]" key={title}>
              <span className="grid size-[37px] place-items-center rounded-[10px] bg-brand-tint text-brand-hover">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="type-card-title-compact mb-2 mt-[18px]">{title}</h3>
              <p className="m-0 text-sm! text-muted!">{text}</p>
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
