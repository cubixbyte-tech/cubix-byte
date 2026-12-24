import { PageShell } from "@/components/shared/page-shell";
import { services } from "@/config/navigation";
import { notFound } from "next/navigation";
export function generateStaticParams() { return [...new Set(services.map((item) => ({ slug: item.href.split("/").pop()! })))]; }
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = services.find((entry) => entry.href.endsWith(`/${slug}`)); if (!item) notFound(); return <PageShell title={item.label} />; }
