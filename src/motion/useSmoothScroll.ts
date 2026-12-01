import Lenis from 'lenis';
import { useReducedMotion } from 'motion/react';
import { createContext, useContext, useEffect, useState } from 'react';

export const LenisContext = createContext<Lenis | null>(null);

/** The running Lenis instance, or null (reduced motion, or not started yet). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Lenis smooth scrolling. Off entirely under prefers-reduced-motion, so the
 * page scrolls natively. Lenis drives window scroll, so motion's useScroll
 * and position: sticky keep working unchanged.
 */
export function useSmoothScroll(): Lenis | null {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: { offset: -80 } });
    let raf = 0;
    const loop = (time: number) => {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    setLenis(instance);
    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return lenis;
}
