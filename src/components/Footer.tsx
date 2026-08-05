"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

import { useQuoteModal } from "@/context/QuoteModalContext";

interface FooterProps {
  onOpenQuoteModal?: () => void;
}

export default function Footer({ onOpenQuoteModal }: FooterProps) {
  const { openQuoteModal } = useQuoteModal();
  const handleOpenModal = onOpenQuoteModal || openQuoteModal;
  return (
    <footer
      style={{
        background: "#0f172a",
        borderTop: "1px solid var(--border-orange)",
        padding: "4.5rem 0 2.5rem 0",
        color: "#94a3b8",
      }}
    >
      <div className="container">
        <div className="grid-4" style={{ marginBottom: "3.5rem" }}>
          
          {/* Col 1: Brand Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <div style={{ position: "relative", width: "160px", height: "48px" }}>
              <Image
                src="/logo.png"
                alt="Gravexya Core Logo"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "#94a3b8" }}>
              Next-Gen Software Development & Enterprise AI Engineering. Architecting web platforms, mobile apps, and intelligent automation systems.
            </p>
            <div style={{ display: "flex", gap: "0.8rem" }}>
              <button onClick={onOpenQuoteModal} className="btn-primary" style={{ fontSize: "0.85rem", padding: "0.55rem 1.1rem" }}>
                Calculate Instant Estimate
              </button>
            </div>
          </div>

          {/* Col 2: Engineering Services */}
          <div>
            <h4 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, marginBottom: "1.2rem" }}>
              Development Services
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem", fontSize: "0.9rem" }}>
              <li><Link href="/services/custom-web-development" style={{ color: "inherit", textDecoration: "none" }}>Custom Web Applications</Link></li>
              <li><Link href="/services/mobile-app-engineering" style={{ color: "inherit", textDecoration: "none" }}>Mobile App Engineering</Link></li>
              <li><Link href="/services/ai-agent-development" style={{ color: "inherit", textDecoration: "none" }}>AI Agent & ML Solutions</Link></li>
              <li><Link href="/services/enterprise-erp-systems" style={{ color: "inherit", textDecoration: "none" }}>Custom ERP Systems</Link></li>
              <li><Link href="/services/cloud-infrastructure-devops" style={{ color: "inherit", textDecoration: "none" }}>Cloud & DevOps Infrastructure</Link></li>
              <li><Link href="/services" style={{ color: "var(--accent-orange-bright)", textDecoration: "none", fontWeight: 600 }}>All Services Directory →</Link></li>
            </ul>
          </div>

          {/* Col 3: Company & Resources */}
          <div>
            <h4 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, marginBottom: "1.2rem" }}>
              Company & Resources
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem", fontSize: "0.9rem" }}>
              <li><Link href="/how-it-works" style={{ color: "inherit", textDecoration: "none" }}>5-Step Delivery Methodology</Link></li>
              <li><Link href="/portfolio" style={{ color: "inherit", textDecoration: "none" }}>Client Case Studies</Link></li>
              <li><Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>Technical Blog & Guides</Link></li>
              <li><Link href="/about" style={{ color: "inherit", textDecoration: "none" }}>About GravexyaCore</Link></li>
              <li><Link href="/contact" style={{ color: "inherit", textDecoration: "none" }}>Contact Us</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h4 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, marginBottom: "1.2rem" }}>
              Contact Information
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", fontSize: "0.9rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                <MapPin size={18} style={{ color: "var(--accent-orange)", flexShrink: 0, marginTop: "0.2rem" }} />
                <div>
                  <span style={{ color: "#64748b", fontSize: "0.78rem", display: "block" }}>OFFICE ADDRESS</span>
                  <span style={{ color: "#cbd5e1" }}>No: 85 Muthaiah Street, Vellala Teynampet, Chennai-86</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                <Mail size={18} style={{ color: "var(--accent-orange)", flexShrink: 0, marginTop: "0.2rem" }} />
                <div>
                  <span style={{ color: "#64748b", fontSize: "0.78rem", display: "block" }}>EMAIL CONSULTATION</span>
                  <a href="mailto:info.gravexyacore@gmail.com" style={{ color: "#ffffff", textDecoration: "none", fontWeight: 600 }}>
                    info.gravexyacore@gmail.com
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                <Phone size={18} style={{ color: "var(--accent-orange)", flexShrink: 0, marginTop: "0.2rem" }} />
                <div>
                  <span style={{ color: "#64748b", fontSize: "0.78rem", display: "block" }}>DIRECT PHONE / WHATSAPP</span>
                  <a href="tel:+918610292583" style={{ color: "#ffffff", textDecoration: "none", fontWeight: 600 }}>
                    +91 86102 92583
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
            fontSize: "0.85rem",
          }}
        >
          <div>
            © {new Date().getFullYear()} GravexyaCore Technologies. All rights reserved. Built for ultra-high performance & SEO authority.
          </div>

          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</Link>
            <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Terms of Service</Link>
            <Link href="/sitemap.xml" style={{ color: "inherit", textDecoration: "none" }}>Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
