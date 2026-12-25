import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function shellMetadata(title: string | undefined, url: string): Metadata {
  if (!title) notFound();

  return {
    title,
    alternates: { canonical: url },
    robots: { index: false, follow: false },
    openGraph: {
      title: `${title} | CubixByte`,
      url,
      images: ["/brand/social/og-image.png"],
    },
  };
}
