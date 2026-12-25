import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import { WorkGallery } from "@/components/pages/work";
import { shellMetadata } from "@/lib/shell-metadata";

export const metadata: Metadata = shellMetadata("Work", "/work");

export default function WorkPage() {
  return (
    <PageShell title="Work">
      <p className="typography-body max-w-[65ch] text-muted-foreground">
        This page shell is ready for the next approved implementation phase.
      </p>
      <WorkGallery />
    </PageShell>
  );
}
