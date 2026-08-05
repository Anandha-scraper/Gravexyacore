"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Service {
  id: string;
  category: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  features: string[];
  techStack: string[];
}

import { useQuoteModal } from "@/context/QuoteModalContext";

interface ServicesGridProps {
  onSelectServiceForQuote?: (serviceTitle: string) => void;
}

export default function ServicesGrid({ onSelectServiceForQuote }: ServicesGridProps) {
  const { openQuoteModal } = useQuoteModal();
  const handleSelectService = onSelectServiceForQuote || openQuoteModal;
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeServiceModal, setActiveServiceModal] = useState<Service | null>(null);

  const services: Service[] = [
    {
      id: "web-dev",
      category: "dev",
      title: "Custom Web Application Development",
      shortDesc: "Scalable, secure, and lightning-fast web solutions built with Next.js, React, and modern microservices.",
      fullDesc: "We build custom web applications designed to support complex business workflows, scale effortlessly under high traffic, and deliver exceptional user experiences. From enterprise SaaS platforms to customer portals, our web solutions are engineered for long-term business impact.",
      image: "/service-1.png",
      features: [
        "Server-Side Rendering (SSR) & Static Generation",
        "Microservices & Serverless API Architecture",
        "High-Security Authentication & RBAC",
        "Sub-second Load Times & Core Web Vitals Optimization"
      ],
      techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Vanilla CSS"]
    },
    {
      id: "mobile-dev",
      category: "dev",
      title: "Mobile Application Engineering",
      shortDesc: "Cross-platform iOS and Android apps with intuitive UI, offline capabilities, and instant API sync.",
      fullDesc: "Elevate your brand presence across mobile app stores with our mobile app development services. We build performant React Native and native applications featuring smooth animations, offline-first data synchronization, and push notification engines.",
      image: "/service-2.png",
      features: [
        "Single Codebase Cross-Platform Deployment",
        "Native Device Feature Integration (Biometrics, Camera, GPS)",
        "Offline Storage & Real-Time Syncing",
        "Automated App Store CI/CD Pipelines"
      ],
      techStack: ["React Native", "Swift", "Kotlin", "Firebase", "GraphQL"]
    },
    {
      id: "ai-ml",
      category: "ai",
      title: "AI Agent & Machine Learning Development",
      shortDesc: "Autonomous AI agents, predictive analytics models, and custom LLM integrations for intelligent workflows.",
      fullDesc: "Empower your business with cutting-edge AI automation. We design custom AI agents capable of understanding context, automating complex customer interactions, processing un-structured data, and providing predictive intelligence.",
      image: "/service-3.png",
      features: [
        "Custom LLM Fine-Tuning & RAG Architecture",
        "Predictive Business Analytics & Data Pipeline",
        "Autonomous Conversational AI Agents",
        "Document Parsing & Computer Vision Engines"
      ],
      techStack: ["Python", "PyTorch", "OpenAI APIs", "LangChain", "Pinecone", "TensorFlow"]
    },
    {
      id: "cloud-devops",
      category: "cloud",
      title: "Cloud Infrastructure & DevOps",
      shortDesc: "Zero-downtime cloud deployments, automated CI/CD pipelines, and enterprise security monitoring.",
      fullDesc: "Ensure maximum uptime and fault-tolerant infrastructure with our cloud engineering services. We manage AWS, GCP, and Azure environments, setup automated deployments, and protect your data with strict cybersecurity protocols.",
      image: "/service-4.png",
      features: [
        "Automated Docker & Kubernetes Orchestration",
        "Infrastructure as Code (Terraform / CloudFormation)",
        "24/7 Server Health & Performance Monitoring",
        "Disaster Recovery & Automated Database Backups"
      ],
      techStack: ["AWS", "Google Cloud", "Docker", "Kubernetes", "GitHub Actions", "Nginx"]
    },
    {
      id: "discovery",
      category: "strategy",
      title: "Technical Discovery & Solution Architecture",
      shortDesc: "De-risk your investments with in-depth technical scoping, architecture blueprints, and MVP planning.",
      fullDesc: "Before writing code, our lead architects work with your leadership team to define requirements, map database schemas, evaluate technical trade-offs, and construct an actionable development roadmap.",
      image: "/service-1.png",
      features: [
        "Requirement Engineering & Scope Definition",
        "System Architecture & Database Schema Blueprint",
        "Tech Stack & Framework Trade-off Matrix",
        "Milestone Timeline & Cost Estimation"
      ],
      techStack: ["Figma", "Mermaid.js", "Postman", "Swagger", "Jira"]
    },
    {
      id: "ui-ux",
      category: "strategy",
      title: "UI/UX Product Design & Prototyping",
      shortDesc: "Data-driven UI/UX design that captures user attention, elevates brand perception, and boosts conversion.",
      fullDesc: "Our designers combine user behavior insights with modern aesthetics, smooth micro-interactions, and clear visual hierarchies to craft products that users love.",
      image: "/service-2.png",
      features: [
        "User Journey Mapping & Persona Research",
        "Interactive Clickable Prototypes",
        "Design System & Component Library",
        "Accessibility (WCAG 2.1) Compliance"
      ],
      techStack: ["Figma", "Adobe CC", "Framer", "Lottie"]
    },
  ];

  const filteredServices = activeCategory === "all"
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" style={{ padding: "6rem 0", background: "#ffffff" }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 3.5rem auto" }}>
          <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
            <span>Comprehensive Engineering Capabilities</span>
          </span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 800, color: "#0f172a" }}>
            End-to-End <span style={{ color: "var(--accent-orange)" }}>Software Services</span> for Growing Businesses
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", marginTop: "1rem" }}>
            From high-conversion web platforms to autonomous AI agents, we deliver tailored end-to-end technology solutions.
          </p>
        </div>

        {/* Category Filters */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.75rem",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          {[
            { id: "all", label: "All Services" },
            { id: "dev", label: "Web & Mobile Engineering" },
            { id: "ai", label: "AI & Machine Learning" },
            { id: "cloud", label: "Cloud & DevOps" },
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
                background: activeCategory === cat.id ? "rgba(230, 81, 0, 0.1)" : "#ffffff",
                color: activeCategory === cat.id ? "var(--accent-orange)" : "#475569",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid-3">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="glass-card"
              style={{
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
              }}
            >
              <div>
                {/* Service Image Banner */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "160px",
                    borderRadius: "var(--radius-sm)",
                    overflow: "hidden",
                    marginBottom: "1.5rem",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(15, 23, 42, 0.4), transparent)",
                    }}
                  />
                </div>

                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: "0.8rem",
                    lineHeight: 1.3,
                  }}
                >
                  {service.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                    marginBottom: "1.5rem",
                  }}
                >
                  {service.shortDesc}
                </p>

                {/* Feature Tags */}
                <ul
                  style={{
                    listStyle: "none",
                    marginBottom: "1.8rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.85rem",
                        color: "#334155",
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Action Buttons */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.8rem",
                  borderTop: "1px solid #e2e8f0",
                  paddingTop: "1.2rem",
                }}
              >
                <button
                  onClick={() => setActiveServiceModal(service)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--accent-orange)",
                    fontWeight: 700,
                    fontSize: "0.88rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  <span>Read Details</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>

                <button
                  onClick={() => handleSelectService(service.title)}
                  className="btn-primary"
                  style={{
                    padding: "0.45rem 0.9rem",
                    fontSize: "0.82rem",
                  }}
                >
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeServiceModal && (
        <div className="modal-backdrop" onClick={() => setActiveServiceModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setActiveServiceModal(null)}
              style={{
                position: "absolute",
                top: "1.2rem",
                right: "1.2rem",
                background: "#f1f5f9",
                border: "none",
                color: "#0f172a",
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
              }}
            >
              ✕
            </button>

            <span className="badge-subtle" style={{ marginBottom: "0.8rem" }}>
              <span>Service Specification</span>
            </span>

            <h3 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
              {activeServiceModal.title}
            </h3>

            <p style={{ color: "var(--text-muted)", fontSize: "0.98rem", lineHeight: 1.6, marginBottom: "1.8rem" }}>
              {activeServiceModal.fullDesc}
            </p>

            <h4 style={{ fontSize: "1rem", color: "#0f172a", fontWeight: 700, marginBottom: "0.8rem" }}>
              Key Deliverables & Capabilities:
            </h4>
            <ul style={{ listStyle: "none", marginBottom: "1.8rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {activeServiceModal.features.map((f, idx) => (
                <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.9rem", color: "#334155" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-orange)" }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <h4 style={{ fontSize: "1rem", color: "#0f172a", fontWeight: 700, marginBottom: "0.8rem" }}>
              Core Technology Stack:
            </h4>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              {activeServiceModal.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: "0.3rem 0.8rem",
                    borderRadius: "var(--radius-sm)",
                    background: "rgba(230, 81, 0, 0.08)",
                    border: "1px solid var(--border-orange)",
                    color: "var(--accent-orange)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                onClick={() => {
                  const title = activeServiceModal.title;
                  setActiveServiceModal(null);
                  handleSelectService(title);
                }}
                className="btn-primary"
                style={{ width: "100%" }}
              >
                Request Consultation for {activeServiceModal.title}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
