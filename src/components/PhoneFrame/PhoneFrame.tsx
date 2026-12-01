import type { CSSProperties, ReactNode } from 'react';

import './PhoneFrame.css';

type Props = {
  children: ReactNode;
  /** Max width in px; the frame shrinks to fit narrower containers. */
  width?: number;
  label?: string;
  className?: string;
  style?: CSSProperties;
  /**
   * Replaces the plain dynamic island, e.g. with an expanding live activity.
   * Render it inside the island's coordinate box (centered at the top).
   */
  island?: ReactNode;
};

/**
 * The one phone used everywhere on the site: a rounded frame with a dynamic
 * island and side buttons. Only the size (width) and screen content differ
 * between uses. A wrapper is the size container, so the bezel (3.2cqw) and
 * screen content (em off 4.6cqw) scale with the phone itself.
 */
export function PhoneFrame({ children, width = 300, label, className, style, island }: Props) {
  return (
    <div
      className={`phone-wrap${className ? ` ${className}` : ''}`}
      style={{ '--phone-w': `${width}px`, ...style } as CSSProperties}
    >
      <div className="phone" role={label ? 'img' : undefined} aria-label={label}>
        <div className="phone__screen">
          {children}
          <div className="phone__island" aria-hidden="true">
            {island ?? <span className="phone__island-pill" />}
          </div>
        </div>
        <span className="phone__btn phone__btn--power" aria-hidden="true" />
        <span className="phone__btn phone__btn--vol" aria-hidden="true" />
      </div>
    </div>
  );
}
