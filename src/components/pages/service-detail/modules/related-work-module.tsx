import { Eyebrow } from "@/components/ui";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getServicePage } from "@/content/services/details";
export function RelatedWorkModule({
  slugs,
  heading = ["Where your software", "goes next."],
}: {
  slugs: string[];
  heading?: [string, string];
}) {
  return (
    <section className="grid gap-10 lg:grid-cols-[2fr_3fr]">
      <div>
        <Eyebrow>RELATED SERVICES</Eyebrow>
        <h2 className="typography-h2 max-w-[16ch]">
          {heading[0]} <span className="text-primary">{heading[1]}</span>
        </h2>
        <svg
          aria-hidden
          viewBox="0 0 280 160"
          className="mt-8 hidden w-64 text-primary lg:block"
          fill="none"
          stroke="currentColor"
        >
          <path d="M90 80H235M90 80H155L201 34H260M90 80H155L201 126H260" />
          {[34, 80, 126].map((y) => (
            <circle
              key={y}
              cx={y === 80 ? 235 : 260}
              cy={y}
              r="5"
              fill="currentColor"
            />
          ))}
          {[96, 73, 50].map((y) => (
            <path
              key={y}
              transform={"translate(8 " + y + ")"}
              d="M0 0L68 -34L136 0V10L68 44L0 10Z M0 0L68 34L136 0M68 34V44"
              className={y === 50 ? "fill-ivory" : "fill-mineral"}
            />
          ))}
        </svg>
      </div>
      <div>
        {slugs.map((slug, i) => {
          const target = getServicePage(slug);
          if (!target) throw new Error("Unknown related service " + slug);
          return (
            <Link
              key={slug}
              href={target.href}
              className="group flex items-center gap-4 border-t border-border-strong py-5 hover:text-primary focus-visible:text-primary"
            >
              <span className="typography-label text-primary">0{i + 1}</span>
              <span className="grow">
                <span className="typography-h5">{target.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {target.outcome}
                </span>
              </span>
              <ArrowUpRight aria-hidden className="shrink-0 text-primary" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
