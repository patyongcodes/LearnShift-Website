import type { TargetAndTransition } from 'motion/react';

import { pressIn, pressScale, spring } from './tokens';

export type PressKind = keyof typeof pressScale;

/**
 * Press feedback props for any motion element: scale in over 110 ms with a
 * strong ease-out, release on a critically damped spring. Cards also lift
 * 2 px on hover; motion only fires hover for real pointers, never touch.
 *
 *   <motion.a {...pressable('button')} />
 */
export function pressable(kind: PressKind, opts: { hoverLift?: boolean } = {}) {
  const whileTap: TargetAndTransition = { scale: pressScale[kind], transition: pressIn };
  const whileHover: TargetAndTransition | undefined = opts.hoverLift ? { y: -2 } : undefined;
  return { whileTap, whileHover, transition: spring.release };
}
