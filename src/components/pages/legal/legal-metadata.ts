import type { Metadata } from "next";
import type { LegalDocument } from "@/content/legal";

export function legalMetadata(document: LegalDocument): Metadata {
  const url = `/${document.slug}`;
  return {
    title: document.title,
    description: document.summary,
    alternates: { canonical: url },
    robots: { index: false, follow: false },
    openGraph: { title: `${document.title} | CubixByte`, description: document.summary, url, images: ["/brand/social/og-image.png"] },
    twitter: { card: "summary_large_image", title: document.title, description: document.summary, images: ["/brand/social/twitter-image.png"] },
  };
}
