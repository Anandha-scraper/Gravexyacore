import type { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Gravexya Core | Get Custom Software Proposal",
  description: "Contact Gravexya Core software engineering team. Send an inquiry or request an instant project proposal estimate for custom web apps, mobile solutions, or AI agents.",
  keywords: [
    "Contact Gravexya Core",
    "Gravexya Core Address",
    "Software Agency Contact",
    "Request Software Proposal",
    "Software Development Quote India"
  ],
  alternates: {
    canonical: "https://www.gravexyacore.com/contact",
  },
  openGraph: {
    title: "Contact Gravexya Core | Get Custom Software Proposal",
    description: "Contact Gravexya Core software engineering team to calculate your custom software or AI proposal.",
    url: "https://www.gravexyacore.com/contact",
    siteName: "Gravexya Core",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
