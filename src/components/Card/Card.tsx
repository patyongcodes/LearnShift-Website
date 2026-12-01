import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { pressable } from '../../motion/PressableScale';
import './Card.css';

const MotionLink = motion.create(Link);

type Props = {
  children: ReactNode;
  className?: string;
  /** Makes the whole card a link: lifts 2 px on hover, presses to 0.98. */
  to?: string;
  'aria-label'?: string;
};

/** White rounded card (radius 28) with the soft layered shadow. */
export function Card({ children, className, to, ...rest }: Props) {
  const cls = `card${to ? ' card--link' : ''}${className ? ` ${className}` : ''}`;
  if (to) {
    return (
      <MotionLink to={to} className={cls} aria-label={rest['aria-label']} {...pressable('card', { hoverLift: true })}>
        {children}
      </MotionLink>
    );
  }
  return <div className={cls}>{children}</div>;
}
