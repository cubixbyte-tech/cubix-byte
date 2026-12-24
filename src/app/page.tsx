import { PageShell } from "@/components/shared/page-shell";
import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function Home() {
  return <PageShell title="CubixByte" />;
}
