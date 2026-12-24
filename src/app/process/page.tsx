import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";

export const metadata: Metadata = {
  title: "Our software delivery process",
  robots: { index: false, follow: false },
  description:
    "A clear, collaborative way to plan, build, launch and improve software—with weekly demos and regular updates throughout.",
  openGraph: {
    title: "Our software delivery process | CubixByte",
    description:
      "Know what we’re solving, what comes next and how we’ll measure progress.",
    url: "/process",
  },
};

export default function ProcessPage() {
  return <PageShell title="Our software delivery process" />;
}
