"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Language } from "@/lib/translations";

interface WeddingContextType {
  showWelcome: boolean;
  setShowWelcome: (show: boolean) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  guestName: string | null;
  setGuestName: (name: string | null) => void;
}

const WeddingContext = createContext<WeddingContextType | undefined>(undefined);

export function WeddingProvider({ children }: { children: ReactNode }) {
  const [showWelcome, setShowWelcome] = useState(true);
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("wedding-language") as Language) || "en";
    }
    return "en";
  });
  const [guestName, setGuestName] = useState<string | null>(null);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("wedding-language", lang);
    }
  };

  return (
    <WeddingContext.Provider
      value={{
        showWelcome,
        setShowWelcome,
        language,
        setLanguage: handleSetLanguage,
        guestName,
        setGuestName,
      }}
    >
      {children}
    </WeddingContext.Provider>
  );
}

export function useWedding() {
  const context = useContext(WeddingContext);
  if (context === undefined) {
    throw new Error("useWedding must be used within WeddingProvider");
  }
  return context;
}
