import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { CareerJobDetail } from "@/components/pages/careers";
import { careerJobHref, careerJobs, careersCta, getCareerJob } from "@/content/careers";
import { servicesArtwork } from "@/config/artwork";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return careerJobs.map(({ slug }) => ({ slug }));
}

async function resolveJob(params: Props["params"]) {
  return getCareerJob((await params).slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await resolveJob(params);
  const title = `${job.title} — ${job.specialty} | Careers`;
  const description = `${job.title} at CubixByte: ${job.employment.toLowerCase()}, remote within Pakistan, ${job.compensation.toLowerCase()}. Explore responsibilities and apply by email.`;
  const url = careerJobHref(job);
  return {
    title, description,
    alternates: { canonical: url },
    robots: { index: false, follow: false },
    openGraph: { title: `${title} | CubixByte`, description, url, images: ["/brand/social/og-image.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/brand/social/twitter-image.png"] },
  };
}

async function JobContent({ params }: Props) {
  const job = await resolveJob(params);
  return (
    <PageShell as="div" artwork={servicesArtwork} artworkScope="content" cta={careersCta}>
      <CareerJobDetail job={job} />
    </PageShell>
  );
}

export default function JobPage({ params }: Props) {
  return (
    <main id="main-content" tabIndex={-1}>
      <Suspense fallback={<div aria-busy="true" className="min-h-screen"><span role="status" className="sr-only">Loading job details…</span></div>}>
        <JobContent params={params} />
      </Suspense>
    </main>
  );
}
