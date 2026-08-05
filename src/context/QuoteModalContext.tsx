"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import QuoteModal from "@/components/QuoteModal";

interface QuoteModalContextType {
  isQuoteModalOpen: boolean;
  initialServiceForQuote: string;
  openQuoteModal: (serviceTitle?: string) => void;
  closeQuoteModal: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextType | undefined>(undefined);

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [initialServiceForQuote, setInitialServiceForQuote] = useState("");

  const openQuoteModal = (serviceTitle?: string) => {
    if (serviceTitle) {
      setInitialServiceForQuote(serviceTitle);
    } else {
      setInitialServiceForQuote("Custom Web Application Development");
    }
    setIsQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setIsQuoteModalOpen(false);
  };

  return (
    <QuoteModalContext.Provider
      value={{
        isQuoteModalOpen,
        initialServiceForQuote,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={closeQuoteModal}
        initialService={initialServiceForQuote}
      />
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const context = useContext(QuoteModalContext);
  if (!context) {
    // Return fallback noop functions if used outside provider during SSR
    return {
      isQuoteModalOpen: false,
      initialServiceForQuote: "",
      openQuoteModal: () => {},
      closeQuoteModal: () => {},
    };
  }
  return context;
}
