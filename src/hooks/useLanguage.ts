import { useCallback, useEffect, useState } from 'react';
import type { Language } from '../types/portfolio';
import { I18N } from '../data/i18n';

const STORAGE_KEY = 'dr-portfolio-lang';

function getInitialLang(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'pt';
}

export function useLanguage() {
  const [lang, setLang] = useState<Language>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const toggleLang = useCallback((): Language => {
    const next: Language = lang === 'pt' ? 'en' : 'pt';
    setLang(next);
    return next;
  }, [lang]);

  return {
    lang,
    t: I18N[lang],
    toggleLang,
  };
}
