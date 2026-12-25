import { shellMetadata } from "@/lib/shell-metadata";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { solutions } from "@/config/navigation";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map((item) => ({ slug: item.href.split("/").pop()! }));
}

function getTitle(slug: string) {
  return solutions.find((entry) => entry.href === `/solutions/${slug}`)?.label;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return shellMetadata(getTitle(slug), `/solutions/${slug}`);
}

async function SolutionTitle({ params }: Props) {
  const { slug } = await params;
  const title = getTitle(slug);
  if (!title) notFound();
  return title;
}

export default function SolutionPage({ params }: Props) {
  return (
    <PageShell title={
      <Suspense fallback="Solutions">
        <SolutionTitle params={params} />
      </Suspense>
    } />
  );
}
