import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ section: string }> };

const sections: Record<string, string> = {
  work: "Work",
  industries: "Industries",
  solutions: "Solutions",
  careers: "Careers",
  insights: "Insights",
  "privacy-policy": "Privacy Policy",
  "terms-of-use": "Terms of Use",
  "cookie-policy": "Cookie Policy",
  accessibility: "Accessibility",
};

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

function getTitle(section: string) {
  return Object.hasOwn(sections, section) ? sections[section] : undefined;
}

export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  const title = getTitle(section) ?? "Page";
  return {
    title,
    robots: { index: false, follow: false },
    openGraph: { title: `${title} | CubixByte` },
  };
}

async function SectionTitle({ params }: Props) {
  const { section } = await params;
  const title = getTitle(section);
  if (!title) notFound();
  return title;
}

export default function SectionPage({ params }: Props) {
  return (
    <PageShell title={
      <Suspense fallback="CubixByte">
        <SectionTitle params={params} />
      </Suspense>
    } />
  );
}
