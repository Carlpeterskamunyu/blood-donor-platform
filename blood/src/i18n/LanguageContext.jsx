import React, { createContext, useContext, useState, useCallback } from 'react';
import { translations, languageOptions } from './translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lifeflow-lang') || 'en');

  const changeLanguage = useCallback((code) => {
    setLang(code);
    localStorage.setItem('lifeflow-lang', code);
  }, []);

  const t = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage, t, languageOptions }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
