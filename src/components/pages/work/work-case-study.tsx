import type { ReactNode } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import type { WorkImage, WorkProject } from "@/content/work";
import { AiLabSecurityCoverMockup } from "./ai-lab-security-cover-mockup";
import { ApexCryptoCoverMockup } from "./apex-crypto-cover-mockup";
import { BuildMateCoverMockup } from "./buildmate-cover-mockup";
import { WorkCaseStudyHero } from "./work-case-study-hero";

function ImageSlot({
  image,
  title,
  sizes,
  priority = false,
  iconSize = 28,
}: {
  image: WorkImage;
  title: string;
  sizes: string;
  priority?: boolean;
  iconSize?: number;
}) {
  const hasImage = image.src.trim().length > 0;

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-surface-muted transition-[border-color,box-shadow,transform] duration-300 ease-standard group-hover/gallery:-translate-y-0.5 group-hover/gallery:border-jade/60 group-hover/gallery:shadow-[0_12px_28px_-12px_rgba(30,138,110,0.28)] motion-reduce:transition-none motion-reduce:group-hover/gallery:translate-y-0">
      {hasImage ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-standard motion-reduce:transition-none motion-safe:group-hover/gallery:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
          <ImageIcon
            size={iconSize}
            aria-hidden="true"
            className="text-muted-foreground"
          />
          <span className="typography-label text-muted-foreground">
            Image placeholder
          </span>
          <span className="typography-caption text-muted-foreground">
            {image.caption ?? title}
          </span>
        </div>
      )}
    </div>
  );
}

function CoverVisual({ project }: { project: WorkProject }) {
  const hasCoverImage = project.image.src.trim().length > 0;
  if (!hasCoverImage) {
    if (project.caseStudy?.mockupVariant === "buildmate") {
      return <BuildMateCoverMockup />;
    }
    if (project.caseStudy?.mockupVariant === "ai-lab-security") {
      return <AiLabSecurityCoverMockup />;
    }
    if (project.caseStudy?.mockupVariant === "apex-crypto") {
      return <ApexCryptoCoverMockup />;
    }
  }

  return (
    <ImageSlot
      image={project.image}
      title={`${project.title} cover image`}
      sizes="(min-width: 1440px) 1312px, 100vw"
      priority
      iconSize={32}
    />
  );
}

