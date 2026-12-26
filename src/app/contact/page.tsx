import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import {
  ConsultationProcess,
  ConsultationValue,
  ContactChannels,
  ContactFaq,
  ContactHero,
} from "@/components/pages/contact";
import { contactPageCta } from "@/content/contact";
import { servicesArtwork } from "@/config/artwork";

export const metadata: Metadata = {
  title: "Contact CubixByte",
  alternates: { canonical: "/contact" },
  robots: { index: false, follow: false },
  description:
    "Request a complimentary 30-minute private consultation. Share your goals, challenges and preferred timing and leave with clear next steps.",
  openGraph: {
    title: "Contact CubixByte | CubixByte",
    description:
      "A complimentary, private 30-minute consultation focused on your business goals and practical next steps.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <PageShell artwork={servicesArtwork} cta={contactPageCta}>
      <ContactHero />
      <ConsultationValue />
      <ConsultationProcess />
      <ContactChannels />
      <ContactFaq />
    </PageShell>
  );
}
