import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projectsData";
import ProjectDetailClient from "@/components/ProjectDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    return {
      title: "Project Not Found | Gravexya Core",
    };
  }

  return {
    title: `${project.title} — Case Study | Gravexya Core`,
    description: project.summary,
    keywords: [
      project.client,
      project.title,
      "Gravexya Core Case Study",
      ...project.techStack
    ],
    alternates: {
      canonical: `https://www.gravexyacore.com/portfolio/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study | Gravexya Core`,
      description: project.summary,
      url: `https://www.gravexyacore.com/portfolio/${project.slug}`,
      siteName: "Gravexya Core",
      images: [
        {
          url: project.heroImage,
          alt: project.title,
        },
      ],
      type: "website",
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    return notFound();
  }

  return <ProjectDetailClient project={project} />;
}
