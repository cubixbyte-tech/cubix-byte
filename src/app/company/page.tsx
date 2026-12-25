import type { Metadata } from "next";
import { CompanySections } from "@/components/pages/company";
import { PageShell } from "@/components/shared/page-shell";

export const metadata: Metadata = {
  title: "About CubixByte",
  alternates: { canonical: "/company" },
  robots: { index: false, follow: false },
  description:
    "Meet the principles behind CubixByte: useful software, careful engineering and a collaborative team based in Lahore and working globally.",
  openGraph: {
    title: "About CubixByte",
    description: "A thoughtful software partner for growing businesses.",
    url: "/company",
  },
};

export default function CompanyPage() {
  return (
    <PageShell title="About CubixByte">
      <CompanySections />
    </PageShell>
  );
}
