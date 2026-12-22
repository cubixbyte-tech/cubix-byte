import { SiteContainer } from "@/components/ui";

export function ShowcaseHero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-[#fafcff] bg-[image:radial-gradient(ellipse_at_85%_50%,rgba(214,231,255,0.62),transparent_33%)] py-16 sm:py-20 lg:py-24">
      <SiteContainer className="page-hero-inner">
        <p className="eyebrow">
          <span
            aria-hidden="true"
            className="mr-2 inline-block size-[7px] rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(36,200,236,0.6)] align-[1px]"
          />{" "}
          PRODUCT WALKTHROUGH
        </p>
        <h1 className="type-display">
          NexusOps makes
          <br />
          busy work easier to see.
        </h1>
        <p>
          A product concept for teams that handle a steady flow of requests,
          decisions and handoffs—and need one calmer place to manage them.
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <span className="inline-flex min-h-[30px] items-center gap-2 rounded-full border border-brand-border bg-white/80 px-3 text-xs font-semibold text-brand-dark">
            <i
              aria-hidden="true"
              className="inline-block size-[7px] rounded-full bg-emerald-600 shadow-[0_0_0_3px_rgba(24,166,108,0.13)]"
            />{" "}
            CONCEPT WALKTHROUGH
          </span>
          <span className="inline-flex min-h-[30px] items-center rounded-full border border-line bg-white/80 px-3 text-xs font-semibold text-muted">
            Operations workspace
          </span>
          <span className="inline-flex min-h-[30px] items-center rounded-full border border-line bg-white/80 px-3 text-xs font-semibold text-muted">
            Web + mobile
          </span>
        </div>
      </SiteContainer>
    </section>
  );
}
