import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientLogos from "@/components/ClientLogos";

export const metadata: Metadata = {
  title: "About Gravexya Core | Enterprise Software & AI Engineers",
  description: "Learn about Gravexya Core - premier custom software development and AI engineering firm in India. Building high-performance web applications, mobile platforms, and enterprise cloud systems.",
  keywords: [
    "About Gravexya Core",
    "Gravexya Core Team",
    "Software Agency India",
    "AI Engineers",
    "Enterprise Software Solutions"
  ],
  alternates: {
    canonical: "https://www.gravexyacore.com/about",
  },
  openGraph: {
    title: "About Gravexya Core | Enterprise Software & AI Engineers",
    description: "Learn about Gravexya Core - premier custom software development and AI engineering firm in India.",
    url: "https://www.gravexyacore.com/about",
    siteName: "Gravexya Core",
    type: "website",
  },
};

export default function AboutPage() {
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
              <span>About GravexyaCore</span>
            </span>
            <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
              Engineered for <span style={{ color: "var(--accent-orange)" }}>High-Growth Enterprises</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6 }}>
              GravexyaCore is a premier software development and AI engineering firm in India. We combine deep technical architecture with rapid execution to transform complex business ideas into high-performing digital engines.
            </p>
          </div>
        </section>

        {/* Mission & Values */}
        <section style={{ padding: "5rem 0" }}>
          <div className="container" style={{ maxWidth: "900px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
              <div
                style={{
                  padding: "2.5rem",
                  background: "#ffffff",
                  border: "1px solid var(--border-orange)",
                  borderRadius: "var(--radius-md)",
                  boxShadow: "0 10px 30px rgba(15, 23, 42, 0.04)",
                }}
              >
                <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
                  Our Technical Philosophy
                </h2>
                <p style={{ color: "#475569", fontSize: "1.05rem", lineHeight: 1.75 }}>
                  We believe that software should be built once, correctly, with clean modular architecture and sub-second response times. We reject code bloat, fragile dependencies, and slow page loads in favor of modern frameworks like Next.js 16, TypeScript, Python, and cloud-native serverless microservices.
                </p>
              </div>

              <div className="grid-3">
                <div style={{ padding: "1.8rem", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "var(--radius-md)" }}>
                  <div style={{ fontSize: "2rem", color: "var(--accent-orange)", fontWeight: 800, marginBottom: "0.5rem" }}>150+</div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.4rem" }}>Projects Delivered</h3>
                  <p style={{ fontSize: "0.88rem", color: "#64748b" }}>Production web apps, mobile solutions, & AI agents.</p>
                </div>

                <div style={{ padding: "1.8rem", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "var(--radius-md)" }}>
                  <div style={{ fontSize: "2rem", color: "var(--accent-orange)", fontWeight: 800, marginBottom: "0.5rem" }}>99.4%</div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.4rem" }}>Client Retention</h3>
                  <p style={{ fontSize: "0.88rem", color: "#64748b" }}>Long-term engineering partnerships & SLA support.</p>
                </div>

                <div style={{ padding: "1.8rem", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "var(--radius-md)" }}>
                  <div style={{ fontSize: "2rem", color: "var(--accent-orange)", fontWeight: 800, marginBottom: "0.5rem" }}>24/7</div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.4rem" }}>Managed Support</h3>
                  <p style={{ fontSize: "0.88rem", color: "#64748b" }}>Continuous uptime & security monitoring.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ClientLogos />
      </main>

      <Footer />
    </div>
  );
}
