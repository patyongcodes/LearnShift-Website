import type { ReactNode } from 'react';

import './Chip.css';

type Props = {
  children: ReactNode;
  icon?: ReactNode;
  tone?: 'card' | 'accent' | 'inset';
  className?: string;
};

/** Small static pill: trust chips, tags, overlines. */
export function Chip({ children, icon, tone = 'card', className }: Props) {
  return (
    <span className={`chip chip--${tone}${className ? ` ${className}` : ''}`}>
      {icon ? <span className="chip__icon" aria-hidden="true">{icon}</span> : null}
      {children}
    </span>
  );
}

type IconChipProps = { children: ReactNode; color: string; size?: number };

/** Rounded square icon chip in a role color (icons only, never text). */
export function IconChip({ children, color, size = 40 }: IconChipProps) {
  return (
    <span
      className="icon-chip"
      aria-hidden="true"
      style={{ '--chip-color': color, width: size, height: size } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
