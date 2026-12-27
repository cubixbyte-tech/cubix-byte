import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";

export function IndustriesHero() {
  return (
    <section className="grid items-center gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 [anchor-name:--ribbon-hero]">
      <div className="relative z-raised">
        <Eyebrow>Industries</Eyebrow>
        <h1 className="typography-h1 mt-5 max-w-[17ch] text-balance">Technology that fits <span className="text-primary">your world.</span></h1>
        <p className="typography-body-large mt-5 max-w-[43ch] text-muted-foreground">Every industry works differently. We design software and AI around the people, decisions and realities behind the work.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="#industry-directory">Explore industries <ArrowDown size={16} aria-hidden="true" /></ButtonLink>
          <ButtonLink href="/contact" variant="outline">Discuss your context <ArrowUpRight size={16} aria-hidden="true" /></ButtonLink>
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-[1.15fr_0.85fr] grid-rows-2 gap-3 rounded-xl bg-surface-muted p-3 sm:gap-4 sm:p-4">
        <figure className="row-span-2 min-w-0 overflow-hidden rounded-lg">
          <Image src="/industries/fintech-editorial.webp" alt="A contactless payment at a modern point-of-sale terminal" width={1200} height={800} sizes="(max-width: 1023px) 48vw, 27vw" preload className="aspect-[4/5] h-full w-full object-cover object-[50%_center]" />
        </figure>
        <figure className="min-w-0 overflow-hidden rounded-lg">
          <Image src="/industries/education-editorial.webp" alt="Adult learners participating in a training classroom" width={1200} height={800} sizes="(max-width: 1023px) 36vw, 20vw" className="aspect-[4/3] h-full w-full object-cover" />
        </figure>
        <figure className="min-w-0 overflow-hidden rounded-lg">
          <Image src="/industries/logistics-editorial.webp" alt="Freight trucks at a distribution center at sunrise" width={1440} height={960} sizes="(max-width: 1023px) 36vw, 20vw" className="aspect-[4/3] h-full w-full object-cover object-center" />
        </figure>
      </div>
    </section>
  );
}
