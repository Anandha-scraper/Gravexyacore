"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { Mail, Phone, MapPin, Send, Check, Zap, Sparkles, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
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
      <Header onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />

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
            <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem" }}>
              Contact <span style={{ color: "var(--accent-orange)" }}>GravexyaCore</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6 }}>
              Have a custom software, AI automation, or web application project in mind? Speak directly with our lead solutions architects.
            </p>
          </div>
        </section>

        <section style={{ padding: "3rem 0" }}>
          <div className="container" style={{ maxWidth: "1050px" }}>
            <div className="grid-2">
              {/* Form Side */}
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "var(--radius-md)",
                  padding: "2.5rem",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                }}
              >
                {!submitted ? (
                  <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                    <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.5rem" }}>
                      Send Us a Direct Message
                    </h2>

                    {errorMessage && (
                      <div style={{ color: "#dc2626", background: "#fef2f2", border: "1px solid #fecaca", padding: "0.8rem 1rem", borderRadius: "var(--radius-sm)", fontSize: "0.9rem" }}>
                        {errorMessage}
                      </div>
                    )}

                    <div>
                      <label style={{ fontSize: "0.85rem", color: "#475569", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Rahul Sharma"
                        style={{
                          width: "100%",
                          padding: "0.8rem 1rem",
                          borderRadius: "var(--radius-sm)",
                          background: "#f8fafc",
                          border: "1px solid #cbd5e1",
                          color: "#0f172a",
                          outline: "none",
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: "0.85rem", color: "#475569", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
                        Business Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="rahul@company.com"
                        style={{
                          width: "100%",
                          padding: "0.8rem 1rem",
                          borderRadius: "var(--radius-sm)",
                          background: "#f8fafc",
                          border: "1px solid #cbd5e1",
                          color: "#0f172a",
                          outline: "none",
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: "0.85rem", color: "#475569", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
                        Message / Project Scope *
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell us about your project requirements, goals, or existing codebase..."
                        style={{
                          width: "100%",
                          padding: "0.8rem 1rem",
                          borderRadius: "var(--radius-sm)",
                          background: "#f8fafc",
                          border: "1px solid #cbd5e1",
                          color: "#0f172a",
                          outline: "none",
                          fontFamily: "var(--font-inter)",
                        }}
                      />
                    </div>

                    <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ width: "100%", padding: "0.85rem" }}>
                      {isSubmitting ? (
                        <>
                          <span>Sending...</span>
                          <Loader2 size={16} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div style={{ textAlign: "center", padding: "2rem 0" }}>
                    <Check size={44} style={{ color: "var(--accent-orange)", margin: "0 auto 1rem auto" }} />
                    <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.5rem" }}>
                      Message Sent Successfully!
                    </h3>
                    <p style={{ color: "#475569", fontSize: "0.95rem" }}>
                      Thank you for reaching out. Our solution architects have received your inquiry and will email you back within 2 business hours.
                    </p>
                  </div>
                )}
              </div>

              {/* Direct Info Side */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
                {/* Address Card */}
                <div style={{ padding: "1.8rem", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "var(--radius-md)", display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <MapPin size={22} style={{ color: "var(--accent-orange)", flexShrink: 0, marginTop: "0.2rem" }} />
                  <div>
                    <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.3rem" }}>
                      Office Address
                    </h3>
                    <p style={{ color: "#334155", fontSize: "0.92rem", lineHeight: 1.5 }}>
                      No: 85 Muthaiah Street, Vellala Teynampet, Chennai-86
                    </p>
                  </div>
                </div>

                {/* Email Card */}
                <div style={{ padding: "1.8rem", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "var(--radius-md)", display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <Mail size={22} style={{ color: "var(--accent-orange)", flexShrink: 0, marginTop: "0.2rem" }} />
                  <div>
                    <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.3rem" }}>
                      Email Consultation
                    </h3>
                    <a href="mailto:info.gravexyacore@gmail.com" style={{ color: "var(--accent-orange)", fontWeight: 700, textDecoration: "none", fontSize: "0.95rem" }}>
                      info.gravexyacore@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone Card */}
                <div style={{ padding: "1.8rem", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "var(--radius-md)", display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <Phone size={22} style={{ color: "var(--accent-orange)", flexShrink: 0, marginTop: "0.2rem" }} />
                  <div>
                    <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.3rem" }}>
                      Direct Phone & WhatsApp
                    </h3>
                    <a href="tel:+918610292583" style={{ color: "#0f172a", fontWeight: 700, textDecoration: "none", fontSize: "0.95rem" }}>
                      +91 86102 92583
                    </a>
                  </div>
                </div>

                {/* Instant Estimate Proposal Box */}
                <div style={{ padding: "1.8rem", background: "#ffffff", border: "1px solid var(--border-orange)", borderRadius: "var(--radius-md)", display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                  <Zap size={22} style={{ color: "var(--accent-orange)", flexShrink: 0, marginTop: "0.2rem" }} />
                  <div style={{ width: "100%" }}>
                    <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.4rem" }}>
                      Prefer an Instant Proposal?
                    </h3>
                    <p style={{ fontSize: "0.88rem", color: "#475569", marginBottom: "1rem" }}>
                      Select timeline options and request an instant estimate using our interactive proposal tool.
                    </p>
                    <button onClick={() => setIsQuoteModalOpen(true)} className="btn-primary" style={{ width: "100%", padding: "0.7rem", fontSize: "0.9rem" }}>
                      Calculate Instant Estimate
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </div>
  );
}
