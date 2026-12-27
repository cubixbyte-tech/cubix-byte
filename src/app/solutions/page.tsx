import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import { SolutionsHero, SolutionsCatalogue, SolutionsDecisions } from "@/components/pages/solutions";
import { solutionsCta } from "@/content/solutions/overview";
import { servicesArtwork } from "@/config/artwork";
const title = "Software Platforms & Business Solutions";
const description = "Explore ten software product solutions: learning, travel, CRM, commerce, AI automation, SaaS, ERP, analytics, portals and scheduling.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/solutions" }, robots: { index:false, follow:false },
  openGraph: {title, description, url:"/solutions", images:["/brand/social/og-image.png"]},
  twitter: {card:"summary_large_image", title, description, images:["/brand/social/twitter-image.png"]},
};
export default function SolutionsPage() {
  return <PageShell artwork={servicesArtwork} cta={solutionsCta}><div className="flex flex-col gap-[var(--layout-section-spacing)]"><SolutionsHero/><SolutionsCatalogue/><SolutionsDecisions/></div></PageShell>;
}
