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
      className="mt-12 border-t border-border pt-12 md:mt-16 md:pt-16 [anchor-name:--ribbon-middle]"
    >
      <div className="mb-8 md:mb-10">
        <Eyebrow>Selected projects</Eyebrow>
        <h2 id="work-gallery-title" className="typography-h2 text-foreground">
          Project gallery
        </h2>
      </div>

      <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-8 lg:gap-10">
        {workProjects.map((project) => {
          const technologies = project.caseStudy?.technologies ?? [];
          const hasCaseStudy = Boolean(project.caseStudy);

          const cardBody = (
            <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-[border-color,box-shadow] duration-normal ease-standard group-hover/card:border-border-strong group-hover/card:shadow-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-muted">
                <CardCover project={project} />
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <Eyebrow>{project.category}</Eyebrow>
                <h3 className="typography-h4 text-foreground text-balance">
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
                        className="rounded-full border border-border bg-surface-muted px-3 py-1 font-mono text-[11px] font-medium text-foreground"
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
