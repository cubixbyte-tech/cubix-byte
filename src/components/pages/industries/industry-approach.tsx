import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";

export function IndustryApproach() {
  return (
    <section className="grid overflow-hidden rounded-xl border border-border bg-surface-muted lg:grid-cols-[0.9fr_1.1fr]">
      <div className="min-w-0">
        <Image src="/industries/healthcare.webp" alt="Healthcare staff coordinating appointments in a clinical reception" width={1200} height={800} sizes="(max-width: 1023px) 90vw, 44vw" className="h-full min-h-64 w-full object-cover" />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
        <Eyebrow>In focus · Healthcare</Eyebrow>
        <h2 className="typography-h2 mt-4 text-balance">The handoff matters as much as the system.</h2>
        <p className="typography-body mt-4 text-muted-foreground">Follow an illustrative appointment coordination journey, from request to a responsible follow-up owner. Explore what should be connected, what requires human review and what must remain private.</p>
        <div className="mt-6"><ButtonLink href="/industries/healthcare">Explore healthcare <ArrowUpRight size={16} aria-hidden="true" /></ButtonLink></div>
        <div className="mt-6 border-t border-border-strong pt-4">
          <Link href="/services" className="typography-body-small text-primary underline underline-offset-4">Explore our engineering services</Link>
        </div>
      </div>
    </section>
  );
}
