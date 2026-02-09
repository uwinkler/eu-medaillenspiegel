import { useEffect, useRef, useState } from 'react';
import { LANGUAGES } from './i18n';
import { useLanguage } from './LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  // Close on click outside
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div className="lang-switcher" ref={ref}>
      <button
        className="lang-switcher__btn"
        onClick={() => setOpen(!open)}
        aria-label="Change language"
        title="Change language"
      >
        <span className="lang-switcher__flag">{current.flag}</span>
        <span className="lang-switcher__code">{current.code.toUpperCase()}</span>
      </button>

      {open && (
        <div className="lang-switcher__dropdown">
          {LANGUAGES.map(l => (
            <button
              key={l.code}
              className={`lang-switcher__option ${l.code === lang ? 'lang-switcher__option--active' : ''}`}
              onClick={() => { setLang(l.code); setOpen(false); }}
            >
              <span className="lang-switcher__option-flag">{l.flag}</span>
              <span className="lang-switcher__option-label">{l.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
