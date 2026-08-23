import type { Metadata } from "next";
import "./globals.css";
import { QuoteModalProvider } from "@/context/QuoteModalContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gravexyacore.com"),
  title: {
    default: "Gravexya Core | Custom Software Development & Enterprise AI Solutions",
    template: "%s | Gravexya Core",
  },
  description: "Gravexya Core is a premier custom software development and AI engineering company in India. We build high-performance web applications, mobile apps, AI agents, enterprise cloud systems, and scalable digital solutions.",
  keywords: [
    "Gravexya Core",
    "Gravexya",
    "gravexyacore",
    "Gravexya Core Software",
    "Software Development Company India",
    "Custom Web Application Development",
    "AI Agent Development",
    "Machine Learning Solutions",
    "Mobile App Engineering",
    "Enterprise Automation",
    "Next.js Development Agency",
    "Cloud & DevOps Services"
  ],
  authors: [{ name: "Gravexya Core Engineering Team" }],
  creator: "Gravexya Core",
  publisher: "Gravexya Core",
  alternates: {
    canonical: "https://www.gravexyacore.com/",
  },
  verification: {
    google: "googleb22767f5071bb265",
  },
  other: {
    "google-site-verification": "googleb22767f5071bb265",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Gravexya Core | Next-Gen Software Engineering & AI Solutions",
    description: "Transforming ambitious business ideas into high-performing web platforms, mobile apps, and enterprise AI engines.",
    url: "https://www.gravexyacore.com",
    siteName: "Gravexya Core",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Gravexya Core Banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gravexya Core | Enterprise Software & AI Engineers",
    description: "Custom Web Solutions, AI Automation, Mobile App Engineering, and Enterprise Systems.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Gravexya Core",
    "alternateName": ["Gravexya", "GravexyaCore", "Gravexya Core Software"],
    "url": "https://www.gravexyacore.com",
    "logo": "https://www.gravexyacore.com/logo.png",
    "sameAs": [
      "https://github.com/gravexyacore",
      "https://linkedin.com/company/gravexyacore"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-98765-43210",
      "contactType": "customer service",
      "availableLanguage": ["English", "Tamil", "Hindi"]
    },
    "description": "Leading custom software development and AI engineering firm delivering web applications, mobile platforms, and enterprise automation."
  };

  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Gravexya Core",
    "alternateName": "Gravexya",
    "url": "https://www.gravexyacore.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.gravexyacore.com/?s={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrg) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
      </head>
      <body>
        <QuoteModalProvider>
          {children}
        </QuoteModalProvider>
      </body>
    </html>
  );
}
