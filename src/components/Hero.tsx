"use client";

import React, { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";

import { useQuoteModal } from "@/context/QuoteModalContext";

interface HeroProps {
  onOpenQuoteModal?: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const { openQuoteModal } = useQuoteModal();
  const handleOpenModal = onOpenQuoteModal || openQuoteModal;
  const [satisfactionCount, setSatisfactionCount] = useState(0);

  useEffect(() => {
    const timer2 = setInterval(() => {
      setSatisfactionCount((prev) => (prev < 99 ? prev + 3 : 99));
    }, 50);

    return () => {
      clearInterval(timer2);
    };
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        padding: "5rem 0 4rem 0",
        overflow: "hidden",
        backgroundImage: 'url("/hero-bg.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Subtle Bottom Fade for Seamless Transition */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(8, 12, 20, 0.45) 0%, rgba(8, 12, 20, 0.75) 70%, #ffffff 100%)",
          zIndex: 1,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <ScrollReveal direction="up" delay={50}>
          <div style={{ maxWidth: "880px", margin: "0 auto", textAlign: "center" }}>
            
            {/* Trust Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.5rem",
              }}
            >
              <span
                className="badge-subtle"
                style={{
                  background: "rgba(230, 81, 0, 0.2)",
                  border: "1px solid var(--border-orange-bright)",
                  color: "var(--accent-orange-bright)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span className="badge-dot" />
                <span>Next-Gen Enterprise Engineering & AI Solutions</span>
              </span>
            </div>

            {/* Primary SEO H1 */}
            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 4.2rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: "1.2rem",
                color: "#ffffff",
                textShadow: "0 4px 20px rgba(0,0,0,0.5)",
              }}
            >
              Empowering Digital Leaders with{" "}
              <span style={{ color: "var(--accent-orange-bright)" }}>Custom Software</span> &{" "}
              <span style={{ color: "#ffffff" }}>AI Automation</span>
            </h1>

            {/* Subtitle / Value Proposition */}
            <p
              style={{
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                color: "#cbd5e1",
                lineHeight: 1.6,
                marginBottom: "2.2rem",
                maxWidth: "740px",
                margin: "0 auto 2.2rem auto",
              }}
            >
              GravexyaCore builds sub-second Next.js web platforms, cross-platform mobile apps, and autonomous AI agents designed to scale your business operations and maximize ROI.
            </p>

            {/* CTA Action Buttons */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem",
                flexWrap: "wrap",
                marginBottom: "3rem",
              }}
              className="hero-cta-buttons"
            >
              <button
                onClick={onOpenQuoteModal}
                className="btn-primary"
                style={{ padding: "0.9rem 2rem", fontSize: "1rem" }}
              >
                <span>Calculate Instant Estimate</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <a
                href="#services"
                className="btn-secondary"
                style={{
                  padding: "0.9rem 2rem",
                  fontSize: "1rem",
                  background: "rgba(255, 255, 255, 0.95)",
                  color: "#0f172a",
                }}
              >
                <span>Explore Capabilities</span>
              </a>
            </div>

            {/* Live Metrics Trust Bar */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "2.5rem",
                background: "rgba(15, 23, 42, 0.8)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                padding: "1.1rem 2.2rem",
                borderRadius: "var(--radius-lg)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
              className="hero-metrics-bar"
            >
              <div style={{ textAlign: "center" }}>
                <div
                  className="hero-metric-num"
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 800,
                    color: "var(--accent-orange-bright)",
                  }}
                >
                  100%
                </div>
                <div className="hero-metric-label" style={{ fontSize: "0.82rem", color: "#94a3b8", fontWeight: 600 }}>
                  Code & IP Ownership
                </div>
              </div>

              <div
                className="hero-metric-divider"
                style={{
                  width: "1px",
                  height: "35px",
                  background: "rgba(255,255,255,0.15)",
                }}
              />

              <div style={{ textAlign: "center" }}>
                <div
                  className="hero-metric-num"
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 800,
                    color: "#ffffff",
                  }}
                >
                  {satisfactionCount}.4%
                </div>
                <div className="hero-metric-label" style={{ fontSize: "0.82rem", color: "#94a3b8", fontWeight: 600 }}>
                  Client Satisfaction
                </div>
              </div>

              <div
                className="hero-metric-divider"
                style={{
                  width: "1px",
                  height: "35px",
                  background: "rgba(255,255,255,0.15)",
                }}
              />

              <div style={{ textAlign: "center" }}>
                <div
                  className="hero-metric-num"
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 800,
                    color: "var(--accent-orange-bright)",
                  }}
                >
                  Sub-0.5s
                </div>
                <div className="hero-metric-label" style={{ fontSize: "0.82rem", color: "#94a3b8", fontWeight: 600 }}>
                  Page Load Speed
                </div>
              </div>
            </div>

          </div>
        </ScrollReveal>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          :global(.hero-cta-buttons) {
            flex-direction: column !important;
            width: 100% !important;
          }
          :global(.hero-cta-buttons button),
          :global(.hero-cta-buttons a) {
            width: 100% !important;
            justify-content: center !important;
          }
          :global(.hero-metrics-bar) {
            display: grid !important;
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 0.4rem !important;
            padding: 0.9rem 0.5rem !important;
            width: 100% !important;
            border-radius: 14px !important;
          }
          :global(.hero-metric-divider) {
            display: none !important;
          }
          :global(.hero-metric-num) {
            font-size: 1.25rem !important;
          }
          :global(.hero-metric-label) {
            font-size: 0.68rem !important;
            line-height: 1.25 !important;
          }
        }
      `}</style>
    </section>
  );
}
