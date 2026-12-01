import { DownloadSimple, List, Moon, Sun, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { useT, type Lang } from '../../i18n/useT';
import { pressable } from '../../motion/PressableScale';
import { spring } from '../../motion/tokens';
import { useLenis } from '../../motion/useSmoothScroll';
import { useTheme } from '../../theme/ThemeProvider';
import { Button } from '../Button/Button';
import './Nav.css';

const LINKS = [
  { to: '/', key: 'homeLink' },
  { to: '/students', key: 'students' },
  { to: '/parents', key: 'parents' },
  { to: '/teachers', key: 'teachers' },
  { to: '/privacy', key: 'privacy' },
  { to: '/how-it-works', key: 'how' },
  { to: '/why-learnshift', key: 'why' },
] as const;

export function Nav() {
  const { t } = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the sheet whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Stable, so the sheet's focus effect doesn't re-run on every render.
  const closeMenu = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="nav__plate" aria-hidden="true" />
      <div className="container nav__row">
        <Link to="/" className="nav__brand" aria-label={t.nav.home}>
          <img src="/assets/icons/icon-64.png" alt="" width={36} height={36} className="nav__logo pixel" />
          <span className="nav__word">LearnShift</span>
        </Link>

        <nav className="nav__links" aria-label={t.nav.label}>
          <ul role="list">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className="nav__link">
                  {t.nav[l.key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <div className="nav__wide-only">
            <LangToggle id="nav" />
            <ThemeToggle />
          </div>
          <Button to="/download" className="nav__cta" icon={<DownloadSimple size={18} weight="bold" />}>
            {t.nav.download}
          </Button>
          <motion.button
            ref={menuButton}
            type="button"
            className="nav__menu-btn"
            aria-label={t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            {...pressable('chip')}
          >
            <List size={24} weight="bold" aria-hidden="true" />
          </motion.button>
        </div>
      </div>

      <MobileSheet open={open} onClose={closeMenu} />
    </header>
  );
}

export function LangToggle({ id }: { id: string }) {
  const { t, lang, setLang } = useT();
  const options: Lang[] = ['en', 'fil'];
  return (
    <div className="seg" role="group" aria-label={t.nav.language}>
      {options.map((l) => (
        <button
          key={l}
          type="button"
          className="seg__opt"
          aria-pressed={lang === l}
          lang={l}
          onClick={() => setLang(l)}
        >
          {lang === l ? (
            <motion.span layoutId={`lang-pill-${id}`} className="seg__pill" transition={spring.ui} aria-hidden="true" />
          ) : null}
          <span className="seg__label">{l === 'en' ? 'EN' : 'FIL'}</span>
        </button>
      ))}
    </div>
  );
}

export function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const { t } = useT();
  const { theme, toggle } = useTheme();
  const night = theme === 'night';
  return (
    <motion.button
      type="button"
      className={`theme-btn${withLabel ? ' theme-btn--label' : ''}`}
      onClick={toggle}
      aria-label={night ? t.nav.toDay : t.nav.toNight}
      {...pressable('chip')}
    >
      <span className="theme-btn__icon" aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
            transition={spring.ui}
            style={{ display: 'inline-flex' }}
          >
            {night ? <Moon size={20} weight="fill" /> : <Sun size={20} weight="fill" />}
          </motion.span>
        </AnimatePresence>
      </span>
      {withLabel ? <span aria-hidden="true">{night ? t.nav.night : t.nav.day}</span> : null}
    </motion.button>
  );
}

function MobileSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useT();
  const lenis = useLenis();
  const sheet = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !sheet.current) return;
      // Keep focus inside the sheet.
      const items = sheet.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [open, onClose, lenis]);

  return (
    <AnimatePresence>
      {open ? (
        <div className="sheet-layer">
          <motion.div
            className="sheet-scrim"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          />
          <motion.div
            ref={sheet}
            id="mobile-menu"
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={spring.ui}
          >
            <div className="sheet__grab" aria-hidden="true" />
            <div className="sheet__head">
              <span className="t-overline">{t.nav.menu}</span>
              <motion.button
                ref={closeBtn}
                type="button"
                className="nav__menu-btn nav__menu-btn--show"
                onClick={onClose}
                aria-label={t.nav.closeMenu}
                {...pressable('chip')}
              >
                <X size={22} weight="bold" aria-hidden="true" />
              </motion.button>
            </div>
            <nav aria-label={t.nav.label}>
              <ul role="list" className="sheet__links">
                {LINKS.map((l) => (
                  <li key={l.to}>
                    <NavLink to={l.to} end={l.to === '/'} className="sheet__link">
                      {t.nav[l.key]}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <NavLink to="/faq" className="sheet__link">
                    {t.nav.faq}
                  </NavLink>
                </li>
              </ul>
            </nav>
            <div className="sheet__row">
              <LangToggle id="sheet" />
              <ThemeToggle withLabel />
            </div>
            <Button to="/download" size="lg" className="sheet__cta" icon={<DownloadSimple size={20} weight="bold" />}>
              {t.common.downloadAndroid}
            </Button>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
