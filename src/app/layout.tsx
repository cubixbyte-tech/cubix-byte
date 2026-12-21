import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cubixbyte.com"),
  title: {
    default: "CubixByte | Software built around your business",
    template: "%s | CubixByte",
  },
  description:
    "Practical software, AI and automation for growing businesses. Get a clear plan, a reliable team and software built to make work easier.",
  applicationName: "CubixByte",
  openGraph: {
    type: "website",
    siteName: "CubixByte",
    title: "CubixByte | Software built around your business",
    description:
      "Practical software, AI and automation for growing businesses.",
    url: "https://cubixbyte.com",
    images: [
      {
        url: "/cubixbyte-logo.png",
        width: 1280,
        height: 1280,
        alt: "CubixByte",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CubixByte | Software built around your business",
    description:
      "Practical software, AI and automation for growing businesses.",
    images: ["/cubixbyte-logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const organizationData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CubixByte",
  url: "https://cubixbyte.com",
  email: "hello@cubixbyte.com",
  logo: "https://cubixbyte.com/cubixbyte-logo.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  description:
    "A software development partner building custom products, automation and AI for growing businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />
      </body>
    </html>
  );
}
