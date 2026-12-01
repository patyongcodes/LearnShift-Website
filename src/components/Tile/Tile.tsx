import type { ReactNode } from 'react';

import './Tile.css';

type Props = {
  children: ReactNode;
  /** paper: warm feature tile (#EDEBE6 Day, #232845 Night). inset: recessed. accent: tint. */
  tone?: 'paper' | 'inset' | 'accent' | 'card';
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li';
};

/** Bento tile (radius 24). */
export function Tile({ children, tone = 'paper', className, as: Tag = 'div' }: Props) {
  return <Tag className={`tile tile--${tone}${className ? ` ${className}` : ''}`}>{children}</Tag>;
}
