import { PageShell } from "@/components/shared/page-shell";
import { notFound } from "next/navigation";
const sections: Record<string, string> = { work: "Work", industries: "Industries", solutions: "Solutions", careers: "Careers", insights: "Insights", "privacy-policy": "Privacy Policy", "terms-of-use": "Terms of Use", "cookie-policy": "Cookie Policy", accessibility: "Accessibility" };
export function generateStaticParams() { return Object.keys(sections).map((section) => ({ section })); }
export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) { const { section } = await params; return { title: sections[section] ?? "Page", robots: { index: false, follow: false }, openGraph: { title: `${sections[section] ?? "Page"} | CubixByte` } }; }
export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) { const { section } = await params; if (!sections[section]) notFound(); return <PageShell title={sections[section]} />; }
