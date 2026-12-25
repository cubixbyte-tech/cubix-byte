import { shellMetadata } from "@/lib/shell-metadata";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { industries } from "@/config/navigation";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((item) => ({ slug: item.href.split("/").pop()! }));
}

function getTitle(slug: string) {
  return industries.find((entry) => entry.href === `/industries/${slug}`)?.label;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return shellMetadata(getTitle(slug), `/industries/${slug}`);
}

async function IndustryTitle({ params }: Props) {
  const { slug } = await params;
  const title = getTitle(slug);
  if (!title) notFound();
  return title;
}

export default function IndustryPage({ params }: Props) {
  return (
    <PageShell title={
      <Suspense fallback="Industries">
        <IndustryTitle params={params} />
      </Suspense>
    } />
  );
}
