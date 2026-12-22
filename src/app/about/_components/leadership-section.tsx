import { ArrowRight, Check, Code2, Compass } from "lucide-react";
import { ButtonLink, SiteContainer } from "@/components/ui";

export function LeadershipSection() {
  return (
    <section className="section bg-slate-50">
      <SiteContainer>
        <div className="mb-7 flex items-end justify-between gap-9 max-md:flex-col max-md:items-start max-md:gap-4">
          <div>
            <p className="eyebrow">THE PEOPLE BEHIND THE WORK</p>
            <h2>Founders stay close to every build.</h2>
          </div>
          <p className="m-0 max-w-[470px]">
            Our founding product and engineering leads work hands-on with
            clients—from shaping the first product decisions to delivering
            reliable software.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <article className="rounded-[14px] border border-line bg-white p-6 max-sm:p-5">
            <div className="mb-[17px] flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-[14px] border border-brand-border bg-brand-tint text-brand">
                <Compass size={21} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold tracking-widest text-muted">01 / PRODUCT</span>
            </div>
            <h3 className="type-card-title mb-2.5">Founder &amp; Lead Product Architect</h3>
            <p className="mb-[18px] min-h-[70px] type-body! text-ink-soft! max-sm:min-h-0">
              Works directly with growing businesses to turn a complex idea
              into clear user journeys, a focused product scope and a practical
              delivery plan.
            </p>
            <span className="flex items-center gap-2 border-t border-line-soft pt-[13px] text-xs font-bold tracking-wide text-muted">
              <span className="size-1.5 rounded-full bg-success-soft0" /> PRODUCT DIRECTION · UX · DELIVERY PLANNING
            </span>
          </article>
          <article className="rounded-[14px] border border-line bg-white p-6 max-sm:p-5">
            <div className="mb-[17px] flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-[14px] border border-emerald-100 bg-success-soft text-success-strong">
                <Code2 size={21} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold tracking-widest text-muted">02 / ENGINEERING</span>
            </div>
            <h3 className="type-card-title mb-2.5">Co-Founder &amp; Head of Engineering</h3>
            <p className="mb-[18px] min-h-[70px] type-body! text-ink-soft! max-sm:min-h-0">
              Brings hands-on engineering leadership to scalable web and mobile
              applications, thoughtful system integrations and practical AI
              automation.
            </p>
            <span className="flex items-center gap-2 border-t border-line-soft pt-[13px] text-xs font-bold tracking-wide text-muted">
              <span className="size-1.5 rounded-full bg-success-soft0" /> WEB · MOBILE · AI SYSTEMS
            </span>
          </article>
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-emerald-100 bg-success-soft/60 p-4 max-sm:flex-wrap max-sm:items-start">
          <span className="grid size-[37px] shrink-0 place-items-center rounded-[10px] bg-emerald-100 text-success-strong">
            <Check size={20} aria-hidden="true" />
          </span>
          <p className="m-0 grid flex-1 gap-1">
            <b className="text-sm text-ink">Direct Founder Accountability</b>
            <small className="text-xs text-ink-soft">
              Every CubixByte client works directly with our founding engineers
              from day one.
            </small>
          </p>
          <ButtonLink
            className="shrink-0 max-sm:ml-[50px] max-sm:w-[calc(100%-50px)]"
            href="/contact"
            variant="outline"
          >
            Request a Private Consultation{" "}
            <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </div>
      </SiteContainer>
    </section>
  );
}
