"use client";

import React, { useState, useEffect } from "react";
import { X, Check, Send, Sparkles, Loader2 } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function QuoteModal({
  isOpen,
  onClose,
  initialService = "",
}: QuoteModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: initialService || "Custom Web Application",
    timeline: "1 - 2 Months",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceType: initialService }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const handleServiceSelect = (service: string) => {
    setFormData((prev) => ({ ...prev, serviceType: service }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const formPayload = new FormData();
      formPayload.append("access_key", "81b667ba-30ea-44e5-a43c-ce4fd5103904");
      formPayload.append("subject", `New Estimate Proposal Request: ${formData.serviceType}`);
      formPayload.append("name", formData.name);
      formPayload.append("email", formData.email);
      formPayload.append(
        "message",
        `Service Type: ${formData.serviceType}\nTimeline: ${formData.timeline}\nPhone: ${formData.phone || "N/A"}`
      );

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formPayload,
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(data.message || "Failed to submit request. Please try again.");
      }
    } catch {
      setErrorMessage("Network error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setIsSubmitted(false);
    setStep(1);
    setErrorMessage("");
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        background: "rgba(15, 23, 42, 0.65)",
        backdropFilter: "blur(8px)",
      }}
      onClick={resetAndClose}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "640px",
          background: "#ffffff",
          border: "1px solid var(--border-orange)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "0 20px 50px rgba(15, 23, 42, 0.2)",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: "1.5rem 2rem",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Sparkles size={16} style={{ color: "var(--accent-orange)" }} />
            <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
              Calculate Project Estimate
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            style={{
              background: "transparent",
              border: "none",
              color: "#64748b",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "2rem" }}>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit}>
              {errorMessage && (
                <div style={{ color: "#dc2626", background: "#fef2f2", border: "1px solid #fecaca", padding: "0.8rem 1rem", borderRadius: "var(--radius-sm)", fontSize: "0.88rem", marginBottom: "1rem" }}>
                  {errorMessage}
                </div>
              )}

              {step === 1 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div>
                    <label style={{ fontSize: "0.85rem", fontWeight: 700, color: "#475569", display: "block", marginBottom: "0.6rem" }}>
                      SELECT SERVICE TYPE
                    </label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.75rem" }}>
                      {[
                        "Custom Web Application",
                        "Mobile App Engineering",
                        "AI Agent & RAG Solution",
                        "Enterprise ERP System",
                        "Cloud Infrastructure",
                        "UI/UX Product Design",
                      ].map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => handleServiceSelect(service)}
                          style={{
                            padding: "0.8rem 1rem",
                            borderRadius: "var(--radius-sm)",
                            border:
                              formData.serviceType === service
                                ? "1px solid var(--accent-orange)"
                                : "1px solid #cbd5e1",
                            background:
                              formData.serviceType === service
                                ? "rgba(230, 81, 0, 0.08)"
                                : "#ffffff",
                            color:
                              formData.serviceType === service
                                ? "var(--accent-orange)"
                                : "#334155",
                            fontWeight: 600,
                            fontSize: "0.85rem",
                            textAlign: "left",
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                          }}
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-primary"
                    style={{ width: "100%", padding: "0.85rem", marginTop: "0.5rem" }}
                  >
                    Next Step → Contact Details
                  </button>
                </div>
              )}

              {step === 2 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "#475569", display: "block", marginBottom: "0.3rem" }}>
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        borderRadius: "var(--radius-sm)",
                        background: "#f8fafc",
                        border: "1px solid #cbd5e1",
                        color: "#0f172a",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "#475569", display: "block", marginBottom: "0.3rem" }}>
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        borderRadius: "var(--radius-sm)",
                        background: "#f8fafc",
                        border: "1px solid #cbd5e1",
                        color: "#0f172a",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "#475569", display: "block", marginBottom: "0.3rem" }}>
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 86102 92583"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      style={{
                        width: "100%",
                        padding: "0.75rem 1rem",
                        borderRadius: "var(--radius-sm)",
                        background: "#f8fafc",
                        border: "1px solid #cbd5e1",
                        color: "#0f172a",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="btn-secondary"
                      style={{ flex: 1, padding: "0.85rem" }}
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary"
                      style={{ flex: 2, padding: "0.85rem" }}
                    >
                      {isSubmitting ? (
                        <>
                          <span>Submitting...</span>
                          <Loader2 size={16} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          <span>Submit Proposal Request</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          ) : (
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <Check size={44} style={{ color: "var(--accent-orange)", margin: "0 auto 1rem auto" }} />
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.5rem" }}>
                Estimate Request Received!
              </h3>
              <p style={{ color: "#475569", fontSize: "0.95rem", marginBottom: "1.8rem" }}>
                Our solutions architects have received your request for <strong>{formData.serviceType}</strong> and will email your proposal within 2 hours.
              </p>
              <button onClick={resetAndClose} className="btn-primary" style={{ padding: "0.75rem 1.8rem" }}>
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
