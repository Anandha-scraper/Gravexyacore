"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import ServicesGrid from "@/components/ServicesGrid";
import ProcessTimeline from "@/components/ProcessTimeline";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import SEOContentSection from "@/components/SEOContentSection";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [initialServiceForQuote, setInitialServiceForQuote] = useState("");

  const handleOpenQuoteModal = (serviceTitle?: string) => {
    if (serviceTitle) {
      setInitialServiceForQuote(serviceTitle);
    } else {
      setInitialServiceForQuote("Custom Web Application Development");
    }
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header Bar */}
      <Header onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Main Content Body */}
      <main style={{ flex: 1 }}>
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />
        <ClientLogos />
        <ServicesGrid onSelectServiceForQuote={(title) => handleOpenQuoteModal(title)} />
        <ProcessTimeline />
        <PortfolioShowcase />
        <SEOContentSection />
      </main>

      {/* Footer */}
      <Footer onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Lead Generation & Quote Calculator Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuoteModal}
        initialService={initialServiceForQuote}
      />
    </div>
  );
}
