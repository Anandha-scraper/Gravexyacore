"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send, Check, Zap, Sparkles, Loader2 } from "lucide-react";
import { useQuoteModal } from "@/context/QuoteModalContext";

export default function ContactPageClient() {
  const { openQuoteModal } = useQuoteModal();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const formData = new FormData(e.currentTarget);
      formData.append("access_key", "81b667ba-30ea-44e5-a43c-ce4fd5103904");
      formData.append("subject", "New Contact Inquiry - GravexyaCore Website");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setErrorMessage("Network error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff" }}>
      <Header />

      <main style={{ flex: 1, paddingBottom: "4rem" }}>
        <section
          style={{
            padding: "4rem 0 2.5rem 0",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            textAlign: "center",
          }}
        >
          <div className="container" style={{ maxWidth: "800px" }}>
            <span className="badge-subtle" style={{ marginBottom: "0.8rem" }}>
              <Sparkles size={14} />
              <span>Let&apos;s Build Together</span>
            </span>
            <h1 style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
              Contact <span style={{ color: "var(--accent-orange)" }}>GravexyaCore</span> Engineers
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6 }}>
              Have a project inquiry, software architectural challenge, or AI implementation idea? Connect with our senior engineering team.
            </p>
          </div>
        </section>

        <section style={{ padding: "4rem 0" }}>
          <div className="container" style={{ maxWidth: "1100px" }}>
            <div className="grid-2" style={{ gap: "3.5rem" }}>
              {/* Left Column: Direct Contact Details & Info */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0f172a", marginBottom: "1.2rem" }}>
                    Get in Touch with Our Solutions Team
                  </h2>
                  <p style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "2.5rem" }}>
                    Whether you are an enterprise seeking full digital modernization or a startup needing rapid Next.js & AI development, we respond within 4 business hours.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "3rem" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2rem" }}>
                      <div style={{ background: "rgba(230, 81, 0, 0.08)", padding: "0.8rem", borderRadius: "var(--radius-sm)", color: "var(--accent-orange)" }}>
                        <Mail size={22} />
                      </div>
                      <div>
                        <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#64748b" }}>DIRECT EMAIL</div>
                        <a href="mailto:contact@gravexyacore.com" style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0f172a", textDecoration: "none" }}>
                          contact@gravexyacore.com
                        </a>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2rem" }}>
                      <div style={{ background: "rgba(230, 81, 0, 0.08)", padding: "0.8rem", borderRadius: "var(--radius-sm)", color: "var(--accent-orange)" }}>
                        <Phone size={22} />
                      </div>
                      <div>
                        <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#64748b" }}>PHONE & WHATSAPP</div>
                        <a href="tel:+919876543210" style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0f172a", textDecoration: "none" }}>
                          +91 98765 43210
                        </a>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2rem" }}>
                      <div style={{ background: "rgba(230, 81, 0, 0.08)", padding: "0.8rem", borderRadius: "var(--radius-sm)", color: "var(--accent-orange)" }}>
                        <MapPin size={22} />
                      </div>
                      <div>
                        <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#64748b" }}>HEADQUARTERS</div>
                        <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "#0f172a" }}>
                          Coimbatore & Chennai, Tamil Nadu, India
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Instant Quote Box Banner */}
                <div
                  style={{
                    background: "rgba(230, 81, 0, 0.06)",
                    border: "1px solid var(--border-orange)",
                    borderRadius: "var(--radius-md)",
                    padding: "1.8rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "var(--accent-orange)", fontWeight: 800, fontSize: "0.95rem", marginBottom: "0.5rem" }}>
                    <Zap size={18} />
                    <span>NEED AN INSTANT PROPOSAL ESTIMATE?</span>
                  </div>
                  <p style={{ fontSize: "0.92rem", color: "#475569", lineHeight: 1.5, marginBottom: "1rem" }}>
                    Use our interactive Lead Calculator to select your required features and calculate estimated cost breakdown.
                  </p>
                  <button onClick={() => openQuoteModal()} className="btn-primary" style={{ width: "100%", padding: "0.7rem", fontSize: "0.9rem" }}>
                    Launch Quote Calculator →
                  </button>
                </div>
              </div>

              {/* Right Column: Web3Forms Contact Form */}
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "var(--radius-md)",
                  padding: "2.5rem",
                  boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
                }}
              >
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "1.5rem" }}>
                  Send an Inquiry
                </h3>

                {submitted ? (
                  <div style={{ background: "rgba(230, 81, 0, 0.08)", border: "1px solid var(--border-orange)", padding: "2rem", borderRadius: "var(--radius-md)", textAlign: "center" }}>
                    <Check size={40} style={{ color: "var(--accent-orange)", margin: "0 auto 1rem auto" }} />
                    <h4 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.5rem" }}>
                      Message Received!
                    </h4>
                    <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.6 }}>
                      Thank you for contacting GravexyaCore. One of our lead solutions architects will review your requirements and reply within 4 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#334155", marginBottom: "0.4rem" }}>
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Doe"
                        style={{
                          width: "100%",
                          padding: "0.75rem 1rem",
                          borderRadius: "var(--radius-sm)",
                          border: "1px solid #cbd5e1",
                          outline: "none",
                          fontSize: "0.95rem",
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#334155", marginBottom: "0.4rem" }}>
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="john@company.com"
                        style={{
                          width: "100%",
                          padding: "0.75rem 1rem",
                          borderRadius: "var(--radius-sm)",
                          border: "1px solid #cbd5e1",
                          outline: "none",
                          fontSize: "0.95rem",
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#334155", marginBottom: "0.4rem" }}>
                        Phone / Mobile Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 98765 43210"
                        style={{
                          width: "100%",
                          padding: "0.75rem 1rem",
                          borderRadius: "var(--radius-sm)",
                          border: "1px solid #cbd5e1",
                          outline: "none",
                          fontSize: "0.95rem",
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#334155", marginBottom: "0.4rem" }}>
                        Primary Service Needed
                      </label>
                      <select
                        name="service"
                        style={{
                          width: "100%",
                          padding: "0.75rem 1rem",
                          borderRadius: "var(--radius-sm)",
                          border: "1px solid #cbd5e1",
                          outline: "none",
                          fontSize: "0.95rem",
                          background: "#ffffff",
                        }}
                      >
                        <option value="Custom Web Application Development">Custom Web Application Development</option>
                        <option value="AI Agent & Machine Learning Solutions">AI Agent & Machine Learning Solutions</option>
                        <option value="Mobile App Engineering">Mobile App Engineering</option>
                        <option value="Enterprise ERP Systems">Enterprise ERP Systems</option>
                        <option value="Cloud Infrastructure & DevOps">Cloud Infrastructure & DevOps</option>
                        <option value="Technical Discovery & UI/UX">Technical Discovery & UI/UX</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, color: "#334155", marginBottom: "0.4rem" }}>
                        Project Details & Requirements *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Tell us about your project goals, scope, and timeline..."
                        style={{
                          width: "100%",
                          padding: "0.75rem 1rem",
                          borderRadius: "var(--radius-sm)",
                          border: "1px solid #cbd5e1",
                          outline: "none",
                          fontSize: "0.95rem",
                        }}
                      />
                    </div>

                    {errorMessage && (
                      <div style={{ color: "#dc2626", fontSize: "0.88rem", fontWeight: 600 }}>
                        {errorMessage}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary"
                      style={{ padding: "0.85rem", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Project Inquiry</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
