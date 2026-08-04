"use client";

import React from "react";
import Image from "next/image";
import { Zap } from "lucide-react";

export default function ClientLogos() {
  const clients = [
    {
      id: 1,
      name: "Sri Logeshwari Fabricators",
      logo: "/SLF LOGO-01.png",
      tagline: "Industrial Fabrication Platform",
      metric: "3.2x Conversion Growth",
    },
    {
      id: 2,
      name: "Sathsangama Cultural Org",
      logo: "/sath-logo.png",
      tagline: "Global Cultural Portal",
      metric: "12,000+ Active Registrations",
    },
    {
      id: 3,
      name: "Last Try Academy",
      logo: "/last_logo.png",
      tagline: "Mentorship & EdTech Portal",
      metric: "4.9/5 Student Rating",
    },
    {
      id: 4,
      name: "Sri Logeshwari Operations",
      logo: "/SLF LOGO-01.png",
      tagline: "Order Tracking Dashboard",
      metric: "40% Time Saved",
    },
    {
      id: 5,
      name: "Sathsangama Event Engine",
      logo: "/sath-logo.png",
      tagline: "Live Donation Portal",
      metric: "100% Payment Uptime",
    },
  ];

  // Duplicate array to achieve a seamless, gapless infinite loop
  const marqueeItems = [...clients, ...clients, ...clients];

  return (
    <section
      style={{
        padding: "2.5rem 0",
        background: "#f8fafc",
        borderTop: "1px solid #e2e8f0",
        borderBottom: "1px solid #e2e8f0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div className="container" style={{ marginBottom: "1.2rem" }}>
        <p
          style={{
            textAlign: "center",
            fontSize: "0.85rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#64748b",
          }}
        >
          TRUSTED BY LEADING ENTERPRISES, ORGANIZATIONS & FAST-GROWING VENTURES
        </p>
      </div>

      {/* Fade Gradients on Edges */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: "100px",
          background: "linear-gradient(to right, #f8fafc 20%, transparent 100%)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: "100px",
          background: "linear-gradient(to left, #f8fafc 20%, transparent 100%)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      {/* Infinite Auto-Scrolling Marquee Track */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {marqueeItems.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="marquee-card">
              <div style={{ position: "relative", width: "50px", height: "45px", flexShrink: 0 }}>
                <Image
                  src={item.logo}
                  alt={item.name}
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>

              <div>
                <h4 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#0f172a", whiteSpace: "nowrap" }}>
                  {item.name}
                </h4>
                <p style={{ fontSize: "0.78rem", color: "#64748b", whiteSpace: "nowrap" }}>
                  {item.tagline}
                </p>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    marginTop: "0.3rem",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--accent-orange)",
                    background: "rgba(230, 81, 0, 0.08)",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "var(--radius-full)",
                    border: "1px solid var(--border-orange)",
                  }}
                >
                  <Zap size={12} />
                  <span>{item.metric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .marquee-wrapper {
          width: 100%;
          overflow: hidden;
          display: flex;
        }

        .marquee-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: continuousScroll 25s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        .marquee-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-md);
          padding: 0.9rem 1.5rem;
          display: flex;
          alignItems: center;
          gap: 1.2rem;
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
          transition: all 0.3s ease;
          cursor: pointer;
          min-width: 280px;
        }

        .marquee-card:hover {
          border-color: var(--accent-orange);
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(230, 81, 0, 0.12);
        }

        @keyframes continuousScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 3));
          }
        }
      `}</style>
    </section>
  );
}
