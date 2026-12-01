import type { ReactNode } from 'react';

import { Reveal } from '../../motion/Reveal';
import './Section.css';

type Props = {
  id?: string;
  overline?: string;
  title?: string;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** Center the header block. */
  center?: boolean;
  /** Pass a heading level when the page outline needs it. */
  level?: 1 | 2;
};

/** Page section: max 1200 px, 96 / 64 px vertical padding, optional header. */
export function Section({ id, overline, title, intro, children, className, center, level = 2 }: Props) {
  const headingId = id ? `${id}-title` : undefined;
  const H = level === 1 ? 'h1' : 'h2';
  return (
    <section id={id} className={`section${className ? ` ${className}` : ''}`} aria-labelledby={title ? headingId : undefined}>
      <div className="container">
        {title ? (
          <Reveal className={`section__head${center ? ' section__head--center' : ''}`}>
            {overline ? <p className="t-overline section__overline">{overline}</p> : null}
            <H id={headingId} className="t-large-title section__title">
              {title}
            </H>
            {intro ? <div className="t-lead section__intro">{intro}</div> : null}
          </Reveal>
        ) : null}
        {children}
      </div>
    </section>
  );
}
