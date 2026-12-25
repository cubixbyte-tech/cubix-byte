import type { Metadata } from "next";
import { SelectedCollaborations } from "@/components/shared/selected-collaborations";
import { PageShell } from "@/components/shared/page-shell";
import {
  HomeHero,
  HomeTension,
  HomeOperatingIdea,
  HomeCapabilities,
  HomeSolutions,
  HomeIndustries,
  HomeProcess,
  HomeWorkProof,
} from "@/components/pages/home";
import { homeCta } from "@/content/homepage";
import { homeArtwork } from "@/config/artwork";

const title = "CubixByte | Software Engineering, AI & Digital Solutions";
const description =
  "CubixByte designs and builds custom software, AI workflows and digital platforms for teams modernising how their business runs.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "/",
    images: ["/brand/social/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/brand/social/twitter-image.png"],
  },
};
export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageShell as="div" artwork={homeArtwork} cta={homeCta}>
        <HomeHero />
        <HomeTension />
        <HomeOperatingIdea />
        <HomeCapabilities />
        <HomeSolutions />
        <SelectedCollaborations />
        <HomeIndustries />
        <HomeProcess />
        <HomeWorkProof />
      </PageShell>
    </main>
  );
}
