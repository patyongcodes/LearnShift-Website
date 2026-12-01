import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import en, { type Strings } from './en';
import fil from './fil';

export type Lang = 'en' | 'fil';

const dictionaries: Record<Lang, Strings> = { en, fil };
const STORAGE_KEY = 'ls-site-lang';

type Ctx = { lang: Lang; t: Strings; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: 'en', t: en, setLang: () => {} });

function initialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fil') return saved;
  } catch {
    // Storage blocked (private mode): fall through to English.
  }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // Not saved; the choice still applies for this visit.
    }
  }, []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return createElement(LangContext.Provider, { value }, children);
}

/** `const { t, lang, setLang } = useT();` */
export function useT() {
  return useContext(LangContext);
}

/**
 * Per-page copy: `usePick({ en, fil })` returns the current language's copy.
 * Pages written in English only (Teachers, Why LearnShift) pass just `en`.
 */
export function usePick<T>(copy: { en: T; fil?: T }): T {
  const { lang } = useContext(LangContext);
  return lang === 'fil' && copy.fil ? copy.fil : copy.en;
}
