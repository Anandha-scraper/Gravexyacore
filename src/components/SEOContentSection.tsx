"use client";

import React, { useState } from "react";

export default function SEOContentSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "Why choose Gravexya Core for custom software development in India?",
      answer: "Gravexya Core combines enterprise-grade software architecture with agile development speed. Our team brings deep technical expertise in Next.js, React, Node.js, AI Agent engineering, and cloud security. We deliver zero-downtime platforms with transparent milestone pricing and dedicated project managers.",
    },
    {
      question: "How long does the Technical Discovery Phase take?",
      answer: "Our Technical Discovery Phase typically spans 1 to 2 weeks. During this window, our lead architects work with your stakeholders to define scope, construct system blueprints, design database schemas, and establish an exact timeline and cost estimate.",
    },
    {
      question: "What is an AI Agent and how can it benefit my business?",
      answer: "An AI Agent is an autonomous software system capable of understanding complex user requests, analyzing unstructured data, making decisions based on business logic, and taking action (e.g. updating database records, routing support tickets, generating reports). It reduces manual overhead by up to 70%.",
    },
    {
      question: "Do you provide ongoing cloud support and server maintenance?",
      answer: "Yes. Post-launch, we offer 24/7 Managed Cloud IT support, automated database backup management, security compliance monitoring, and continuous performance optimization to guarantee sub-second page loads.",
    },
    {
      question: "What is the typical cost structure for custom web apps or mobile engineering?",
      answer: "Project pricing depends on system complexity, feature scope, and integrations. Small MVP builds start around ₹1,00,000 ($1,200), while comprehensive enterprise web platforms and multi-role mobile applications range between ₹2,50,000 and ₹15,00,000+. You can calculate an instant project estimate using our interactive Quote Calculator.",
    },
  ];

  return (
    <section
      id="about-seo"
      style={{
        padding: "6rem 0",
        background: "#f8fafc",
        borderTop: "1px solid #e2e8f0",
      }}
    >
      <div className="container">
        
        {/* SEO Keyword Narrative Articles */}
        <div style={{ maxWidth: "900px", margin: "0 auto 5rem auto" }}>
          
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
              <span>Search Engine Authority & Engineering Excellence</span>
            </span>
            <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 800, color: "#0f172a" }}>
              Leading <span style={{ color: "var(--accent-orange)" }}>Software Engineering</span> & Digital Transformation
            </h2>
          </div>

          <div
            className="glass-card"
            style={{
              padding: "2.5rem",
              lineHeight: 1.75,
              fontSize: "1rem",
              color: "var(--text-muted)",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)",
            }}
          >
            <div>
              <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.8rem" }}>
                1. Custom Web & Mobile Application Development
              </h3>
              <p>
                In today&apos;s digital economy, static websites are no longer sufficient. Modern businesses require dynamic, resilient web applications that load in sub-seconds and convert visitors into long-term clients. At <strong>Gravexya Core</strong>, our custom web solutions are built using Next.js 16, React, and Node.js to ensure superior SEO rankings, responsive user interfaces, and impenetrable cybersecurity.
              </p>
            </div>

            <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "1.8rem" }}>
              <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.8rem" }}>
                2. AI Agent Engineering & Autonomous Machine Learning
              </h3>
              <p>
                Artificial Intelligence is transforming how organizations operate. From intelligent customer service agents to predictive machine learning algorithms, Gravexya Core builds tailored AI solutions integrated with LLMs, vector databases (Pinecone), and custom RAG pipelines. We empower enterprises to automate document parsing, customer support workflows, and data-driven decision making.
              </p>
            </div>

            <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "1.8rem" }}>
              <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.8rem" }}>
                3. Enterprise Cloud DevOps & Managed IT Services
              </h3>
              <p>
                A high-performing software system requires robust cloud infrastructure. Our DevOps specialists configure AWS and Google Cloud environments with automated Kubernetes orchestration, Docker containerization, CI/CD pipelines, and continuous vulnerability scans. Whether you need team augmentation or a full managed service provider, Gravexya Core ensures your platform stays online 24/7/365.
              </p>
            </div>
          </div>

        </div>

        {/* FAQs Accordion */}
        <div id="faqs" style={{ maxWidth: "840px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
              <span>Got Questions? We Have Answers</span>
            </span>
            <h2 style={{ fontSize: "2.4rem", fontWeight: 800, color: "#0f172a" }}>
              Frequently Asked <span style={{ color: "var(--accent-orange)" }}>Questions</span>
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: "1.5rem 1.8rem",
                  cursor: "pointer",
                  background: "#ffffff",
                  borderColor: openFaq === idx ? "var(--border-orange-bright)" : "#e2e8f0",
                  boxShadow: openFaq === idx ? "0 8px 24px rgba(230, 81, 0, 0.08)" : "0 2px 8px rgba(0,0,0,0.03)",
                }}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                  }}
                >
                  <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#0f172a" }}>
                    {faq.question}
                  </h4>
                  <span
                    style={{
                      fontSize: "1.4rem",
                      color: "var(--accent-orange)",
                      fontWeight: 800,
                      transition: "transform 0.2s ease",
                      transform: openFaq === idx ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    ▾
                  </span>
                </div>

                {openFaq === idx && (
                  <p
                    style={{
                      marginTop: "1rem",
                      paddingTop: "1rem",
                      borderTop: "1px solid #e2e8f0",
                      color: "var(--text-muted)",
                      fontSize: "0.95rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
