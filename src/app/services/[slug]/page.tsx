import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicesData } from "@/data/servicesData";
import ServiceDetailClient from "@/components/ServiceDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    return {
      title: "Service Not Found | Gravexya Core",
    };
  }

  return {
    title: `${service.title} | Gravexya Core Services`,
    description: service.subtitle || service.shortDesc,
    keywords: [
      service.title,
      "Gravexya Core",
      ...service.techStack,
      ...service.features.slice(0, 3)
    ],
    alternates: {
      canonical: `https://www.gravexyacore.com/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Gravexya Core`,
      description: service.shortDesc,
      url: `https://www.gravexyacore.com/services/${service.slug}`,
      siteName: "Gravexya Core",
      images: [
        {
          url: service.heroImage,
          alt: service.title,
        },
      ],
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const service = servicesData.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    return notFound();
  }

  return <ServiceDetailClient service={service} />;
}
