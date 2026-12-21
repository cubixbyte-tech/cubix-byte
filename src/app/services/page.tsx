import type { Metadata } from "next";
import { serviceSchema } from "./data";
import { ServiceOfferingsSection } from "./_components/service-offerings-section";
import { ServicesHero } from "./_components/services-hero";
import { ServicesPromiseSection } from "./_components/services-promise-section";

export const metadata: Metadata = {
  title: "Software development services",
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
  return (
    <main id="main-content">
      <ServicesHero />
      <ServiceOfferingsSection />
      <ServicesPromiseSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </main>
  );
}
