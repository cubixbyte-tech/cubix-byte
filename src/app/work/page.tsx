import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import { WorkGallery, WorkHero } from "@/components/pages/work";
import { servicesArtwork } from "@/config/artwork";
import { shellMetadata } from "@/lib/shell-metadata";

export const metadata: Metadata = shellMetadata("Work", "/work");

export default function WorkPage() {
  return (
    <PageShell artwork={servicesArtwork}>
      <WorkHero />
      <WorkGallery />
    </PageShell>
  );
}
