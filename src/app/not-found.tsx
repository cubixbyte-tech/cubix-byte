import { PageShell } from "@/components/shared/page-shell";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <PageShell title="Page not found" />;
}
