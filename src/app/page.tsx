import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import ServicesGrid from "@/components/ServicesGrid";
import ProcessTimeline from "@/components/ProcessTimeline";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import SEOContentSection from "@/components/SEOContentSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Gravexya Core | Best Software Development & Enterprise AI Solutions",
  description: "Gravexya Core is a leading custom software development agency in India. We engineer web applications, mobile platforms, enterprise cloud systems, and AI automation engines.",
  keywords: [
    "Gravexya Core",
    "Gravexya",
    "gravexyacore",
    "Software Engineering India",
    "AI Agent Development Company",
    "Custom Web Application Development"
  ],
  alternates: {
    canonical: "https://www.gravexyacore.com/",
  },
  openGraph: {
    title: "Gravexya Core | Best Software Development & Enterprise AI Solutions",
    description: "Engineering custom web applications, mobile platforms, enterprise cloud systems, and AI automation engines.",
    url: "https://www.gravexyacore.com",
    siteName: "Gravexya Core",
    type: "website",
  },
};

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />
      <main style={{ flex: 1 }}>
        <Hero />
        <ClientLogos />
        <ServicesGrid />
        <ProcessTimeline />
        <PortfolioShowcase />
        <SEOContentSection />
      </main>
      <Footer />
    </div>
  );
}
