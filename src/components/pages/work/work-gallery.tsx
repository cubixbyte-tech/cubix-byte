import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { workProjects, type WorkProject } from "@/content/work";
import { AiLabSecurityCoverMockup } from "./ai-lab-security-cover-mockup";
import { ApexCryptoCoverMockup } from "./apex-crypto-cover-mockup";
import { BuildMateCoverMockup } from "./buildmate-cover-mockup";

function CardCover({ project }: { project: WorkProject }) {
  const hasImage = project.image.src.trim().length > 0;

  if (hasImage) {
    return (
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover motion-safe:transition-transform motion-safe:duration-moderate motion-safe:ease-standard motion-reduce:transition-none motion-safe:group-hover/card:scale-[1.03]"
      />
    );
  }

  if (project.caseStudy?.mockupVariant === "buildmate") {
    return (
      <div className="h-full w-full motion-safe:transition-transform motion-safe:duration-moderate motion-safe:ease-standard motion-reduce:transition-none motion-safe:group-hover/card:scale-[1.03]">
        <BuildMateCoverMockup compact />
      </div>
    );
  }

  if (project.caseStudy?.mockupVariant === "ai-lab-security") {
    return (
      <div className="h-full w-full motion-safe:transition-transform motion-safe:duration-moderate motion-safe:ease-standard motion-reduce:transition-none motion-safe:group-hover/card:scale-[1.03]">
        <AiLabSecurityCoverMockup compact />
      </div>
    );
  }

  if (project.caseStudy?.mockupVariant === "apex-crypto") {
    return (
      <div className="h-full w-full motion-safe:transition-transform motion-safe:duration-moderate motion-safe:ease-standard motion-reduce:transition-none motion-safe:group-hover/card:scale-[1.03]">
        <ApexCryptoCoverMockup compact />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
      <ImageIcon
        size={28}
        aria-hidden="true"
        className="text-muted-foreground"
      />
      <span className="typography-label text-muted-foreground">
        Image placeholder
      </span>
      <span className="typography-caption text-muted-foreground">
        {project.title}
      </span>
    </div>
  );
}

export function WorkGallery() {
  return (
    <section
      aria-labelledby="work-gallery-title"
      className="pt-[var(--layout-section-spacing)] [anchor-name:--ribbon-middle]"
    >
      <div className="mb-8 border-b border-border pb-6 md:mb-10 md:pb-8">
        <h2 id="work-gallery-title" className="typography-h2 text-foreground">
          Project gallery
        </h2>
      </div>

      <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
        {workProjects.map((project) => {
          const technologies = project.caseStudy?.technologies ?? [];
          const hasCaseStudy = Boolean(project.caseStudy);

          const cardBody = (
            <article className="flex h-full min-w-0 flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface-muted">
                <CardCover project={project} />
              </div>

              <div className="flex flex-1 flex-col pt-6 md:pt-8">
                <Eyebrow>{project.category}</Eyebrow>
                <h3 className="typography-h3 mt-2 text-foreground text-balance">
                  {project.title}
                </h3>
                <p className="typography-body mt-3 text-muted-foreground">
                  {project.description}
                </p>

                {technologies.length > 0 && (
                  <ul
                    aria-label={`${project.title} technologies`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {technologies.map((tech) => (
                      <li
                        key={`${project.id}-${tech}`}
                        className="typography-caption rounded-full border border-border px-3 py-1 font-mono text-muted-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                <span
                  className={
                    hasCaseStudy
                      ? "mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-primary group-hover/card:underline underline-offset-4"
                      : "mt-auto inline-flex w-fit cursor-default items-center gap-2 pt-6 text-sm font-semibold text-muted-foreground"
                  }
                >
                  View Case Study
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className={
                      hasCaseStudy
                        ? "motion-safe:transition-transform motion-safe:duration-normal motion-safe:ease-standard motion-reduce:transition-none motion-safe:group-hover/card:translate-x-1"
                        : undefined
                    }
                  />
                </span>
              </div>
            </article>
          );

          return (
            <li key={project.id} className="min-w-0">
              {hasCaseStudy ? (
                <Link
                  href={`/work/${project.id}`}
                  aria-label={`View ${project.title} case study`}
                  className="group/card block h-full cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
                >
                  {cardBody}
                </Link>
              ) : (
                <div aria-disabled="true" className="h-full">
                  {cardBody}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
