import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";

export function IndustriesHero() {
  return (
    <section className="[anchor-name:--ribbon-hero]">
      <div className="grid items-end gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
        <div>
          <Eyebrow>Industries</Eyebrow>
          <h1 className="typography-display mt-5 max-w-[18ch] text-balance">Different businesses. <span className="text-primary">Different realities.</span></h1>
        </div>
        <div>
          <p className="typography-body-large max-w-[48ch] text-muted-foreground">A useful system starts with the people, decisions and constraints that shape the work. Explore how we approach software and AI in ten distinct business environments.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="#industry-directory">Explore industries <ArrowDown size={16} aria-hidden="true" /></ButtonLink>
            <ButtonLink href="/contact" variant="outline">Discuss your context <ArrowUpRight size={16} aria-hidden="true" /></ButtonLink>
          </div>
        </div>
      </div>
      <figure className="mt-10 overflow-hidden rounded-xl bg-surface-muted">
        <Image src="/industries/operations.webp" alt="Two operations managers discussing a workflow inside a distribution center" width={1440} height={960} sizes="(max-width: 1440px) 92vw, 1312px" preload className="aspect-[4/3] w-full object-cover sm:aspect-[16/7]" />
      </figure>
    </section>
  );
}
