import { PageShell } from "@/components/shared/page-shell";
import { industries } from "@/config/navigation";
import { notFound } from "next/navigation";
export function generateStaticParams() { return industries.map((item) => ({ slug: item.href.split("/").pop()! })); }
export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = industries.find((entry) => entry.href.endsWith(`/${slug}`)); if (!item) notFound(); return <PageShell title={item.label} />; }
