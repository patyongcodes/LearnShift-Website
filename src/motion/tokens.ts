import type { Transition } from 'motion/react';

/**
 * Site motion tokens. Mirrors src/design/motion.ts in the app so the site
 * moves the way the app does: strong ease-outs, critically damped springs,
 * nothing bouncy.
 */
export const ease = {
  /** Strong ease-out for press-in, entrances and crossfades. */
  out: [0.22, 1, 0.36, 1] as [number, number, number, number],
  inOut: [0.45, 0, 0.55, 1] as [number, number, number, number],
};

export const duration = {
  pressIn: 0.11,
  enter: 0.28,
  theme: 0.22,
  page: 0.22,
};

export const spring = {
  /** Critically damped settle (~280 ms): tabs, toggles, sheets. */
  ui: { type: 'spring', duration: 0.28, bounce: 0 },
  /** Larger shape changes and the hero phone (~680 ms, a whisper of overshoot). */
  morph: { type: 'spring', duration: 0.68, bounce: 0.08 },
  /** Press release back to rest: critically damped, never wobbles. */
  release: { type: 'spring', stiffness: 400, damping: 40 },
} satisfies Record<string, Transition>;

export const pressScale = { button: 0.96, chip: 0.96, card: 0.98 } as const;

/** Press-in: 110 ms strong ease-out. */
export const pressIn: Transition = { duration: duration.pressIn, ease: ease.out };

/** Scroll reveals: 280 ms fade + 6 px rise, 30 ms stagger capped at 6 items. */
export const enter = {
  rise: 6,
  stagger: 0.03,
  maxStagger: 6,
  transition: { duration: duration.enter, ease: ease.out } satisfies Transition,
};

export function staggerDelay(index: number): number {
  return Math.min(index, enter.maxStagger) * enter.stagger;
}

/**
 * Section reveals on the marketing site: calmer and longer than in-app entry.
 * 700 ms strong ease-out, 14 px rise, 80 ms stagger capped at 6, once only.
 */
export const reveal = {
  rise: 14,
  stagger: 0.08,
  maxStagger: 6,
  transition: { duration: 0.7, ease: ease.out } satisfies Transition,
};

export function revealDelay(index: number): number {
  return Math.min(index, reveal.maxStagger) * reveal.stagger;
}

/** useInView options for every reveal. */
export const inViewOptions = { once: true, margin: '-10% 0px' } as const;
