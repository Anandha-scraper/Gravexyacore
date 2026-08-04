"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { servicesData } from "@/data/servicesData";

export default function ServicesPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const handleOpenQuote = (title?: string) => {
    if (title) setSelectedService(title);
    setIsQuoteModalOpen(true);
  };

  const filteredServices = activeCategory === "all"
    ? servicesData
    : servicesData.filter((s) => s.category === activeCategory);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff" }}>
      <Header onOpenQuoteModal={() => handleOpenQuote()} />

      <main style={{ flex: 1, paddingBottom: "5rem" }}>
        {/* Header Hero */}
        <section
          style={{
            padding: "5rem 0 3.5rem 0",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            textAlign: "center",
          }}
        >
          <div className="container" style={{ maxWidth: "800px" }}>
            <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
              <span>Enterprise Software Capabilities</span>
            </span>
            <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
              Our Full Suite of <span style={{ color: "var(--accent-orange)" }}>Engineering Services</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6 }}>
              From high-performance Next.js web applications to autonomous AI agents and enterprise ERP platforms, we deliver tailored software solution architectures designed for rapid growth.
            </p>
          </div>
        </section>

        <section style={{ padding: "4rem 0" }}>
          <div className="container">
            {/* Category Filter Chips */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.75rem",
                flexWrap: "wrap",
                marginBottom: "3.5rem",
              }}
            >
              {[
                { id: "all", label: "All Services" },
                { id: "dev", label: "Web & Mobile" },
                { id: "ai", label: "AI & Automation" },
                { id: "cloud", label: "Cloud & Security" },
                { id: "enterprise", label: "ERP Systems" },
                { id: "strategy", label: "Discovery & UI/UX" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: "0.6rem 1.4rem",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    border: activeCategory === cat.id ? "1px solid var(--accent-orange)" : "1px solid #cbd5e1",
                    background: activeCategory === cat.id ? "rgba(230, 81, 0, 0.08)" : "#ffffff",
                    color: activeCategory === cat.id ? "var(--accent-orange)" : "#475569",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Service Cards Grid */}
            <div className="grid-3">
              {filteredServices.map((service) => (
                <div
                  key={service.slug}
                  className="glass-card"
                  style={{
                    padding: "2rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <div>
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "170px",
                        borderRadius: "var(--radius-sm)",
                        overflow: "hidden",
                        marginBottom: "1.5rem",
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Image
                        src={service.heroImage}
                        alt={service.title}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>

                    <h2 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem", lineHeight: 1.25 }}>
                      {service.title}
                    </h2>

                    <p style={{ fontSize: "0.92rem", color: "#475569", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                      {service.shortDesc}
                    </p>

                    <ul style={{ listStyle: "none", marginBottom: "1.8rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {service.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", color: "#334155" }}>
                          <span style={{ color: "var(--accent-orange)", fontWeight: 800 }}>✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      borderTop: "1px solid #e2e8f0",
                      paddingTop: "1.2rem",
                    }}
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      style={{
                        color: "var(--accent-orange)",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.3rem",
                      }}
                    >
                      <span>Explore Service</span>
                      <span>→</span>
                    </Link>

                    <button
                      onClick={() => handleOpenQuote(service.title)}
                      className="btn-primary"
                      style={{ padding: "0.45rem 0.95rem", fontSize: "0.82rem" }}
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenQuoteModal={() => handleOpenQuote()} />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} initialService={selectedService} />
    </div>
  );
}
