import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Suspense } from 'react';
import { useLocation, useRoutes } from 'react-router-dom';

import { Footer } from './components/Footer/Footer';
import { Nav } from './components/Nav/Nav';
import { useT } from './i18n/useT';
import { duration, ease } from './motion/tokens';
import { LenisContext, useSmoothScroll } from './motion/useSmoothScroll';
import { routes } from './routes';

export function App() {
  const lenis = useSmoothScroll();
  const location = useLocation();
  const element = useRoutes(routes, location);
  const { t } = useT();

  /**
   * Runs once the old page has faded out and before the new one fades in:
   * jump to the top (or the anchor), then hand focus to the new <main> so
   * keyboard and screen-reader users land on the new content.
   */
  const onExitComplete = () => {
    const target = location.hash ? document.querySelector<HTMLElement>(location.hash) : null;
    if (lenis) lenis.scrollTo(target ?? 0, { immediate: true, offset: target ? -80 : 0 });
    else if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    requestAnimationFrame(() => document.getElementById('main')?.focus({ preventScroll: true }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={lenis}>
        <a className="skip-link" href="#main">
          {t.common.skip}
        </a>
        <Nav />
        <AnimatePresence mode="wait" initial={false} onExitComplete={onExitComplete}>
          <motion.main
            key={location.pathname}
            id="main"
            tabIndex={-1}
            style={{ outline: 'none' }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: duration.page, ease: ease.out }}
          >
            <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>{element}</Suspense>
          </motion.main>
        </AnimatePresence>
        <Footer />
      </LenisContext.Provider>
    </MotionConfig>
  );
}
