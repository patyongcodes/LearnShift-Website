import { motion, useInView } from 'motion/react';
import { useRef, type ReactNode } from 'react';

import { inViewOptions, reveal, revealDelay } from './tokens';

type Tag = 'div' | 'section' | 'li' | 'article' | 'header' | 'p' | 'h2' | 'figure';

type Props = {
  children: ReactNode;
  /** Position in a group: 80 ms stagger, capped at 6. */
  index?: number;
  as?: Tag;
  className?: string;
  id?: string;
};

/**
 * Scroll reveal: 700 ms fade + 14 px rise (strong ease-out), once, when 10%
 * inside the viewport. Calm, never bouncy.
 * Under reduced motion MotionConfig drops the rise and keeps the fade.
 */
export function Reveal({ children, index = 0, as = 'div', className, id }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      id={id}
      className={className}
      initial={{ opacity: 0, y: reveal.rise }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ ...reveal.transition, delay: revealDelay(index) }}
    >
      {children}
    </Component>
  );
}
