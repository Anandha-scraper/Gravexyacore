"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { blogsData, BlogItem } from "@/data/blogsData";
import { Search, ArrowRight, ChevronDown, Check, Sparkles, Mail, BookOpen } from "lucide-react";

export default function BlogPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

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

  // Featured Article
  const featuredArticle = useMemo(() => {
    return blogsData.find((b) => b.featured) || blogsData[0];
  }, []);

  // Filtered Articles
  const filteredArticles = useMemo(() => {
    return blogsData.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);

  const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsNewsletterSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("access_key", "81b667ba-30ea-44e5-a43c-ce4fd5103904");
      payload.append("subject", "New Blog Newsletter Subscription - GravexyaCore");
      payload.append("email", newsletterEmail);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });

      const data = await response.json();
      if (data.success) {
        setNewsletterSubmitted(true);
      }
    } catch {
      // fallback UX success state
      setNewsletterSubmitted(true);
    } finally {
      setIsNewsletterSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff" }}>
      <Header onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />

      <main style={{ flex: 1, paddingBottom: "3rem" }}>
        {/* Compact Hero Section with Wider Container */}
        <section
          style={{
            padding: "3rem 0 2rem 0",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            textAlign: "center",
          }}
        >
          <div className="container" style={{ maxWidth: "1100px" }}>
            <span className="badge-subtle" style={{ marginBottom: "0.8rem" }}>
              <BookOpen size={14} style={{ color: "var(--accent-orange)" }} />
              <span>Insights & Technical Resources</span>
            </span>

            <h1 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem", lineHeight: 1.15 }}>
              Practical Guides on <span style={{ color: "var(--accent-orange)" }}>AI, Automation & Software</span>
            </h1>

            <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6, marginBottom: "1.8rem", maxWidth: "850px", margin: "0 auto 1.8rem auto" }}>
              Expert technical analysis, architectural decision frameworks, and enterprise software engineering insights from the GravexyaCore team.
            </p>

            {/* Search Bar */}
            <div
              style={{
                position: "relative",
                maxWidth: "750px",
                margin: "0 auto 1.8rem auto",
              }}
            >
              <input
                type="text"
                placeholder="Search articles by title, topic, or keyword (e.g. ERP, AI, Next.js)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.9rem 1.4rem 0.9rem 3rem",
                  borderRadius: "var(--radius-full)",
                  background: "#ffffff",
                  border: "1px solid var(--border-orange)",
                  color: "#0f172a",
                  fontSize: "0.95rem",
                  outline: "none",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                }}
              />
              <Search
                size={18}
                style={{ position: "absolute", left: "1.2rem", top: "50%", transform: "translateY(-50%)", color: "#64748b" }}
              />
            </div>

            {/* Category Filter Chips */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.5rem",
                flexWrap: "wrap",
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setVisibleCount(6);
                  }}
                  style={{
                    padding: "0.45rem 1.1rem",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    border: activeCategory === cat ? "1px solid var(--accent-orange)" : "1px solid #cbd5e1",
                    background: activeCategory === cat ? "rgba(230, 81, 0, 0.08)" : "#ffffff",
                    color: activeCategory === cat ? "var(--accent-orange)" : "#475569",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Article Section with Reduced Vertical Spacing */}
        {activeCategory === "All" && searchQuery === "" && featuredArticle && (
          <section style={{ padding: "2.5rem 0 1.5rem 0" }}>
            <div className="container" style={{ maxWidth: "1240px" }}>
              <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "var(--accent-orange)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <Sparkles size={14} />
                <span>FEATURED INSIGHT</span>
              </div>

              <div
                className="glass-card featured-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.1fr 1fr",
                  gap: "2rem",
                  overflow: "hidden",
                  background: "#ffffff",
                  border: "1px solid var(--border-orange)",
                  borderRadius: "var(--radius-lg)",
                  boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
                }}
              >
                {/* Image Container */}
                <div
                  style={{
                    position: "relative",
                    minHeight: "340px",
                    width: "100%",
                  }}
                >
                  <Image
                    src={featuredArticle.heroImage}
                    alt={featuredArticle.title}
                    fill
                    style={{ objectFit: "cover" }}
                    priority
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "1.2rem",
                      left: "1.2rem",
                      background: "var(--accent-orange)",
                      color: "#ffffff",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      padding: "0.3rem 0.8rem",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    {featuredArticle.category}
                  </div>
                </div>

                {/* Body Content */}
                <div style={{ padding: "2rem 2rem 2rem 0", display: "flex", flexDirection: "column", justifyContent: "center" }} className="featured-body">
                  <div style={{ fontSize: "0.85rem", color: "#64748b", fontWeight: 600, marginBottom: "0.6rem" }}>
                    {featuredArticle.author} • {featuredArticle.date} • {featuredArticle.readTime}
                  </div>

                  <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem", lineHeight: 1.25 }}>
                    {featuredArticle.title}
                  </h2>

                  <p style={{ fontSize: "1rem", color: "#475569", lineHeight: 1.6, marginBottom: "1.8rem" }}>
                    {featuredArticle.summary}
                  </p>

                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="btn-primary"
                    style={{ width: "fit-content", padding: "0.75rem 1.6rem" }}
                  >
                    <span>Read Article</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Latest Articles Grid with Tight Spacing */}
        <section style={{ padding: "2rem 0" }}>
          <div className="container" style={{ maxWidth: "1240px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.8rem" }}>
              <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0f172a" }}>
                {activeCategory === "All" ? "Latest Articles" : `${activeCategory} Articles`}
              </h2>
              <span style={{ fontSize: "0.9rem", color: "#64748b", fontWeight: 600 }}>
                Showing {visibleArticles.length} of {filteredArticles.length} articles
              </span>
            </div>

            {visibleArticles.length > 0 ? (
              <div className="grid-3">
                {visibleArticles.map((article: BlogItem) => (
                  <div
                    key={article.slug}
                    className="glass-card"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      overflow: "hidden",
                      background: "#ffffff",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
                    }}
                  >
                    <div>
                      {/* Thumbnail */}
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "190px",
                          overflow: "hidden",
                          borderBottom: "1px solid #e2e8f0",
                        }}
                      >
                        <Image
                          src={article.heroImage}
                          alt={article.title}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            top: "0.8rem",
                            left: "0.8rem",
                            background: "#ffffff",
                            border: "1px solid var(--border-orange)",
                            padding: "0.25rem 0.7rem",
                            borderRadius: "var(--radius-full)",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            color: "var(--accent-orange)",
                          }}
                        >
                          {article.category}
                        </div>
                      </div>

                      {/* Card Content Body */}
                      <div style={{ padding: "1.6rem" }}>
                        <div style={{ fontSize: "0.8rem", color: "#64748b", fontWeight: 600, marginBottom: "0.5rem" }}>
                          {article.author} • {article.date} • {article.readTime}
                        </div>

                        <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.7rem", lineHeight: 1.3 }}>
                          {article.title}
                        </h3>

                        <p style={{ fontSize: "0.9rem", color: "#475569", lineHeight: 1.6, marginBottom: "1.2rem" }}>
                          {article.summary}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer Read More */}
                    <div
                      style={{
                        padding: "1rem 1.6rem",
                        borderTop: "1px solid #e2e8f0",
                        background: "#f8fafc",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Link
                        href={`/blog/${article.slug}`}
                        style={{
                          color: "var(--accent-orange)",
                          fontWeight: 700,
                          fontSize: "0.88rem",
                          textDecoration: "none",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
                        }}
                      >
                        <span>Read Article</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "3rem 0", background: "#f8fafc", borderRadius: "var(--radius-md)" }}>
                <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.5rem" }}>
                  No articles found matching &quot;{searchQuery}&quot;
                </h3>
                <p style={{ color: "#64748b" }}>Try searching with a different keyword or select another category.</p>
              </div>
            )}

            {/* Load More Button */}
            {visibleCount < filteredArticles.length && (
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="btn-secondary"
                  style={{ padding: "0.8rem 2rem", fontSize: "0.95rem" }}
                >
                  <span>Load More Articles</span>
                  <ChevronDown size={16} />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Subscription Box */}
        <section style={{ padding: "3rem 0 1rem 0" }}>
          <div className="container" style={{ maxWidth: "1000px" }}>
            <div
              style={{
                background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                borderRadius: "var(--radius-lg)",
                padding: "3rem 2.5rem",
                color: "#ffffff",
                textAlign: "center",
                boxShadow: "0 15px 40px rgba(15, 23, 42, 0.12)",
              }}
            >
              {!newsletterSubmitted ? (
                <form onSubmit={handleNewsletterSubmit} style={{ maxWidth: "650px", margin: "0 auto" }}>
                  <span className="badge-subtle" style={{ background: "rgba(230, 81, 0, 0.2)", border: "1px solid var(--border-orange-bright)", color: "var(--accent-orange-bright)", marginBottom: "1rem" }}>
                    <Mail size={14} />
                    <span>Stay Ahead of the Curve</span>
                  </span>

                  <h3 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.8rem", color: "#ffffff" }}>
                    Subscribe to GravexyaCore Insights
                  </h3>

                  <p style={{ color: "#94a3b8", fontSize: "1.05rem", lineHeight: 1.6, marginBottom: "1.8rem" }}>
                    Join 4,500+ technology leaders receiving practical guides on AI, web development, ERP platforms, and software architecture.
                  </p>

                  <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap", justifyContent: "center" }}>
                    <input
                      type="email"
                      required
                      placeholder="Enter your work email address..."
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      style={{
                        flex: 1,
                        minWidth: "260px",
                        padding: "0.85rem 1.2rem",
                        borderRadius: "var(--radius-sm)",
                        background: "#ffffff",
                        border: "none",
                        color: "#0f172a",
                        outline: "none",
                        fontSize: "0.95rem",
                      }}
                    />
                    <button type="submit" className="btn-primary" style={{ padding: "0.85rem 1.8rem", fontSize: "0.95rem" }}>
                      <span>Subscribe Now</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <Check size={36} style={{ color: "var(--accent-orange-bright)", margin: "0 auto 1rem auto" }} />
                  <h3 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.5rem" }}>
                    You&apos;re Subscribed!
                  </h3>
                  <p style={{ color: "#94a3b8", fontSize: "1rem" }}>
                    Thank you for joining. We will deliver high-value technical guides straight to your inbox.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />

      <style jsx>{`
        @media (max-width: 860px) {
          :global(.featured-grid) {
            grid-template-columns: 1fr !important;
          }
          :global(.featured-body) {
            padding: 1.8rem !important;
          }
        }
      `}</style>
    </div>
  );
}
