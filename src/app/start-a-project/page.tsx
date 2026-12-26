import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import {
  ProjectIntroductionForm,
  ProjectNextSteps,
  StartProjectHero,
} from "@/components/pages/start-a-project";
import { startProjectPageCta } from "@/content/start-a-project";
import { servicesArtwork } from "@/config/artwork";

export const metadata: Metadata = {
  title: "Start a Project | CubixByte",
  alternates: { canonical: "/start-a-project" },
  robots: { index: false, follow: false },
  description:
    "Big ideas, small improvements or something entirely new. Share a quick project introduction and we'll figure out the next steps together.",
  openGraph: {
    title: "Start a Project | CubixByte",
    description:
      "Start a conversation about your next project with no lengthy brief required.",
    url: "/start-a-project",
  },
};

export default function StartAProjectPage() {
  return (
    <PageShell artwork={servicesArtwork} cta={startProjectPageCta}>
      <StartProjectHero />
      <ProjectIntroductionForm />
      <ProjectNextSteps />
    </PageShell>
  );
}
