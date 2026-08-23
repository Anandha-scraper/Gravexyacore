import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProcessTimeline from "@/components/ProcessTimeline";

export const metadata: Metadata = {
  title: "How We Work: Process & Onboarding | Gravexya Core",
  description: "Learn how Gravexya Core onboarding and software delivery work: transparent milestones, bi-weekly sprints, 100% IP ownership, and dedicated engineering team support.",
  keywords: [
    "How Gravexya Core Works",
    "Software Development Process",
    "Agile Onboarding",
    "Software Delivery Principles"
  ],
  alternates: {
    canonical: "https://www.gravexyacore.com/how-it-works",
  },
  openGraph: {
    title: "How We Work: Process & Onboarding | Gravexya Core",
    description: "Learn how Gravexya Core onboarding and software delivery work.",
    url: "https://www.gravexyacore.com/how-it-works",
    siteName: "Gravexya Core",
    type: "website",
  },
};

export default function HowItWorksPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff" }}>
      <Header />

      <main style={{ flex: 1, paddingBottom: "5rem" }}>
        <section
          style={{
            padding: "5rem 0 3.5rem 0",
            background: "#f8fafc",
            borderBottom: "1px solid #e2e8f0",
            textAlign: "center",
          }}
        >
          <div className="container" style={{ maxWidth: "800px" }}>
            <span className="badge-subtle" style={{ marginBottom: "1rem" }}>
              <span>Transparent Software Onboarding</span>
            </span>
            <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
              How We Work: <span style={{ color: "var(--accent-orange)" }}>Onboarding & Delivery</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6 }}>
              Our onboarding process is engineered for total transparency, risk mitigation, and continuous communication. We minimize your friction while delivering production-grade software.
            </p>
          </div>
        </section>

        {/* Embedded Process Timeline Component */}
        <ProcessTimeline />

        {/* Onboarding Guarantees Section */}
        <section style={{ padding: "5rem 0" }}>
          <div className="container" style={{ maxWidth: "900px" }}>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#0f172a" }}>
                Our Delivery Principles
              </h2>
            </div>

            <div className="grid-2">
              <div
                style={{
                  padding: "2rem",
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.03)",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem" }}>
                  1. Transparent Fixed Milestones
                </h3>
                <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.6 }}>
                  Every project features clearly defined bi-weekly sprint milestones. You approve tangible working software increments before milestone payouts are released.
                </p>
              </div>

              <div
                style={{
                  padding: "2rem",
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.03)",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem" }}>
                  2. 100% IP & Code Ownership
                </h3>
                <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.6 }}>
                  Upon project completion, all Git source code, database schemas, and intellectual property rights belong 100% to your company with zero vendor lock-in.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
