import { SiteContainer } from "@/components/ui";

export function EngineeringStandardsSection() {
  return (
    <section className="section bg-slate-50">
      <SiteContainer>
        <div className="section-heading">
          <p className="eyebrow">OUR ENGINEERING STANDARDS</p>
          <h2>
            Solid under the surface.
            <br />
            Simple on the outside.
          </h2>
          <p className="section-lede">
            Careful engineering is what lets your product stay useful long
            after launch.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-xl border border-line bg-white p-5 max-sm:p-4">
            <span className="text-xs font-bold tracking-widest text-slate-400">01</span>
            <h3 className="type-card-title-compact mb-2 mt-6">Built to be understood</h3>
            <p className="m-0 text-sm! text-muted!">
              Readable code, clear documentation and practical handover reduce
              reliance on any one person.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-white p-5 max-sm:p-4">
            <span className="text-xs font-bold tracking-widest text-slate-400">02</span>
            <h3 className="type-card-title-compact mb-2 mt-6">Safe by design</h3>
            <p className="m-0 text-sm! text-muted!">
              Thoughtful access controls, sensible data handling and security
              checks belong in the plan from day one.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-white p-5 max-sm:p-4">
            <span className="text-xs font-bold tracking-widest text-slate-400">03</span>
            <h3 className="type-card-title-compact mb-2 mt-6">Tested where it matters</h3>
            <p className="m-0 text-sm! text-muted!">
              We protect the important user journeys and check the product
              across the devices people actually use.
            </p>
          </article>
          <article className="rounded-xl border border-line bg-white p-5 max-sm:p-4">
            <span className="text-xs font-bold tracking-widest text-slate-400">04</span>
            <h3 className="type-card-title-compact mb-2 mt-6">Accessible to more people</h3>
            <p className="m-0 text-sm! text-muted!">
              Semantic structure, keyboard support, readable contrast and clear
              feedback help more people get work done.
            </p>
          </article>
        </div>
      </SiteContainer>
    </section>
  );
}
