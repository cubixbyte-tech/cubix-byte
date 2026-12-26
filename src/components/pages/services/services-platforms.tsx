import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Layers3,
  ShoppingBag,
  MonitorSmartphone,
  Database,
} from "lucide-react";
import { Eyebrow, ButtonLink } from "@/components/ui";
import { platforms } from "@/content/services/overview";
const icons = [
  Boxes,
  BrainCircuit,
  Layers3,
  ShoppingBag,
  MonitorSmartphone,
  Database,
];
export function ServicesPlatforms() {
  return (
    <section className="py-12">
      <Eyebrow>Platforms & technology</Eyebrow>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className="typography-h2">What we build</h2>
        <ButtonLink href="/solutions" variant="outline">
          All solutions <ArrowUpRight size={16} aria-hidden="true" />
        </ButtonLink>
      </div>
      <div className="mt-10 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
        {platforms.map(([name, example, slug], i) => {
          const Icon = icons[i];
          return (
            <Link
              key={slug}
              href={"/solutions/" + slug}
              className="group border-t border-border-strong py-8 hover:border-primary"
            >
              <div className="mb-5 flex justify-between text-primary">
                <Icon aria-hidden="true" size={32} />
                <ArrowUpRight aria-hidden="true" size={20} />
              </div>
              <h3 className="typography-h5 group-hover:underline">{name}</h3>
              <p className="typography-body mt-3 text-muted-foreground">
                {example}
              </p>
            </Link>
          );
        })}
      </div>
      <Link
        className="mt-6 inline-flex items-center gap-2 font-semibold hover:underline"
        href="/industries"
      >
        Explore industries <ArrowUpRight aria-hidden="true" size={16} />
      </Link>
    </section>
  );
}
