import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";

export function CareersHero() {
  return (
    <section className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12 [anchor-name:--ribbon-hero]">
      <div className="relative z-raised">
        <Eyebrow>Careers at CubixByte</Eyebrow>
        <h1 className="typography-h1 mt-5 max-w-[18ch] text-balance">
          Do work worth putting <span className="text-primary">your name</span> on.
        </h1>
        <p className="typography-body-large mt-5 max-w-[42ch] text-muted-foreground">
          A place for curious, accountable people who want to build meaningful,
          lasting work together.
        </p>
        <div className="mt-7">
          <ButtonLink href="#open-roles">Explore open roles <ArrowDown size={16} aria-hidden="true" /></ButtonLink>
        </div>
      </div>
      <div className="min-w-0 overflow-hidden rounded-xl">
        <Image src="/careers/connected-disciplines.webp" alt="" width={1200} height={900}
          sizes="(max-width: 1023px) 90vw, 46vw" preload className="h-auto w-full object-cover" />
      </div>
    </section>
  );
}
