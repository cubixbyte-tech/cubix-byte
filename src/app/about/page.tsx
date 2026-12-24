import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";

export const metadata: Metadata = {
  title: "About CubixByte",
  robots: { index: false, follow: false },
  description:
    "Meet the principles behind CubixByte: useful software, careful engineering and a collaborative team based in Lahore and working globally.",
  openGraph: {
    title: "About CubixByte",
    description: "A thoughtful software partner for growing businesses.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <PageShell title="About CubixByte" />;
}
