import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { PrivacyControls } from "@/components/shared/consent/privacy-controls";
import { siteConfig } from "@/config/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  fallback: ["system-ui", "sans-serif"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "sans-serif"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  robots: { index: false, follow: false },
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
        url: "/brand/social/og-image.png",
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
    images: ["/brand/social/twitter-image.png"],
  },
  icons: {
    icon: [
      { url: "/brand/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon/favicon.ico" },
      { url: "/brand/png/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/png/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/brand/png/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const organizationData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CubixByte",
  url: "https://cubixbyte.com",
  email: siteConfig.email,
  telephone: siteConfig.phoneHref.slice(4),
  sameAs: [siteConfig.linkedin, siteConfig.github, siteConfig.x, siteConfig.instagram, siteConfig.facebook],
  logo: "https://cubixbyte.com/brand/svg/logo.svg",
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
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <PrivacyControls />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />
      </body>
    </html>
  );
}
