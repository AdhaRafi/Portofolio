'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { Languages } from 'lucide-react';

export type Lang = 'id' | 'en';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (idText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'id',
  setLang: () => {},
  toggleLang: () => {},
  t: (idText) => idText,
});

const STORAGE_KEY = 'rafikuy_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('id');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'id') {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access failures
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write failures
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === 'id' ? 'en' : 'id';
      document.documentElement.lang = next;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write failures
      }
      return next;
    });
  }, []);

  const t = useCallback(
    (idText: string, enText: string) => (lang === 'en' ? enText : idText),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

export function LangToggle({
  className = '',
  tabIndex,
  showIcon = false,
}: {
  className?: string;
  tabIndex?: number;
  showIcon?: boolean;
}) {
  const { lang, toggleLang } = useLang();
  const isEn = lang === 'en';

  return (
    <button
      type="button"
      tabIndex={tabIndex}
      onClick={toggleLang}
      aria-label={isEn ? 'ID — Ganti bahasa ke Indonesia' : 'EN — Switch language to English'}
      title={isEn ? 'Ganti ke Bahasa Indonesia' : 'Switch to English'}
      className={`inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--text-secondary)] transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${className}`}
    >
      {showIcon && <Languages className="h-3.5 w-3.5 shrink-0" strokeWidth={1.65} aria-hidden="true" />}
      <span className="uppercase">{isEn ? 'ID' : 'EN'}</span>
    </button>
  );
}
