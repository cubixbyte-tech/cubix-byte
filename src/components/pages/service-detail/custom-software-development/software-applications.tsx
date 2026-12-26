import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { applications } from "@/content/services/details/custom-software-development";
export function SoftwareApplications() {
  return (
    <section>
      <Eyebrow>ILLUSTRATIVE APPLICATIONS</Eyebrow>
      <h2 className="typography-h2 text-balance">
        Different businesses.{" "}
        <span className="text-primary">Different rules.</span>
      </h2>
      <div className="mt-10 grid gap-4 md:grid-cols-[11fr_9fr]">
        {applications.map(([image, slug, name, title, example], i) => (
          <Link
            href={`/industries/${slug}`}
            key={slug}
            className="group relative isolate flex min-h-64 items-end overflow-hidden rounded-xl bg-deep-forest p-6 text-ivory first:md:row-span-2 lg:min-h-72 lg:p-9"
          >
            <Image
              fill
              src={`/services/custom-software-development/${image}.webp`}
              alt=""
              sizes={
                i
                  ? "(max-width: 767px) 100vw, (min-width: 1440px) 584px, 45vw"
                  : "(max-width: 767px) 100vw, (min-width: 1440px) 714px, 55vw"
              }
              className="-z-20 object-cover motion-safe:transition-transform duration-moderate motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-deep-forest via-deep-forest/80 to-deep-forest/10" />
            <div className="text-ivory">
              <div className="typography-label uppercase">{name}</div>
              <h3 className="typography-h4 mt-2 flex items-center gap-3">
                {title}
                <ArrowUpRight aria-hidden className="shrink-0" />
              </h3>
              <p className="mt-2 max-w-md text-ivory">{example}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
