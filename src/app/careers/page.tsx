import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import { CareersHero, CareersOpenRoles, CareersCollaboration, CareersValues, CareerInterviewProcess } from "@/components/pages/careers";
import { careersCta } from "@/content/careers";
import { servicesArtwork } from "@/config/artwork";

const title = "Careers at CubixByte";
const description = "Explore remote careers in Pakistan across business development, sales, project management and UI/UX design. Find an open position and apply by email.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/careers" },
  robots: { index: false, follow: false },
  openGraph: { title, description, url: "/careers", images: ["/brand/social/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/brand/social/twitter-image.png"] },
};

export default function CareersPage() {
  return (
    <PageShell artwork={servicesArtwork} artworkScope="content" cta={careersCta}>
      <div className="flex flex-col gap-[var(--layout-section-spacing)]">
        <CareersHero />
        <CareersOpenRoles />
        <CareersCollaboration />
        <CareersValues />
        <CareerInterviewProcess />
      </div>
    </PageShell>
  );
}