function EditorialSection({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-6 border-t border-border py-10 md:py-14 lg:grid-cols-[minmax(0,32%)_minmax(0,1fr)] lg:gap-12 xl:gap-20"
    >
      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className="typography-h2 text-foreground text-balance">
          {title}
        </h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export function WorkCaseStudy({ project }: { project: WorkProject }) {
  const caseStudy = project.caseStudy;
  if (!caseStudy) return null;

  const client = caseStudy.client?.approved ? caseStudy.client : undefined;
  const hasFeatures = caseStudy.features.length > 0;
  const hasTechnologies = caseStudy.technologies.length > 0;
  const hasWorkflow = Boolean(
    caseStudy.workflow && caseStudy.workflow.length > 0,
  );
  const hasGallery = caseStudy.gallery.length > 0;
  const showFeaturesSection = hasFeatures || Boolean(caseStudy.featuresNote);
  const showTechSection =
    hasTechnologies || Boolean(caseStudy.technologiesNote);

  return (
    <>
      <article className="relative z-raised">
        <WorkCaseStudyHero
          category={project.category}
          title={project.title}
          description={caseStudy.intro}
        />

        {/* Full-width Cover Visual */}
        <div className="mb-12 md:mb-16">
          <CoverVisual project={project} />
        </div>

        {/* Sticky Editorial Sections */}
        <EditorialSection id="project-snapshot-title" eyebrow="Details" title="Project Snapshot">
          <dl className="divide-y divide-border border-b border-border">
            <div className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="typography-label text-muted-foreground">Industry</dt>
              <dd className="typography-body font-medium text-foreground">
                {caseStudy.industry ?? "Pending confirmation"}
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="typography-label text-muted-foreground">
                Project Type
              </dt>
              <dd className="typography-body font-medium text-foreground">
                {caseStudy.projectType ?? "Pending confirmation"}
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="typography-label text-muted-foreground">Category</dt>
              <dd className="typography-body font-medium text-foreground">
                {project.category}
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="typography-label text-muted-foreground">
                Technologies
              </dt>
              <dd className="typography-body text-foreground">
                {hasTechnologies
                  ? caseStudy.technologies.join(" · ")
                  : "Pending verification"}
              </dd>
            </div>
          </dl>
        </EditorialSection>

        <EditorialSection id="project-overview-title" eyebrow="Overview" title="Project Overview">
          <p className="typography-body-large layout-measure text-muted-foreground">
            {caseStudy.overview}
          </p>
        </EditorialSection>

        <EditorialSection id="business-challenge-title" eyebrow="Challenge" title="Business Challenge">
          <p className="typography-body-large layout-measure text-muted-foreground">
            {caseStudy.problem}
          </p>
        </EditorialSection>

        <EditorialSection id="our-solution-title" eyebrow="Approach" title="Our Solution">
          <p className="typography-body-large layout-measure text-muted-foreground">
            {caseStudy.solution}
          </p>
        </EditorialSection>

        {showFeaturesSection && (
          <EditorialSection id="key-features-title" eyebrow="Capabilities" title="Key Features">
            {hasFeatures ? (
              <ul className="divide-y divide-border border-b border-border">
                {caseStudy.features.map((item, index) => {
                  const feature =
                    typeof item === "string" ? { title: item } : item;
                  return (
                    <li
                      key={`${project.id}-feature-${index}`}
                      className="py-6 first:pt-0"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="typography-label shrink-0 text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h3 className="typography-h5 text-foreground">
                            {feature.title}
                          </h3>
                          {feature.description && (
                            <p className="typography-body layout-measure mt-2 text-muted-foreground">
                              {feature.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="typography-body layout-measure text-muted-foreground">
                {caseStudy.featuresNote}
              </p>
            )}
          </EditorialSection>
        )}

        {hasWorkflow && caseStudy.workflow && (
          <EditorialSection id="workflow-title" eyebrow="Process" title="Monitoring Workflow">
            <ol className="divide-y divide-border border-b border-border">
              {caseStudy.workflow.map((item) => (
                <li
                  key={`${project.id}-step-${item.step}`}
                  className="flex items-baseline gap-4 py-5 first:pt-0"
                >
                  <span className="typography-label shrink-0 text-primary">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="typography-h5 text-foreground">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="typography-body layout-measure mt-1.5 text-muted-foreground">
                        {item.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </EditorialSection>
        )}

        {showTechSection && (
          <EditorialSection id="technologies-title" eyebrow="Stack" title="Tech Stack">
            {hasTechnologies ? (
              <div>
                {caseStudy.techStackSummary && (
                  <p className="typography-body-large layout-measure mb-6 text-muted-foreground">
                    {caseStudy.techStackSummary}
                  </p>
                )}
                <ul
                  aria-label={`${project.title} tech stack`}
                  className="flex flex-wrap gap-2.5"
                >
                  {caseStudy.technologies.map((item) => (
                    <li
                      key={`${project.id}-tech-${item}`}
                      className="rounded-full border border-border bg-surface-muted px-4 py-1.5 font-mono text-xs font-medium text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="typography-body layout-measure text-muted-foreground">
                {caseStudy.technologiesNote}
              </p>
            )}
          </EditorialSection>
        )}

        {hasGallery && (
          <div className="[anchor-name:--ribbon-middle]">
            <EditorialSection id="case-study-gallery-title" eyebrow="Screenshots" title="Project Gallery">
              <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                {caseStudy.gallery.map((image, index) => {
                  const isFeatured = caseStudy.gallery.length === 3 && index === 0;
                  return (
                    <li
                      key={`${project.id}-gallery-${index}`}
                      className={isFeatured ? "min-w-0 md:col-span-2" : "min-w-0"}
                    >
                      <figure className="group/gallery m-0">
                        <ImageSlot
                          image={image}
                          title={`${project.title} screenshot ${index + 1}`}
                          sizes={
                            isFeatured
                              ? "(min-width: 1024px) 68vw, 100vw"
                              : "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
                          }
                        />
                        {image.caption && (
                          <figcaption className="typography-caption mt-3 text-muted-foreground">
                            {image.caption}
                          </figcaption>
                        )}
                      </figure>
                    </li>
                  );
                })}
              </ul>
            </EditorialSection>
          </div>
        )}
        {client && (
          <EditorialSection id="client-info-title" eyebrow="Client" title="Client Information">
            <dl className="divide-y divide-border border-b border-border">
              {client.name && (
                <div className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="typography-label text-muted-foreground">
                    Organization
                  </dt>
                  <dd className="typography-body text-foreground">
                    {client.name}
                  </dd>
                </div>
              )}
              {client.industry && (
                <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="typography-label text-muted-foreground">
                    Industry
                  </dt>
                  <dd className="typography-body text-foreground">
                    {client.industry}
                  </dd>
                </div>
              )}
              {client.location && (
                <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="typography-label text-muted-foreground">
                    Location
                  </dt>
                  <dd className="typography-body text-foreground">
                    {client.location}
                  </dd>
                </div>
              )}
              {client.note && (
                <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="typography-label text-muted-foreground">
                    Engagement
                  </dt>
                  <dd className="typography-body text-foreground">
                    {client.note}
                  </dd>
                </div>
              )}
            </dl>
          </EditorialSection>
        )}
      </article>
    </>
  );
}
