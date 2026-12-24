import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";

export const metadata: Metadata = {
  title: "NexusOps product walkthrough",
  robots: { index: false, follow: false },
  description:
    "Explore the NexusOps concept: an operations workspace for requests, teams, useful AI assistance and clear access controls.",
  openGraph: {
    title: "NexusOps product walkthrough | CubixByte",
    description:
      "A closer look at an operations platform concept designed around real team workflows.",
    url: "/showcase",
  },
};

export default function ShowcasePage() {
  return <PageShell title="NexusOps product walkthrough" />;
}
