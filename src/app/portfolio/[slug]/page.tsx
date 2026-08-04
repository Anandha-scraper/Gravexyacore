"use client";

import React, { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { projectsData } from "@/data/projectsData";

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const project = projectsData.find((p) => p.slug === slug);

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  if (!project) {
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
              <Link href="/portfolio" style={{ color: "inherit", textDecoration: "none" }}>Portfolio</Link>
              <span style={{ margin: "0 0.5rem" }}>/</span>
              <span style={{ color: "var(--accent-orange)", fontWeight: 700 }}>{project.client}</span>
            </nav>

            <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
              <span>CASE STUDY — {project.client.toUpperCase()}</span>
            </span>

            <h1 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1.2rem", lineHeight: 1.15 }}>
              {project.title}
            </h1>

            <p style={{ fontSize: "1.15rem", color: "#475569", lineHeight: 1.6, marginBottom: "2rem" }}>
              {project.summary}
            </p>

            {/* Impact Metric Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="grid-3">
              {project.impactMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "#ffffff",
                    border: "1px solid var(--border-orange)",
                    borderRadius: "var(--radius-md)",
                    padding: "1.2rem",
                    textAlign: "center",
                    boxShadow: "0 4px 14px rgba(0,0,0,0.03)",
                  }}
                >
                  <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--accent-orange)", marginBottom: "0.2rem" }}>
                    {metric.value}
                  </div>
                  <div style={{ fontSize: "0.82rem", color: "#64748b", fontWeight: 600 }}>
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Study Content */}
        <section style={{ padding: "4rem 0" }}>
          <div className="container" style={{ maxWidth: "900px" }}>
            
            {/* Primary Screenshot Banner */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "420px",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                marginBottom: "3.5rem",
                border: "1px solid var(--border-orange)",
                boxShadow: "0 15px 35px rgba(15, 23, 42, 0.08)",
              }}
            >
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                style={{ objectFit: "cover", objectPosition: "top" }}
                priority
              />
            </div>

            {/* Challenge & Solution */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", marginBottom: "3.5rem" }}>
              <div
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "var(--radius-md)",
                  padding: "2.2rem",
                }}
              >
                <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem" }}>
                  The Client Challenge
                </h2>
                <p style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.75 }}>
                  {project.challenge}
                </p>
              </div>

              <div
                style={{
                  background: "rgba(230, 81, 0, 0.04)",
                  border: "1px solid var(--border-orange)",
                  borderRadius: "var(--radius-md)",
                  padding: "2.2rem",
                }}
              >
                <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem" }}>
                  GravexyaCore Technical Solution
                </h2>
                <p style={{ color: "#334155", fontSize: "1.05rem", lineHeight: 1.75 }}>
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Deliverables */}
            <div style={{ marginBottom: "3.5rem" }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "1.2rem" }}>
                Key Technical Deliverables
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {project.keyDeliverables.map((deliv, idx) => (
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

            {/* Tech Stack */}
            <div style={{ marginBottom: "4rem" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
                Technology Stack Used
              </h3>
              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                {project.techStack.map((tech, idx) => (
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

            {/* Bottom Call to Action */}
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
                Want Similar Impact Results for Your Business?
              </h3>
              <p style={{ color: "#94a3b8", fontSize: "1rem", marginBottom: "2rem" }}>
                Talk to our lead technical architects to calculate your project proposal and timeline.
              </p>
              <button onClick={() => setIsQuoteModalOpen(true)} className="btn-primary" style={{ padding: "0.9rem 2.2rem", fontSize: "1rem" }}>
                Calculate Project Proposal →
              </button>
            </div>

          </div>
        </section>
      </main>

      <Footer onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </div>
  );
}
