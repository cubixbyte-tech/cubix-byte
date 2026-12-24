import { PageShell } from "@/components/shared/page-shell";
import { services } from "@/config/navigation";
import { notFound } from "next/navigation";
const groupedTitles: Record<string, string> = { "engineering-teams": "Dedicated Development Teams & Staff Augmentation", "digital-marketing": "Digital Marketing & SEO" };
const serviceSlugs = [...new Set(services.map((item) => item.href.split("/").pop()!))];
export function generateStaticParams() { return serviceSlugs.map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = services.find((entry) => entry.href.endsWith(`/${slug}`)); return { title: groupedTitles[slug] ?? item?.label ?? "Service", robots: { index: false, follow: false } }; }
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = services.find((entry) => entry.href.endsWith(`/${slug}`)); if (!item) notFound(); return <PageShell title={groupedTitles[slug] ?? item.label} />; }
