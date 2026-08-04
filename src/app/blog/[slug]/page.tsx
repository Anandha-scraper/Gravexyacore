"use client";

import React, { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { blogsData, BlogItem } from "@/data/blogsData";
import {
  List,
  BarChart3,
  Lightbulb,
  Check,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  User,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";

export default function BlogArticleDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const article = blogsData.find((b) => b.slug === slug);

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!article) {
    return notFound();
  }

  // Related articles lookup
  const relatedArticles = blogsData
    .filter((b) => article.relatedSlugs.includes(b.slug) || (b.category === article.category && b.slug !== article.slug))
    .slice(0, 3);

  // FAQ Schema JSON-LD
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
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff" }}>
      {jsonLdFaq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
        />
      )}

      <Header onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />

      <main style={{ flex: 1, paddingBottom: "4rem" }}>
        {/* Article Breadcrumbs & Header Section */}
        <section style={{ padding: "3rem 0 2rem 0", background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
          <div className="container" style={{ maxWidth: "1000px" }}>
            {/* Breadcrumb Navigation */}
            <nav style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "1.2rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
              <ChevronRight size={14} />
              <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>Blog</Link>
              <ChevronRight size={14} />
              <span style={{ color: "var(--accent-orange)", fontWeight: 700 }}>{article.category}</span>
            </nav>

            <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
              <Sparkles size={14} />
              <span>{article.category.toUpperCase()}</span>
            </span>

            {/* H1 Title */}
            <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1.2rem", lineHeight: 1.2 }}>
              {article.title}
            </h1>

            {/* Author / Date / Reading Time Bar */}
            <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", fontSize: "0.92rem", color: "#475569", fontWeight: 600, flexWrap: "wrap" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <User size={16} style={{ color: "var(--accent-orange)" }} />
                By {article.author}
              </span>
              <span>•</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <Calendar size={16} />
                {article.date}
              </span>
              <span>•</span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--accent-orange)", fontWeight: 700 }}>
                <Clock size={16} />
                {article.readTime}
              </span>
            </div>
          </div>
        </section>

        <section style={{ padding: "3rem 0" }}>
          <div className="container" style={{ maxWidth: "1000px" }}>
            
            {/* Hero Image */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "420px",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                marginBottom: "2.5rem",
                border: "1px solid var(--border-orange)",
                boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
              }}
            >
              <Image
                src={article.heroImage}
                alt={article.title}
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </div>

            {/* Introduction Paragraph */}
            <div
              style={{
                fontSize: "1.12rem",
                color: "#1e293b",
                lineHeight: 1.8,
                marginBottom: "2.5rem",
                background: "rgba(230, 81, 0, 0.04)",
                padding: "1.8rem",
                borderRadius: "var(--radius-md)",
                borderLeft: "4px solid var(--accent-orange)",
              }}
            >
              <strong style={{ color: "#0f172a" }}>Executive Summary: </strong>
              {article.intro}
            </div>

            {/* Table of Contents */}
            {article.tableOfContents && article.tableOfContents.length > 0 && (
              <div
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "var(--radius-md)",
                  padding: "1.6rem 2rem",
                  marginBottom: "3rem",
                }}
              >
                <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <List size={18} style={{ color: "var(--accent-orange)" }} />
                  <span>Table of Contents</span>
                </h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  {article.tableOfContents.map((toc) => (
                    <li key={toc.id}>
                      <a
                        href={`#${toc.id}`}
                        style={{
                          color: "var(--accent-orange)",
                          fontWeight: 600,
                          fontSize: "0.95rem",
                          textDecoration: "none",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <ChevronRight size={14} />
                        <span>{toc.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Article Sections Body */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", marginBottom: "3rem" }}>
              {article.sections.map((sec) => (
                <article key={sec.id} id={sec.id} style={{ scrollMarginTop: "6rem" }}>
                  <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem", lineHeight: 1.3 }}>
                    {sec.title}
                  </h2>

                  <p style={{ fontSize: "1.05rem", color: "#334155", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                    {sec.content}
                  </p>

                  {/* Section Image */}
                  {sec.image && (
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "320px",
                        borderRadius: "var(--radius-md)",
                        overflow: "hidden",
                        margin: "1.5rem 0",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Image src={sec.image} alt={sec.title} fill style={{ objectFit: "cover" }} />
                    </div>
                  )}

                  {/* Section Architecture Diagram Box */}
                  {sec.diagram && (
                    <div
                      style={{
                        background: "#ffffff",
                        border: "1px solid var(--border-orange)",
                        borderRadius: "var(--radius-md)",
                        padding: "2rem",
                        margin: "2rem 0",
                        boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)",
                      }}
                    >
                      <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--accent-orange)", marginBottom: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <BarChart3 size={18} />
                        <span>{sec.diagram.title}</span>
                      </h4>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                        {sec.diagram.steps.map((st, idx) => (
                          <div
                            key={idx}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "1rem",
                              background: "#f8fafc",
                              padding: "0.85rem 1.2rem",
                              borderRadius: "var(--radius-sm)",
                              border: "1px solid #e2e8f0",
                            }}
                          >
                            <span style={{ background: "var(--accent-orange)", color: "#ffffff", fontWeight: 800, fontSize: "0.78rem", padding: "0.2rem 0.5rem", borderRadius: "4px" }}>
                              {st.step}
                            </span>
                            <span style={{ fontSize: "0.95rem", color: "#0f172a", fontWeight: 600 }}>
                              {st.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Conclusion */}
            <div style={{ marginBottom: "3rem" }}>
              <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
                Conclusion
              </h2>
              <p style={{ fontSize: "1.05rem", color: "#334155", lineHeight: 1.8 }}>
                {article.conclusion}
              </p>
            </div>

            {/* Key Takeaways Box */}
            <div
              style={{
                background: "rgba(230, 81, 0, 0.06)",
                border: "1px solid var(--border-orange)",
                borderRadius: "var(--radius-md)",
                padding: "2rem",
                marginBottom: "3.5rem",
              }}
            >
              <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Lightbulb size={20} style={{ color: "var(--accent-orange)" }} />
                <span>Key Takeaways</span>
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {article.keyTakeaways.map((item, idx) => (
                  <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.8rem", fontSize: "0.98rem", color: "#0f172a", fontWeight: 600 }}>
                    <Check size={18} style={{ color: "var(--accent-orange)", flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ Section */}
            {article.faqs && article.faqs.length > 0 && (
              <div style={{ marginBottom: "3.5rem" }}>
                <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "1.5rem" }}>
                  Article FAQs
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {article.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "1.4rem",
                        background: "#ffffff",
                        border: openFaq === idx ? "1px solid var(--border-orange-bright)" : "1px solid #e2e8f0",
                        borderRadius: "var(--radius-md)",
                        cursor: "pointer",
                      }}
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", fontWeight: 700, color: "#0f172a" }}>
                        <span>{faq.question}</span>
                        <span style={{ color: "var(--accent-orange)" }}>{openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</span>
                      </div>
                      {openFaq === idx && (
                        <p style={{ marginTop: "1rem", paddingTop: "0.8rem", borderTop: "1px solid #e2e8f0", color: "#475569", fontSize: "0.95rem", lineHeight: 1.6 }}>
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Call to Action Box */}
            <div
              style={{
                background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                borderRadius: "var(--radius-lg)",
                padding: "3rem 2.5rem",
                color: "#ffffff",
                textAlign: "center",
                marginBottom: "4rem",
                boxShadow: "0 15px 40px rgba(15, 23, 42, 0.12)",
              }}
            >
              <h3 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.8rem", color: "#ffffff" }}>
                Need an AI or Custom Software Solution for Your Business?
              </h3>
              <p style={{ color: "#94a3b8", fontSize: "1.05rem", marginBottom: "2rem", maxWidth: "600px", margin: "0 auto 2rem auto" }}>
                Our senior software architects and AI engineers are ready to build your next-gen web platform, mobile app, or automation system.
              </p>
              <button onClick={() => setIsQuoteModalOpen(true)} className="btn-primary" style={{ padding: "0.95rem 2.4rem", fontSize: "1.05rem" }}>
                <span>Contact GravexyaCore</span>
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "1.8rem" }}>
                  Related Articles
                </h3>
                <div className="grid-3">
                  {relatedArticles.map((rel: BlogItem) => (
                    <div
                      key={rel.slug}
                      style={{
                        padding: "1.5rem",
                        background: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        borderRadius: "var(--radius-md)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--accent-orange)", marginBottom: "0.4rem" }}>
                          {rel.category}
                        </div>
                        <h4 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.6rem", lineHeight: 1.3 }}>
                          {rel.title}
                        </h4>
                      </div>
                      <Link
                        href={`/blog/${rel.slug}`}
                        style={{ color: "var(--accent-orange)", fontWeight: 700, fontSize: "0.85rem", textDecoration: "none", marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.3rem" }}
                      >
                        <span>Read Post</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </section>
      </main>

      <Footer onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </div>
  );
}
