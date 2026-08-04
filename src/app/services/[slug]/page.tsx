"use client";

import React, { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { servicesData } from "@/data/servicesData";

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const service = servicesData.find((s) => s.slug === slug);

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return notFound();
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff" }}>
      <Header onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />

      <main style={{ flex: 1, paddingBottom: "5rem" }}>
        {/* Breadcrumb Header */}
        <section style={{ padding: "4rem 0 3rem 0", background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
          <div className="container" style={{ maxWidth: "900px" }}>
            <nav style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: "1.5rem" }}>
              <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 0.5rem" }}>/</span>
              <Link href="/services" style={{ color: "inherit", textDecoration: "none" }}>Services</Link>
              <span style={{ margin: "0 0.5rem" }}>/</span>
              <span style={{ color: "var(--accent-orange)", fontWeight: 700 }}>{service.title}</span>
            </nav>

            <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
              <span>{service.category.toUpperCase()} SPECIFICATION</span>
            </span>

            <h1 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1.2rem", lineHeight: 1.15 }}>
              {service.title}
            </h1>

            <p style={{ fontSize: "1.15rem", color: "#475569", lineHeight: 1.6, marginBottom: "2rem" }}>
              {service.subtitle}
            </p>

            <button onClick={() => setIsQuoteModalOpen(true)} className="btn-primary" style={{ padding: "0.85rem 1.8rem" }}>
              Request Proposal for {service.title} →
            </button>
          </div>
        </section>

        {/* Hero Image & Overview */}
        <section style={{ padding: "4rem 0" }}>
          <div className="container" style={{ maxWidth: "900px" }}>
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "360px",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                marginBottom: "3rem",
                border: "1px solid var(--border-orange)",
                boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
              }}
            >
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                style={{ objectFit: "cover" }}
                priority
              />
            </div>

            <div style={{ fontSize: "1.05rem", color: "#334155", lineHeight: 1.75, marginBottom: "3rem" }}>
              <p>{service.fullDesc}</p>
            </div>

            {/* Core Features */}
            <div style={{ marginBottom: "3.5rem" }}>
              <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "1.5rem" }}>
                Key Engineering Capabilities
              </h2>
              <div className="grid-2">
                {service.features.map((feat, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "1.2rem",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderRadius: "var(--radius-sm)",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.8rem",
                    }}
                  >
                    <span style={{ color: "var(--accent-orange)", fontWeight: 800, fontSize: "1.1rem" }}>✓</span>
                    <span style={{ fontSize: "0.95rem", color: "#0f172a", fontWeight: 600 }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Details Box */}
            <div
              style={{
                background: "rgba(230, 81, 0, 0.04)",
                border: "1px solid var(--border-orange)",
                borderRadius: "var(--radius-md)",
                padding: "2.5rem",
                marginBottom: "3.5rem",
              }}
            >
              <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem" }}>
                {service.architectureDetails.heading}
              </h3>
              <p style={{ color: "#475569", fontSize: "1rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                {service.architectureDetails.description}
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {service.architectureDetails.points.map((pt, idx) => (
                  <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "#0f172a", fontSize: "0.95rem", fontWeight: 600 }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent-orange)" }} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables Checklist */}
            <div style={{ marginBottom: "3.5rem" }}>
              <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "1.5rem" }}>
                Tangible Deliverables
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {service.deliverables.map((deliv, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "1rem 1.4rem",
                      background: "#ffffff",
                      border: "1px solid #cbd5e1",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "#334155",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.8rem",
                    }}
                  >
                    <span style={{ color: "var(--accent-orange)", fontWeight: 800 }}>✓</span>
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Badges */}
            <div style={{ marginBottom: "3.5rem" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
                Core Frameworks & Tools
              </h3>
              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                {service.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: "0.4rem 1rem",
                      borderRadius: "var(--radius-sm)",
                      background: "#f1f5f9",
                      border: "1px solid #cbd5e1",
                      color: "var(--accent-orange)",
                      fontWeight: 700,
                      fontSize: "0.88rem",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* FAQs Accordion */}
            {service.faqs && service.faqs.length > 0 && (
              <div style={{ marginBottom: "4rem" }}>
                <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "1.5rem" }}>
                  Service FAQs
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {service.faqs.map((faq, idx) => (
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
                        <span style={{ color: "var(--accent-orange)" }}>{openFaq === idx ? "▴" : "▾"}</span>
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

            {/* Bottom CTA Box */}
            <div
              style={{
                background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                borderRadius: "var(--radius-lg)",
                padding: "3rem 2.5rem",
                color: "#ffffff",
                textAlign: "center",
              }}
            >
              <h3 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.8rem" }}>
                Ready to Architect Your {service.title}?
              </h3>
              <p style={{ color: "#94a3b8", fontSize: "1rem", marginBottom: "2rem" }}>
                Talk to our senior solutions architects to get a scope breakdown and instant cost estimation.
              </p>
              <button onClick={() => setIsQuoteModalOpen(true)} className="btn-primary" style={{ padding: "0.9rem 2.2rem", fontSize: "1rem" }}>
                Calculate Project Estimate →
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} initialService={service.title} />
    </div>
  );
}
