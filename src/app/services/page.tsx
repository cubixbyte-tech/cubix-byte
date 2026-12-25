import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";

export const metadata: Metadata = {
  title: "Software development services",
  alternates: { canonical: "/services" },
  robots: { index: false, follow: false },
  description:
    "From product discovery to custom software, AI automation and mobile apps, get the right-sized team to solve your business problem.",
  openGraph: {
    title: "Software development services | CubixByte",
    description:
      "A practical software partner for your next product, workflow or platform.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return <PageShell title="Software development services" />;
}
