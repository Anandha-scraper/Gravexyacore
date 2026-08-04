"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Project {
  id: string;
  client: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  secondaryImage: string;
  metrics: string;
  techStack: string[];
}

export default function PortfolioShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "slf-platform",
      client: "Sri Logeshwari Fabricators",
      title: "Industrial Fabrication E-Platform & Client Portal",
      category: "Web App & Dashboard",
      summary: "Engineered a high-performance web platform and digital catalog with client quote request pipelines, quote estimators, and structural product showcases.",
      image: "/sri_web.png",
      secondaryImage: "/sri_2web.png",
      metrics: "3.2x Lead Conversion Increase | Sub-0.5s Page Loads",
      techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "Vanilla CSS"],
    },
    {
      id: "sathsangama-portal",
      client: "Sathsangama Hindu Cultural Organization",
      title: "Global Cultural Portal & Live Donation System",
      category: "Community Platform & Payments",
      summary: "Built an intuitive, secure cultural organization portal featuring event registrations, online donation integration, and automated member management dashboards.",
      image: "/sath_web.png",
      secondaryImage: "/sath_2web.png",
      metrics: "12,000+ Active Event Registrations | 100% Zero Payment Friction",
      techStack: ["React", "TypeScript", "Node.js", "Razorpay / Stripe", "MongoDB"],
    },
    {
      id: "lasttry-academy",
      client: "Last Try Academy Mentorship",
      title: "EdTech Learning Platform & Mentorship Portal",
      category: "EdTech & Web App",
      summary: "Architected a scalable mentorship booking engine and student portal with interactive video modules, progress tracking, and scheduling integrations.",
      image: "/last_web.png",
      secondaryImage: "/last_logo.png",
      metrics: "4.9/5 Student Rating | 45% Increase in Student Enrolments",
      techStack: ["Next.js", "Express.js", "Redis", "Tailwind/CSS Modules"],
    },
    {
      id: "slf-analytics",
      client: "Sri Logeshwari Fabricators",
      title: "Operations & Order Fulfillment Dashboard",
      category: "Enterprise Dashboard",
      summary: "Real-time fabrication order tracking dashboard allowing managers to monitor project milestones, material costs, and delivery statuses.",
      image: "/slf-dash.png",
      secondaryImage: "/sath-dash.png",
      metrics: "40% Operational Time Saved | Automated PDF Invoicing",
      techStack: ["React", "Chart.js", "Node.js", "REST APIs"],
    },
  ];

  return (
    <section id="portfolio" style={{ padding: "6rem 0", background: "#ffffff" }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 4rem auto" }}>
          <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
            <span>Verified Client Success Stories</span>
          </span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 800, color: "#0f172a" }}>
            Featured <span style={{ color: "var(--accent-orange)" }}>Client Deliverables</span> & Platforms
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", marginTop: "1rem" }}>
            Explore how we transformed ambitious client requirements into high-performing, scalable web platforms and dashboards.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                cursor: "pointer",
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
              }}
              onClick={() => setSelectedProject(project)}
            >
              <div>
                {/* Project Image Box */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "260px",
                    overflow: "hidden",
                    borderBottom: "1px solid #e2e8f0",
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(15, 23, 42, 0.5), transparent 60%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "1rem",
                      left: "1rem",
                      background: "#ffffff",
                      border: "1px solid var(--border-orange)",
                      padding: "0.35rem 0.85rem",
                      borderRadius: "var(--radius-full)",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: "var(--accent-orange)",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    }}
                  >
                    {project.category}
                  </div>
                </div>

                {/* Project Text Body */}
                <div style={{ padding: "2rem" }}>
                  <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#64748b", marginBottom: "0.4rem" }}>
                    CLIENT: {project.client.toUpperCase()}
                  </div>

                  <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem", lineHeight: 1.25 }}>
                    {project.title}
                  </h3>

                  <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                    {project.summary}
                  </p>

                  <div
                    style={{
                      background: "rgba(230, 81, 0, 0.08)",
                      border: "1px dashed var(--border-orange)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.75rem 1rem",
                      marginBottom: "1.5rem",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "var(--accent-orange)",
                    }}
                  >
                    ⚡ Impact Metric: {project.metrics}
                  </div>

                  {/* Tech Badges */}
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          color: "#334155",
                          background: "#f1f5f9",
                          border: "1px solid #cbd5e1",
                          padding: "0.25rem 0.65rem",
                          borderRadius: "var(--radius-sm)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "1rem 2rem",
                  borderTop: "1px solid #e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  color: "var(--accent-orange)",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  background: "#f8fafc",
                }}
              >
                <span>View Full Case Study & Screenshot</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" style={{ maxWidth: "800px" }} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedProject(null)}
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
              <span>{selectedProject.client}</span>
            </span>

            <h3 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
              {selectedProject.title}
            </h3>

            {/* Modal Image Gallery */}
            <div style={{ position: "relative", width: "100%", height: "340px", borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: "1.5rem", border: "1px solid var(--border-orange)" }}>
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                style={{ objectFit: "cover", objectPosition: "top" }}
              />
            </div>

            <p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>
              {selectedProject.summary}
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              {selectedProject.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: "0.35rem 0.85rem",
                    borderRadius: "var(--radius-sm)",
                    background: "rgba(230, 81, 0, 0.08)",
                    border: "1px solid var(--border-orange)",
                    color: "var(--accent-orange)",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              onClick={() => setSelectedProject(null)}
              className="btn-primary"
              style={{ width: "100%" }}
            >
              Close Project View
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
