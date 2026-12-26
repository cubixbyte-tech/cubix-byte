import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Start a Project | CubixByte",
  alternates: { canonical: "/start-a-project" },
  robots: { index: false, follow: false },
  description:
    "Guided project discovery to help clarify your business objectives, scope, timeline and optional budget before preparing your project brief.",
  openGraph: {
    title: "Start a Project | CubixByte",
    description:
      "Share your business objectives, project scope and timeline to prepare a structured project enquiry.",
    url: "/start-a-project",
  },
};

export default function StartAProjectPage() {
  return (
    <PageShell
      title="Start a project"
      artwork="subtle"
      cta={{
        eyebrow: "PREFER A CONVERSATION FIRST?",
        title: "Request a private consultation.",
        description:
          "Book a complimentary 30-minute conversation to explore your ideas and next steps.",
        primaryAction: {
          label: "Request a Consultation",
          href: "/contact",
        },
      }}
    >
      <p className="typography-body max-w-[65ch] text-muted-foreground">
        Our guided project discovery experience is being prepared for Phase 02.
        In the meantime, you can request a complimentary 30-minute private
        consultation to discuss your project.
      </p>
      <div className="mt-8">
        <ButtonLink href="/contact">Request a Consultation</ButtonLink>
      </div>
    </PageShell>
  );
}
