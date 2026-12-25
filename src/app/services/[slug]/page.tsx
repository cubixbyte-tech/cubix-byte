import { shellMetadata } from "@/lib/shell-metadata";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { services } from "@/config/navigation";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

const groupedTitles: Record<string, string> = {
  "engineering-teams": "Dedicated Development Teams & Staff Augmentation",
  "digital-marketing": "Digital Marketing & SEO",
};

const serviceSlugs = [...new Set(services.map((item) => item.href.split("/").pop()!))];

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

function getTitle(slug: string) {
  const item = services.find((entry) => entry.href === `/services/${slug}`);
  return item ? groupedTitles[slug] ?? item.label : undefined;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return shellMetadata(getTitle(slug), `/services/${slug}`);
}

async function ServiceTitle({ params }: Props) {
  const { slug } = await params;
  const title = getTitle(slug);
  if (!title) notFound();
  return title;
}

export default function ServicePage({ params }: Props) {
  return (
    <PageShell title={
      <Suspense fallback="Services">
        <ServiceTitle params={params} />
      </Suspense>
    } />
  );
}
