import { PageShell } from "@/components/shared/page-shell";
import { solutions } from "@/config/navigation";
import { notFound } from "next/navigation";
export function generateStaticParams() { return solutions.map((item) => ({ slug: item.href.split("/").pop()! })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = solutions.find((entry) => entry.href.endsWith(`/${slug}`)); return { title: item?.label ?? "Solution", robots: { index: false, follow: false } }; }
export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const item = solutions.find((entry) => entry.href.endsWith(`/${slug}`)); if (!item) notFound(); return <PageShell title={item.label} />; }
