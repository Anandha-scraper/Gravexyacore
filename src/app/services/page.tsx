import type { Metadata } from "next";
import { servicesData } from "@/data/servicesData";
import ServicesPageClient from "@/components/ServicesPageClient";

export const metadata: Metadata = {
  title: "Software Engineering & AI Services | Gravexya Core",
  description: "Explore Gravexya Core's full suite of software development services: custom web apps, mobile solutions, AI agents, cloud infrastructure, ERP systems, and UI/UX design.",
  keywords: [
    "Software Engineering Services",
    "Custom Web Development",
    "AI Agent Development",
    "Mobile App Engineering",
    "Enterprise ERP Systems",
    "Gravexya Core Services"
  ],
  alternates: {
    canonical: "https://www.gravexyacore.com/services",
  },
  openGraph: {
    title: "Software Engineering & AI Services | Gravexya Core",
    description: "Explore Gravexya Core's full suite of custom software development and AI engineering services.",
    url: "https://www.gravexyacore.com/services",
    siteName: "Gravexya Core",
    type: "website",
  },
};

export default function ServicesPage() {
  return <ServicesPageClient services={servicesData} />;
}
