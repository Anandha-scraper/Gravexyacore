"use client";

import React, { useState } from "react";

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 1,
      number: "01",
      phase: "STRATEGY & SCOPE",
      title: "Requirement Discussion & Architecture Scoping",
      desc: "We analyze your business objectives, target audience, technical risks, and define a transparent scope of work before writing any code.",
      deliverables: ["Scope Definition Document", "Architecture Blueprint", "Tech Stack & Cost Estimate"],
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
    {
      id: 2,
      number: "02",
      phase: "PLANNING & UI/UX",
      title: "Sprint Planning & High-Fidelity Design",
      desc: "Our architects map database schemas and API endpoints while our designers craft responsive wireframes and interactive prototypes.",
      deliverables: ["Clickable Interactive Prototype", "Sprint Schedule", "Database Schema Layout"],
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      ),
    },
    {
      id: 3,
      number: "03",
      phase: "AGILE DEVELOPMENT",
      title: "Clean Modular Software Engineering",
      desc: "Our senior developers write clean, maintainable code in short bi-weekly sprints with continuous integration and milestone approvals.",
      deliverables: ["Production-Ready Builds", "Git Version Control Access", "API Documentation"],
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="10" y1="20" x2="14" y2="4" />
        </svg>
      ),
    },
    {
      id: 4,
      number: "04",
      phase: "QUALITY ASSURANCE",
      title: "Rigorous QA & Security Compliance Audits",
      desc: "We execute automated test suites, manual edge-case testing, cross-browser layout audits, and penetration testing to guarantee sub-second loads.",
      deliverables: ["QA Audit Report", "Security Compliance Certificate", "Core Web Vitals Pass"],
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      ),
    },
    {
      id: 5,
      number: "05",
      phase: "PRODUCTION LAUNCH",
      title: "Zero-Downtime Deployment & Pulse Check",
      desc: "We deploy your application to high-availability cloud servers, configure SSL/CDN, and provide ongoing maintenance and pulse checks.",
      deliverables: ["Live Production Server", "Domain & SSL Setup", "24/7 Monitoring & Backups"],
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71 1.26-1.5 1.5-2.5L4.5 16.5z" />
          <path d="M15 9l-3 3" />
          <path d="M9 15l3-3" />
          <path d="M14 4l-4 4" />
          <path d="M20 10l-4 4" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      ),
    },
  ];

  const currentStep = steps.find((s) => s.id === activeStep) || steps[0];

  return (
    <section
      id="process"
      style={{
        padding: "6rem 0",
        background: "#f8fafc",
        borderTop: "1px solid #e2e8f0",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 4rem auto" }}>
          <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
            <span>Transparent Delivery Methodology</span>
          </span>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 800, color: "#0f172a" }}>
            Our Proven 5-Step <span style={{ color: "var(--accent-orange)" }}>Execution Roadmap</span>
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", marginTop: "1rem" }}>
            We minimize your friction and risk with a structured, transparent agile process that delivers measurable results.
          </p>
        </div>

        {/* Timeline Step Navigation Buttons */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "1rem",
            marginBottom: "3rem",
          }}
          className="timeline-nav-grid"
        >
          {steps.map((step) => (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              style={{
                padding: "1.2rem 1rem",
                borderRadius: "var(--radius-md)",
                background: activeStep === step.id ? "rgba(230, 81, 0, 0.08)" : "#ffffff",
                border: activeStep === step.id ? "1px solid var(--border-orange-bright)" : "1px solid #cbd5e1",
                textAlign: "left",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                transition: "all 0.3s ease",
              }}
            >
              <div
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 800,
                  color: activeStep === step.id ? "var(--accent-orange)" : "#64748b",
                  marginBottom: "0.4rem",
                }}
              >
                STEP {step.number}
              </div>
              <div
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: activeStep === step.id ? "#0f172a" : "#475569",
                }}
              >
                {step.phase}
              </div>
            </button>
          ))}
        </div>

        {/* Step Detail Active Card */}
        <div
          className="glass-card"
          style={{
            padding: "3rem",
            background: "#ffffff",
            border: "1px solid var(--border-orange)",
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.06)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: "3rem",
              alignItems: "center",
            }}
            className="step-detail-grid"
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1.2rem",
                }}
              >
                {/* Styled Vector Icon Container */}
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(230, 81, 0, 0.08)",
                    border: "1px solid var(--border-orange)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 12px rgba(230, 81, 0, 0.1)",
                    flexShrink: 0,
                  }}
                >
                  {currentStep.icon}
                </div>

                <span
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 800,
                    color: "var(--accent-orange)",
                    letterSpacing: "0.08em",
                  }}
                >
                  PHASE {currentStep.number} — {currentStep.phase}
                </span>
              </div>

              <h3
                style={{
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "#0f172a",
                  marginBottom: "1.2rem",
                  lineHeight: 1.25,
                }}
              >
                {currentStep.title}
              </h3>

              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.65,
                  marginBottom: "1.8rem",
                }}
              >
                {currentStep.desc}
              </p>
            </div>

            {/* Deliverables Column */}
            <div
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "var(--radius-md)",
                padding: "2rem",
              }}
            >
              <h4
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: "#0f172a",
                  marginBottom: "1.2rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span style={{ color: "var(--accent-orange)" }}>✓</span>
                Key Tangible Deliverables
              </h4>

              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.9rem",
                }}
              >
                {currentStep.deliverables.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      fontSize: "0.95rem",
                      color: "#334155",
                      background: "#ffffff",
                      padding: "0.6rem 1rem",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid #cbd5e1",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "var(--accent-orange)",
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          :global(.timeline-nav-grid) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          :global(.step-detail-grid) {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
