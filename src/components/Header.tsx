"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import { useQuoteModal } from "@/context/QuoteModalContext";

interface HeaderProps {
  onOpenQuoteModal?: () => void;
}

export default function Header({ onOpenQuoteModal }: HeaderProps) {
  const { openQuoteModal } = useQuoteModal();
  const handleOpenModal = onOpenQuoteModal || openQuoteModal;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        width: "100%",
        transition: "all 0.3s ease",
        background: isScrolled
          ? "rgba(255, 255, 255, 0.95)"
          : "rgba(255, 255, 255, 0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: isScrolled
          ? "1px solid rgba(230, 81, 0, 0.2)"
          : "1px solid rgba(226, 232, 240, 0.8)",
        boxShadow: isScrolled ? "0 4px 20px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "4.5rem",
        }}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "140px",
              height: "42px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Image
              src="/logo.png"
              alt="Gravexya Core Logo"
              width={140}
              height={42}
              style={{ objectFit: "contain" }}
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.8rem",
          }}
          className="desktop-nav"
        >
          <Link
            href="/services"
            style={{
              color: "#334155",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--accent-orange)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#334155")}
          >
            Services
          </Link>

          <Link
            href="/how-it-works"
            style={{
              color: "#334155",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--accent-orange)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#334155")}
          >
            How It Works
          </Link>

          <Link
            href="/portfolio"
            style={{
              color: "#334155",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--accent-orange)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#334155")}
          >
            Portfolio
          </Link>

          <Link
            href="/blog"
            style={{
              color: "#334155",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--accent-orange)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#334155")}
          >
            Blog
          </Link>

          <Link
            href="/about"
            style={{
              color: "#334155",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--accent-orange)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#334155")}
          >
            About
          </Link>

          <Link
            href="/contact"
            style={{
              color: "#334155",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              transition: "color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--accent-orange)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "#334155")}
          >
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button
            onClick={onOpenQuoteModal}
            className="btn-primary"
            style={{ padding: "0.65rem 1.3rem", fontSize: "0.9rem" }}
          >
            <span>Get Free Quote</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              display: "none",
              background: "#ffffff",
              border: "1px solid #cbd5e1",
              color: "#0f172a",
              padding: "0.5rem",
              borderRadius: "var(--radius-sm)",
              cursor: "pointer",
            }}
            className="mobile-toggle"
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isMobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div
          style={{
            background: "#ffffff",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            borderBottom: "1px solid var(--border-orange)",
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
          }}
        >
          <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} style={{ color: "#0f172a", textDecoration: "none", fontWeight: 600 }}>
            Services
          </Link>
          <Link href="/how-it-works" onClick={() => setIsMobileMenuOpen(false)} style={{ color: "#0f172a", textDecoration: "none", fontWeight: 600 }}>
            How It Works
          </Link>
          <Link href="/portfolio" onClick={() => setIsMobileMenuOpen(false)} style={{ color: "#0f172a", textDecoration: "none", fontWeight: 600 }}>
            Portfolio
          </Link>
          <Link href="/blog" onClick={() => setIsMobileMenuOpen(false)} style={{ color: "#0f172a", textDecoration: "none", fontWeight: 600 }}>
            Blog
          </Link>
          <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} style={{ color: "#0f172a", textDecoration: "none", fontWeight: 600 }}>
            About
          </Link>
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} style={{ color: "#0f172a", textDecoration: "none", fontWeight: 600 }}>
            Contact
          </Link>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 868px) {
          :global(.desktop-nav) {
            display: none !important;
          }
          :global(.mobile-toggle) {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
