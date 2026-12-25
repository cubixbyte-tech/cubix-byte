import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";

export const metadata: Metadata = {
  title: "Contact CubixByte",
  alternates: { canonical: "/contact" },
  robots: { index: false, follow: false },
  description:
    "Book a preferred time for a private 30-minute product consultation. Discuss your goals, timeline and budget and leave with clear technical recommendations.",
  openGraph: {
    title: "Contact CubixByte | CubixByte",
    description:
      "A focused 30-minute working session about your goals, product idea and practical build options.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return <PageShell title="Request a private consultation" />;
}
