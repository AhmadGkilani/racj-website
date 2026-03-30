'use client';

import { createContext, useContext, useState, useEffect } from 'react';

export const LanguageContext = createContext({ lang: 'en', setLang: () => {} });

export function useLanguage() {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en');

  // On mount, restore preference from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('racj-lang');
    if (stored === 'ar') applyLang('ar');
  }, []);

  function applyLang(l) {
    setLangState(l);
    localStorage.setItem('racj-lang', l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang: applyLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
