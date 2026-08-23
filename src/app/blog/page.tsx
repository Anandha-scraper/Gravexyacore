import type { Metadata } from "next";
import { blogsData } from "@/data/blogsData";
import BlogPageClient from "@/components/BlogPageClient";

export const metadata: Metadata = {
  title: "Tech Insights & Engineering Blog | Gravexya Core",
  description: "Deep-dives into enterprise software architecture, AI agent implementation, ERP integration, Next.js optimization, and digital transformation guides by Gravexya Core.",
  keywords: [
    "Gravexya Core Blog",
    "Software Architecture Guides",
    "AI Agent Integration",
    "Next.js Development Best Practices",
    "Enterprise ERP Blog"
  ],
  alternates: {
    canonical: "https://www.gravexyacore.com/blog",
  },
  openGraph: {
    title: "Tech Insights & Engineering Blog | Gravexya Core",
    description: "Deep-dives into software architecture, AI agent implementation, and enterprise digital transformation.",
    url: "https://www.gravexyacore.com/blog",
    siteName: "Gravexya Core",
    type: "website",
  },
};

export default function BlogPage() {
  return <BlogPageClient blogs={blogsData} />;
}
