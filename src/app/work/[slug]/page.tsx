import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { WorkCaseStudy } from "@/components/pages/work";
import { servicesArtwork } from "@/config/artwork";
import { getWorkCaseStudies, getWorkProjectBySlug } from "@/content/work";
import { shellMetadata } from "@/lib/shell-metadata";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getWorkCaseStudies().map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getWorkProjectBySlug(slug);
  return shellMetadata(project?.title, `/work/${slug}`);
}

async function CaseStudyContent({ params }: Props) {
  const { slug } = await params;
  const project = getWorkProjectBySlug(slug);
  if (!project) notFound();
  return <WorkCaseStudy project={project} />;
}

export default function WorkCaseStudyPage({ params }: Props) {
  return (
    <PageShell artwork={servicesArtwork} artworkScope="content">
      <Suspense fallback={<p className="typography-body text-muted-foreground">Loading case study…</p>}>
        <CaseStudyContent params={params} />
      </Suspense>
    </PageShell>
  );
}
