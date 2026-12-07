import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/site/Footer";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://www.gravexyacore.com"),
  title: {
    default: "GravexyaCore — Software, design & automation",
    template: "%s | GravexyaCore",
  },
  description:
    "Software, interfaces, and automation built around your business. Explore GravexyaCore’s web platforms, client portals, and product engineering.",
  openGraph: {
    title: "GravexyaCore — Software, design & automation",
    siteName: "GravexyaCore",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "GravexyaCore",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image.png"] },
  verification: { google: "googleb22767f5071bb265" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: "https://www.gravexyacore.com",
    logo: "https://www.gravexyacore.com/logo.png",
    email: site.email,
    telephone: site.phoneHref,
    sameAs: [site.github],
  };
  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
