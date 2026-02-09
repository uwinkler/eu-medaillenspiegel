import { createContext, useContext, useState } from 'react';
import { getCountryName as getCountryNameI18n, t as translate } from './i18n';

const LanguageContext = createContext({ lang: 'de', setLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('medal-lang');
      if (saved) return saved;
    } catch {}
    // Auto-detect browser language
    const browserLang = navigator.language?.slice(0, 2) || 'de';
    return browserLang;
  });

  const changeLang = (newLang) => {
    setLang(newLang);
    try { localStorage.setItem('medal-lang', newLang); } catch {}
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useTranslation() {
  const { lang } = useContext(LanguageContext);
  return {
    t: (key) => translate(key, lang),
    countryName: (code) => getCountryNameI18n(code, lang),
    lang,
  };
}
