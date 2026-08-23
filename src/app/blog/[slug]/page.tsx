import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogsData } from "@/data/blogsData";
import BlogArticleDetailClient from "@/components/BlogArticleDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogsData.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const article = blogsData.find((b) => b.slug === resolvedParams.slug);

  if (!article) {
    return {
      title: "Article Not Found | Gravexya Core",
    };
  }

  return {
    title: `${article.title} | Gravexya Core Blog`,
    description: article.summary,
    authors: [{ name: article.author }],
    keywords: [
      article.category,
      article.title,
      "Gravexya Core Engineering",
      "Software Architecture"
    ],
    alternates: {
      canonical: `https://www.gravexyacore.com/blog/${article.slug}`,
    },
    openGraph: {
      title: `${article.title} | Gravexya Core`,
      description: article.summary,
      url: `https://www.gravexyacore.com/blog/${article.slug}`,
      siteName: "Gravexya Core",
      images: [
        {
          url: article.heroImage,
          alt: article.title,
        },
      ],
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
    },
  };
}

export default async function BlogArticleDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const article = blogsData.find((b) => b.slug === resolvedParams.slug);

  if (!article) {
    return notFound();
  }

  const relatedArticles = blogsData
    .filter((b) => article.relatedSlugs.includes(b.slug) || (b.category === article.category && b.slug !== article.slug))
    .slice(0, 3);

  const jsonLdFaq = article.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": article.faqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  } : null;

  return (
    <>
      {jsonLdFaq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      )}
      <BlogArticleDetailClient article={article} relatedArticles={relatedArticles} />
    </>
  );
}
