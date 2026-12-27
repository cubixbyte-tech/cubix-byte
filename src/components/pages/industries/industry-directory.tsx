import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { industryDirectory } from "@/content/industries/overview";

export function IndustryDirectory() {
  return (
    <section id="industry-directory" className="scroll-mt-28">
      <div className="grid items-end gap-4 lg:grid-cols-[1fr_0.65fr]">
        <div><Eyebrow>Explore by industry</Eyebrow><h2 className="typography-h2 mt-4 text-balance">Find the environment you work in.</h2></div>
        <p className="typography-body max-w-[44ch] text-muted-foreground">Different sectors have different measures of success. Begin with the question that sounds familiar.</p>
      </div>
      <ul className="mt-9 divide-y divide-border-strong border-y border-border-strong">
        {industryDirectory.map((industry) => (
          <li key={industry.slug} className="grid gap-3 py-6 sm:grid-cols-[1fr_1.2fr] sm:gap-8 lg:grid-cols-[0.85fr_1fr_1fr] lg:items-start">
            <Link href={industry.href} className="group flex min-h-11 items-start justify-between gap-3 typography-h4 hover:text-primary">
              {industry.label}<ArrowUpRight size={18} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
            </Link>
            <p className="typography-body font-semibold text-foreground">{industry.question}</p>
            <div className="sm:col-start-2 lg:col-auto">
              <p className="typography-body-small text-muted-foreground">{industry.description}</p>
              {!industry.ready && <p className="typography-caption mt-2 text-muted-foreground">Detail page in development</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
