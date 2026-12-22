import { MapPin } from "lucide-react";
import { SiteContainer } from "@/components/ui";

export function AboutHero() {
  return (
    <section className="page-hero bg-[radial-gradient(ellipse_at_83%_45%,rgba(227,235,255,0.7),transparent_34%),#fbfcfe]">
      <SiteContainer className="page-hero-inner">
        <p className="eyebrow">ABOUT CUBIXBYTE</p>
        <h1 className="type-page-title">
          Build with care.
          <br />
          Make work better.
        </h1>
        <p>
          We’re a software team that believes good technology should make
          business feel more human: less friction for the people doing the work,
          more room to do it well.
        </p>
        <div className="mt-2.5 inline-flex items-center gap-3 text-muted">
          <span className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-brand-tint text-brand-hover">
            <MapPin size={18} aria-hidden="true" />
          </span>
          <span className="type-body-small">
            Headquartered in Lahore, Pakistan
            <br />
            <b className="font-semibold text-ink-soft">
              Working with teams around the world
            </b>
          </span>
        </div>
      </SiteContainer>
    </section>
  );
}
