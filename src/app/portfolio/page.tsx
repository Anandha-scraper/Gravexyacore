import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { projectsData } from "@/data/projectsData";

export const metadata: Metadata = {
  title: "Portfolio & Client Case Studies | Gravexya Core",
  description: "Explore Gravexya Core's client case studies and portfolio of high-performing web platforms, enterprise systems, custom dashboards, and AI deployments.",
  keywords: [
    "Gravexya Core Portfolio",
    "Client Case Studies",
    "Web Development Projects",
    "Sri Logeshwari Fabricators",
    "Sathsangama",
    "Last Try Academy",
    "Software Portfolio"
  ],
  alternates: {
    canonical: "https://www.gravexyacore.com/portfolio",
  },
  openGraph: {
    title: "Portfolio & Client Case Studies | Gravexya Core",
    description: "Explore Gravexya Core's client case studies and portfolio of high-performing digital applications.",
    url: "https://www.gravexyacore.com/portfolio",
    siteName: "Gravexya Core",
    type: "website",
  },
};

export default function PortfolioPage() {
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
              <span>Proven Client Impact</span>
            </span>
            <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 800, color: "#0f172a", marginBottom: "1rem" }}>
              Featured Client <span style={{ color: "var(--accent-orange)" }}>Case Studies</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6 }}>
              Explore how GravexyaCore transformed complex enterprise requirements into high-converting web applications, live cultural portals, and operational dashboards.
            </p>
          </div>
        </section>

        <section style={{ padding: "4rem 0" }}>
          <div className="container">
            <div className="grid-2">
              {projectsData.map((project) => (
                <div
                  key={project.slug}
                  className="glass-card"
                  style={{
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <div>
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "280px",
                        overflow: "hidden",
                        borderBottom: "1px solid #e2e8f0",
                      }}
                    >
                      <Image
                        src={project.heroImage}
                        alt={project.title}
                        fill
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: "1rem",
                          left: "1rem",
                          background: "#ffffff",
                          border: "1px solid var(--border-orange)",
                          padding: "0.35rem 0.85rem",
                          borderRadius: "var(--radius-full)",
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          color: "var(--accent-orange)",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                        }}
                      >
                        {project.category}
                      </div>
                    </div>

                    <div style={{ padding: "2rem" }}>
                      <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#64748b", marginBottom: "0.4rem" }}>
                        CLIENT: {project.client.toUpperCase()}
                      </div>

                      <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.8rem", lineHeight: 1.25 }}>
                        {project.title}
                      </h2>

                      <p style={{ fontSize: "0.95rem", color: "#475569", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                        {project.summary}
                      </p>

                      <div
                        style={{
                          background: "rgba(230, 81, 0, 0.08)",
                          border: "1px dashed var(--border-orange)",
                          borderRadius: "var(--radius-sm)",
                          padding: "0.75rem 1rem",
                          marginBottom: "1.5rem",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          color: "var(--accent-orange)",
                        }}
                      >
                        ⚡ Impact Metric: {project.metrics}
                      </div>

                      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                        {project.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            style={{
                              fontSize: "0.78rem",
                              fontWeight: 600,
                              color: "#334155",
                              background: "#f1f5f9",
                              border: "1px solid #cbd5e1",
                              padding: "0.25rem 0.65rem",
                              borderRadius: "var(--radius-sm)",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "1rem 2rem",
                      borderTop: "1px solid #e2e8f0",
                      background: "#f8fafc",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Link
                      href={`/portfolio/${project.slug}`}
                      style={{
                        color: "var(--accent-orange)",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                      }}
                    >
                      <span>Read Full Case Study</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
