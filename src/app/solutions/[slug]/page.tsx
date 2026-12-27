import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shared/page-shell";
import { SolutionExperience } from "@/components/pages/solutions";
import { solutions } from "@/config/navigation";
import { servicesArtwork } from "@/config/artwork";
import { getSolution, getSolutionLabel } from "@/content/solutions/profiles";
import { shellMetadata } from "@/lib/shell-metadata";

export const ensureStatic = "navigation";
type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() { return solutions.map(item=>({slug:item.href.split("/").pop()!})); }
async function getProfile(params:Props["params"]) {
  const {slug}=await params;
  const profile=getSolution(slug);
  if(!profile) notFound();
  return profile;
}
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const profile=await getProfile(params);
  const title=getSolutionLabel(profile.slug), description=profile.intro, url=`/solutions/${profile.slug}`;
  return {...shellMetadata(title,url),description,openGraph:{title,description,url,images:["/brand/social/og-image.png"]},twitter:{card:"summary_large_image",title,description,images:["/brand/social/twitter-image.png"]}};
}
async function SolutionContent({params}:Props) {
  const profile=await getProfile(params);
  return <PageShell as="div" artwork={servicesArtwork} cta={{eyebrow:"Define your solution",title:profile.cta,primaryAction:{label:"Start a project",href:"/start-a-project"},secondaryAction:{label:"Request a private consultation",href:"/contact"}}}><SolutionExperience profile={profile}/></PageShell>;
}
export default function SolutionPage({params}:Props) {
  return <main id="main-content" tabIndex={-1}><Suspense fallback={<div className="min-h-screen" aria-busy="true"><span role="status" className="sr-only">Loading solution details…</span></div>}><SolutionContent params={params}/></Suspense></main>;
}
