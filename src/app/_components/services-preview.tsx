import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/app/data";
import { Eyebrow, SiteContainer } from "@/components/ui";

export function ServicesPreview() {
  return (
    <section className="bg-wash py-[69px] sm:py-[82px] lg:py-24">
      <SiteContainer>
        <div className="mb-[38px] flex flex-col items-start gap-[18px] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>WHAT WE DO</Eyebrow>
            <h2 className="type-section-title mb-0 text-ink">
              Small enough to listen.
              <br />
              Skilled enough to deliver.
            </h2>
          </div>
          <Link
            className="inline-flex items-center gap-2 text-[13px] font-bold text-brand transition-colors hover:text-brand-hover"
            href="/services"
          >
            Explore Our Services{" "}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-[10px] min-[421px]:grid-cols-2 sm:gap-[14px] lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }, index) => (
            <article
              className="group relative min-h-[190px] rounded-[13px] border border-[#e9edf3] bg-white p-[17px] transition duration-200 hover:-translate-y-[3px] hover:shadow-[0_16px_42px_rgba(15,23,42,0.07)] sm:min-h-[220px] sm:p-[23px] lg:min-h-[243px]"
              key={title}
            >
              <span className="inline-grid h-[39px] w-[39px] place-items-center rounded-[10px] border border-[#dfe9ff] bg-[#f1f5ff] text-[#1858dd]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="absolute top-[18px] right-[15px] text-[10px] font-bold tracking-[0.12em] text-[#95a1b3] sm:top-[25px] sm:right-[22px]">
                0{index + 1}
              </span>
              <h3 className="type-card-title-compact mt-[18px] mb-[9px] text-ink sm:mt-[25px]">
                {title}
              </h3>
              <p className="mb-0 pr-5 type-body-small text-muted">
                {text}
              </p>
              <Link
                className="absolute right-[17px] bottom-[17px] grid h-[31px] w-[31px] place-items-center rounded-full bg-[#f3f6fb] text-[#5c6e8a] transition-colors hover:bg-[#e9f0ff] hover:text-brand"
                href="/services"
                aria-label={`See ${title} outcomes and deliverables`}
              >
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
