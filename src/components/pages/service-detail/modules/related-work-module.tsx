import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicePages } from "../content";
export function RelatedWorkModule({ slugs }: { slugs: string[] }) {
  return (
    <section>
      <h2 className="typography-h3 mb-6">Related services</h2>
      {slugs.map((slug) => {
        const target = servicePages.get(slug);
        if (!target) throw new Error("Unknown related service " + slug);
        return (
          <Link
            key={slug}
            href={target.href}
            className="typography-h5 flex items-center justify-between border-t border-border-strong py-5 hover:underline"
          >
            {target.title}
            <ArrowUpRight aria-hidden className="shrink-0 text-primary" />
          </Link>
        );
      })}
    </section>
  );
}
