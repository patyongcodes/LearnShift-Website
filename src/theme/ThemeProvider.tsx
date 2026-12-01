import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

export type Theme = 'day' | 'night';

const STORAGE_KEY = 'ls-site-theme';
const SWITCH_MS = 260;

type Ctx = { theme: Theme; toggle: () => void; setTheme: (t: Theme) => void };
const ThemeContext = createContext<Ctx>({ theme: 'day', toggle: () => {}, setTheme: () => {} });

function saved(): Theme | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === 'day' || v === 'night' ? v : null;
  } catch {
    return null;
  }
}

function osTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
}

/**
 * Day / Night theme. Defaults to the OS preference, follows it live until the
 * visitor picks one, then remembers the pick. index.html sets the attribute
 * before first paint so there is no flash.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => saved() ?? osTheme());
  const timer = useRef<number | undefined>(undefined);

  const apply = useCallback((t: Theme) => {
    const root = document.documentElement;
    if (root.getAttribute('data-theme') === t) return;
    // Colors crossfade only while switching, so nothing else picks up transitions.
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', t);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => root.classList.remove('theme-switching'), SWITCH_MS);
  }, []);

  useEffect(() => {
    apply(theme);
  }, [theme, apply]);

  // Follow the OS until the visitor makes a choice.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!saved()) setThemeState(mq.matches ? 'night' : 'day');
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    try {
      window.localStorage.setItem(STORAGE_KEY, t);
    } catch {
      // Not saved; the theme still applies for this visit.
    }
  }, []);

  const toggle = useCallback(() => setTheme(theme === 'day' ? 'night' : 'day'), [theme, setTheme]);

  const value = useMemo(() => ({ theme, toggle, setTheme }), [theme, toggle, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
