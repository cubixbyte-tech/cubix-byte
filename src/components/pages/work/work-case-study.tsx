import type { ReactNode } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import type { WorkImage, WorkProject } from "@/content/work";
import { workCaseStudySections } from "@/content/work-case-study";
import { AiLabSecurityCoverMockup } from "./ai-lab-security-cover-mockup";
import { ApexCryptoCoverMockup } from "./apex-crypto-cover-mockup";
import { BuildMateCoverMockup } from "./buildmate-cover-mockup";
import { WorkCaseStudyHero } from "./work-case-study-hero";
import styles from "./work-case-study.module.css";

function ImageSlot({
  image,
  title,
  sizes,
  priority = false,
  iconSize = 28,
  screenshot = false,
}: {
  image: WorkImage;
  title: string;
  sizes: string;
  priority?: boolean;
  iconSize?: number;
  screenshot?: boolean;
}) {
  const hasImage = image.src.trim().length > 0;

  return (
    <div className={`relative w-full overflow-hidden rounded-lg border border-border bg-surface-muted ${screenshot && image.width && image.height ? "" : "aspect-[16/10]"}`}>
      {hasImage && screenshot && image.width && image.height ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          className="block h-auto w-full"
        />
      ) : hasImage ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={screenshot ? "object-contain" : "object-cover"}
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

function CaseSection({ id, eyebrow, title, className = "", children }: {
  id: string;
  eyebrow?: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={className}>
      <header className={styles.sectionHeading}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className="typography-h3 mt-3 scroll-mt-28 text-balance">{title}</h2>
      </header>
      {children}
    </section>
  );
}

export function WorkCaseStudy({ project }: { project: WorkProject }) {
  const study = project.caseStudy;
  if (!study) return null;
  const client = study.client?.approved ? study.client : undefined;
  const hasFeatures = study.features.length > 0 || Boolean(study.featuresNote);
  const hasWorkflow = Boolean(study.workflow?.length);
  const hasStack = study.technologies.length > 0 || Boolean(study.technologiesNote);
  const hasGallery = study.gallery.length > 0;
  const availableSections = {
    snapshot: true, overview: true, challenge: true, solution: true,
    features: hasFeatures, workflow: hasWorkflow, stack: hasStack,
    gallery: hasGallery, client: Boolean(client),
  };
  const sections = workCaseStudySections.filter(({ key }) => availableSections[key]);

  return (
    <article className={styles.caseStudy}>
      <WorkCaseStudyHero category={project.category} title={project.title} description={study.intro} />
      <div className={styles.cover}><CoverVisual project={project} /></div>
      <nav className={styles.navigation} aria-label="Case study sections">
        {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>

      <CaseSection id="project-snapshot-title" eyebrow="Details" title="Project Snapshot" className={styles.snapshot}>
        <dl className={styles.facts}>
          <div><dt>Industry</dt><dd>{study.industry ?? "Pending confirmation"}</dd></div>
          <div><dt>Project Type</dt><dd>{study.projectType ?? "Pending confirmation"}</dd></div>
          <div><dt>Category</dt><dd>{project.category}</dd></div>
          <div><dt>Technologies</dt><dd>{study.technologies.length ? study.technologies.join(" · ") : "Pending verification"}</dd></div>
        </dl>
      </CaseSection>

      <CaseSection id="project-overview-title" eyebrow="Overview" title="Project Overview" className={styles.overview}>
        <p className="typography-body-large text-pretty">{study.overview}</p>
      </CaseSection>

      <div className={styles.story}>
        <CaseSection id="business-challenge-title" eyebrow="Challenge" title="Business Challenge" className={styles.challenge}>
          <p className="typography-body text-pretty text-muted-foreground">{study.problem}</p>
        </CaseSection>
        <CaseSection id="our-solution-title" eyebrow="Approach" title="Our Solution" className={styles.solution}>
          <p className="typography-body text-pretty text-muted-foreground">{study.solution}</p>
        </CaseSection>
      </div>

      {hasFeatures && (
        <CaseSection id="key-features-title" eyebrow="Capabilities" title="Key Features" className={styles.features}>
          {study.features.length ? (
            <ul className={styles.featureGrid}>
              {study.features.map((item, index) => {
                const feature = typeof item === "string" ? { title: item } : item;
                return <li key={feature.title}>
                  <span className="typography-label text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="typography-h5 mt-5">{feature.title}</h3>
                  {feature.description && <p className="typography-body mt-3 text-muted-foreground">{feature.description}</p>}
                </li>;
              })}
            </ul>
          ) : <p className="typography-body text-muted-foreground">{study.featuresNote}</p>}
        </CaseSection>
      )}

      {hasWorkflow && study.workflow && (
        <CaseSection id="workflow-title" eyebrow="Process" title="Monitoring Workflow" className={styles.workflow}>
          <ol className={styles.timeline}>
            {study.workflow.map(item => <li key={item.step}>
              <span className="typography-label text-primary">{item.step}</span>
              <h3 className="typography-h5 mt-5">{item.title}</h3>
              {item.description && <p className="typography-body mt-3 text-muted-foreground">{item.description}</p>}
            </li>)}
          </ol>
        </CaseSection>
      )}

      {hasStack && (
        <CaseSection id="technologies-title" eyebrow="Stack" title="Tech Stack" className={styles.stack}>
          <div>
            {study.technologies.length ? <>
              {study.techStackSummary && <p className="typography-body-large layout-measure text-muted-foreground">{study.techStackSummary}</p>}
              <ul className={styles.technologies} aria-label={`${project.title} tech stack`}>
                {study.technologies.map(item => <li key={item}>{item}</li>)}
              </ul>
            </> : <p className="typography-body text-muted-foreground">{study.technologiesNote}</p>}
          </div>
        </CaseSection>
      )}

      {hasGallery && (
        <CaseSection id="case-study-gallery-title" eyebrow="Screenshots" title="Project Gallery" className={styles.gallery}>
          <ul className={styles.galleryGrid}>
            {study.gallery.map((image, index) => {
              const featured = study.gallery.length === 3 && index === 0;
              return <li key={`${project.id}-gallery-${index}`} className={featured ? styles.featuredImage : undefined}>
                <figure className="group/gallery m-0">
                  <ImageSlot image={image} screenshot title={`${project.title} screenshot ${index + 1}`} sizes={featured ? "(min-width: 1440px) 1312px, 90vw" : "(min-width: 1440px) 640px, (min-width: 768px) 45vw, 90vw"} />
                  {image.caption && <figcaption className="typography-caption mt-3 text-muted-foreground">{image.caption}</figcaption>}
                </figure>
              </li>;
            })}
          </ul>
        </CaseSection>
      )}

      {client && (
        <CaseSection id="client-info-title" eyebrow="Client" title="Client Information" className={styles.client}>
          <dl className={styles.facts}>
            {client.name && <div><dt>Organization</dt><dd>{client.name}</dd></div>}
            {client.industry && <div><dt>Industry</dt><dd>{client.industry}</dd></div>}
            {client.location && <div><dt>Location</dt><dd>{client.location}</dd></div>}
            {client.note && <div><dt>Engagement</dt><dd>{client.note}</dd></div>}
          </dl>
        </CaseSection>
      )}
    </article>
  );
}
