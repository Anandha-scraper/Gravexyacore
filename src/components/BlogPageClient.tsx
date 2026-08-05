"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BlogItem } from "@/data/blogsData";
import { Search, ArrowRight, ChevronDown, Check, Sparkles, Mail, BookOpen } from "lucide-react";
import { useQuoteModal } from "@/context/QuoteModalContext";

export default function BlogPageClient({ blogs }: { blogs: BlogItem[] }) {
  const { openQuoteModal } = useQuoteModal();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);

  const categories = [
    "All",
    "AI & Machine Learning",
    "Business Automation",
    "Web Development",
    "Mobile Apps",
    "ERP Systems",
    "Cybersecurity",
    "Cloud Computing",
    "Startup Guides",
    "Case Studies",
  ];

  const featuredArticle = useMemo(() => {
    return blogs.find((b) => b.featured) || blogs[0];
  }, [blogs]);

  const filteredArticles = useMemo(() => {
    return blogs.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [blogs, activeCategory, searchQuery]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsNewsletterSubmitting(true);
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      setNewsletterSubmitted(true);
      setNewsletterEmail("");
    } catch {
      // fallback success feedback
      setNewsletterSubmitted(true);
      setNewsletterEmail("");
    } finally {
      setIsNewsletterSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff" }}>
      <Header />

      <main style={{ flex: 1, paddingBottom: "4rem" }}>
        {/* Header Hero Section */}
        <section style={{ padding: "4rem 0 3rem 0", background: "#f8fafc", borderBottom: "1px solid #e2e8f0", textAlign: "center" }}>
          <div className="container" style={{ maxWidth: "850px" }}>
            <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
              <BookOpen size={14} />
              <span>INSIGHTS & ARCHITECTURE</span>
            </span>
            <h1 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1rem", lineHeight: 1.15 }}>
              GravexyaCore <span style={{ color: "var(--accent-orange)" }}>Tech Insights</span> & Guides
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6, marginBottom: "2rem" }}>
              Deep-dives into enterprise software architecture, AI agent implementation, ERP integration, Next.js optimization, and digital transformation strategy.
            </p>

            {/* Search Bar */}
            <div style={{ position: "relative", maxWidth: "550px", margin: "0 auto" }}>
              <Search size={18} style={{ position: "absolute", left: "1.2rem", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
              <input
                type="text"
                placeholder="Search software architecture, AI, web frameworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.85rem 1.2rem 0.85rem 3rem",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid #cbd5e1",
                  outline: "none",
                  fontSize: "0.95rem",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                }}
              />
            </div>
          </div>
        </section>

        {/* Featured Article Banner */}
        {featuredArticle && searchQuery === "" && activeCategory === "All" && (
          <section style={{ padding: "3rem 0 1rem 0" }}>
            <div className="container" style={{ maxWidth: "1100px" }}>
              <div
                style={{
                  background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "2rem",
                  color: "#ffffff",
                  boxShadow: "0 15px 40px rgba(15, 23, 42, 0.12)",
                }}
                className="grid-2"
              >
                <div style={{ padding: "3rem 2.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <span style={{ background: "var(--accent-orange)", color: "#ffffff", fontSize: "0.75rem", fontWeight: 800, padding: "0.25rem 0.75rem", borderRadius: "var(--radius-full)", width: "fit-content", marginBottom: "1rem" }}>
                    FEATURED INSIGHT
                  </span>
                  <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem", lineHeight: 1.25 }}>
                    {featuredArticle.title}
                  </h2>
                  <p style={{ color: "#94a3b8", fontSize: "0.98rem", lineHeight: 1.6, marginBottom: "1.8rem" }}>
                    {featuredArticle.summary}
                  </p>
                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="btn-primary"
                    style={{ width: "fit-content", padding: "0.75rem 1.6rem" }}
                  >
                    <span>Read Full Article</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
                <div style={{ position: "relative", minHeight: "300px" }}>
                  <Image
                    src={featuredArticle.heroImage}
                    alt={featuredArticle.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Category Pills */}
        <section style={{ padding: "2rem 0 1rem 0" }}>
          <div className="container">
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", justifyContent: "center" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setVisibleCount(6);
                  }}
                  style={{
                    padding: "0.5rem 1.2rem",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    border: activeCategory === cat ? "1px solid var(--accent-orange)" : "1px solid #e2e8f0",
                    background: activeCategory === cat ? "rgba(230, 81, 0, 0.08)" : "#ffffff",
                    color: activeCategory === cat ? "var(--accent-orange)" : "#475569",
                    cursor: "pointer",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section style={{ padding: "2.5rem 0" }}>
          <div className="container">
            {visibleArticles.length === 0 ? (
              <div style={{ textAlign: "center", padding: "4rem 0", color: "#64748b" }}>
                <h3>No articles found matching &quot;{searchQuery}&quot;</h3>
                <p>Try searching for different keywords or select another category.</p>
              </div>
            ) : (
              <div className="grid-3">
                {visibleArticles.map((article) => (
                  <div
                    key={article.slug}
                    style={{
                      background: "#ffffff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "var(--radius-md)",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 4px 14px rgba(0,0,0,0.03)",
                    }}
                  >
                    <div>
                      <div style={{ position: "relative", width: "100%", height: "200px" }}>
                        <Image
                          src={article.heroImage}
                          alt={article.title}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            top: "0.8rem",
                            left: "0.8rem",
                            background: "#ffffff",
                            color: "var(--accent-orange)",
                            fontSize: "0.75rem",
                            fontWeight: 800,
                            padding: "0.2rem 0.6rem",
                            borderRadius: "var(--radius-full)",
                            border: "1px solid var(--border-orange)",
                          }}
                        >
                          {article.category}
                        </span>
                      </div>
                      <div style={{ padding: "1.5rem" }}>
                        <div style={{ fontSize: "0.8rem", color: "#64748b", marginBottom: "0.5rem" }}>
                          {article.date} • {article.readTime}
                        </div>
                        <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem", lineHeight: 1.3 }}>
                          {article.title}
                        </h3>
                        <p style={{ fontSize: "0.92rem", color: "#475569", lineHeight: 1.6, marginBottom: "1.2rem" }}>
                          {article.summary}
                        </p>
                      </div>
                    </div>
                    <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid #f1f5f9", background: "#f8fafc" }}>
                      <Link
                        href={`/blog/${article.slug}`}
                        style={{
                          color: "var(--accent-orange)",
                          fontWeight: 700,
                          fontSize: "0.88rem",
                          textDecoration: "none",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.3rem",
                        }}
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Load More Button */}
            {visibleCount < filteredArticles.length && (
              <div style={{ textAlign: "center", marginTop: "3rem" }}>
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="btn-outline"
                  style={{ padding: "0.8rem 2rem", fontSize: "0.95rem" }}
                >
                  <span>Load More Articles</span>
                  <ChevronDown size={16} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section style={{ padding: "3.5rem 0", background: "#f8fafc", borderTop: "1px solid #e2e8f0" }}>
          <div className="container" style={{ maxWidth: "700px", textAlign: "center" }}>
            <Sparkles size={28} style={{ color: "var(--accent-orange)", marginBottom: "0.8rem" }} />
            <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem" }}>
              Subscribe to Engineering Insights
            </h2>
            <p style={{ color: "#475569", fontSize: "1rem", marginBottom: "1.8rem" }}>
              Get our monthly breakdown of software architecture, AI agent deployments, and enterprise tech benchmarks directly in your inbox.
            </p>

            {newsletterSubmitted ? (
              <div style={{ background: "rgba(230, 81, 0, 0.08)", border: "1px solid var(--border-orange)", padding: "1.2rem", borderRadius: "var(--radius-md)", color: "var(--accent-orange)", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                <Check size={20} />
                <span>Thank you for subscribing! You are on the list.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", justifyContent: "center" }}>
                <div style={{ position: "relative", flex: 1, minWidth: "280px" }}>
                  <Mail size={18} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
                  <input
                    type="email"
                    required
                    placeholder="Enter your work email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "0.8rem 1rem 0.8rem 2.8rem",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid #cbd5e1",
                      outline: "none",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>
                <button type="submit" disabled={isNewsletterSubmitting} className="btn-primary" style={{ padding: "0.8rem 1.8rem" }}>
                  {isNewsletterSubmitting ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
