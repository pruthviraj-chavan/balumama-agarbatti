"use client";

import React, { createContext, useContext, useState } from "react";

export type LangMode = "bilingual" | "mr" | "en";

interface LanguageContextValue {
  mode: LangMode;
  setMode: (mode: LangMode) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  mode: "bilingual",
  setMode: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<LangMode>("bilingual");
  return (
    <LanguageContext.Provider value={{ mode, setMode }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
