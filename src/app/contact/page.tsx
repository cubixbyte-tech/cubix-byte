import type { Metadata } from "next";
import { ConsultationBookingSection } from "./_components/consultation-booking-section";
import { ConsultationOverviewSection } from "./_components/consultation-overview-section";

export const metadata: Metadata = {
  title: "Request a private consultation",
  description:
    "Book a preferred time for a private 30-minute product consultation. Discuss your goals, timeline and budget and leave with clear technical recommendations.",
  openGraph: {
    title: "Request a private consultation | CubixByte",
    description:
      "A focused 30-minute working session about your goals, product idea and practical build options.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <ConsultationOverviewSection />
      <ConsultationBookingSection />
    </main>
  );
}
