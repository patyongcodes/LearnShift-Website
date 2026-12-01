import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { pressable } from '../../motion/PressableScale';
import './Button.css';

const MotionLink = motion.create(Link);

type Common = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'lg';
  icon?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
  'aria-label'?: string;
};

type Props =
  | (Common & { to: string; href?: never; onClick?: never })
  | (Common & { href: string; download?: boolean; to?: never; onClick?: never })
  | (Common & { onClick: () => void; to?: never; href?: never; 'aria-expanded'?: boolean });

/** Pill button. Renders a router Link, an anchor or a button from its props. */
export function Button(props: Props) {
  const { children, variant = 'primary', size = 'md', icon, iconRight, className } = props;
  const cls = `btn btn--${variant} btn--${size}${className ? ` ${className}` : ''}`;
  const inner = (
    <>
      {icon ? <span className="btn__icon" aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
      {iconRight ? <span className="btn__icon" aria-hidden="true">{iconRight}</span> : null}
    </>
  );
  const press = pressable('button');

  if ('to' in props && props.to !== undefined) {
    return (
      <MotionLink to={props.to} className={cls} aria-label={props['aria-label']} {...press}>
        {inner}
      </MotionLink>
    );
  }
  if ('href' in props && props.href !== undefined) {
    const external = /^https?:/.test(props.href);
    return (
      <motion.a
        href={props.href}
        className={cls}
        aria-label={props['aria-label']}
        download={props.download || undefined}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...press}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button
      type="button"
      className={cls}
      onClick={props.onClick}
      aria-label={props['aria-label']}
      aria-expanded={'aria-expanded' in props ? props['aria-expanded'] : undefined}
      {...press}
    >
      {inner}
    </motion.button>
  );
}
