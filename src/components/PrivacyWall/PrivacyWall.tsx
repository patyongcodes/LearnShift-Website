import { ChalkboardTeacher, Check, LockSimple, UsersThree } from '@phosphor-icons/react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

import type { Strings } from '../../i18n/en';
import { useT } from '../../i18n/useT';
import { ease, inViewOptions } from '../../motion/tokens';
import './PrivacyWall.css';

export type WallRowKey = keyof Strings['wall']['rows'];
export type WallRow = { key: WallRowKey; guardian: boolean; teacher: boolean };

/** What each role can see. Mirrors the RLS split described in the app's CLAUDE.md. */
export const WALL_ROWS: WallRow[] = [
  { key: 'minutes', guardian: true, teacher: false },
  { key: 'bedtime', guardian: true, teacher: false },
  { key: 'friends', guardian: true, teacher: false },
  { key: 'profile', guardian: true, teacher: false },
  { key: 'mastery', guardian: false, teacher: true },
  { key: 'answers', guardian: false, teacher: true },
  { key: 'messages', guardian: false, teacher: false },
];

type Props = { rows?: WallRow[] };

/**
 * Three columns: Guardian | the student's data | Teacher. When in view, a
 * rail draws down each side and branch lines draw toward each data row:
 * solid with a check where that role can see it, stopped at a wall with a
 * lock where it never can. Lines use SVG pathLength.
 */
export function PrivacyWall({ rows = WALL_ROWS }: Props) {
  const { t } = useT();
  const w = t.wall;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <div ref={ref} className="wall">
      <div className="wall__heads" aria-hidden="true">
        <span className="wall__role wall__role--left">
          <span className="wall__role-icon" style={{ background: 'var(--role-insights)' }}>
            <UsersThree size={18} weight="bold" />
          </span>
          <span className="wall__role-name">{w.guardian}</span>
        </span>
        <span className="wall__center-head t-overline">{w.student}</span>
        <span className="wall__role wall__role--right">
          <span className="wall__role-name">{w.teacher}</span>
          <span className="wall__role-icon" style={{ background: 'var(--role-learn)' }}>
            <ChalkboardTeacher size={18} weight="bold" />
          </span>
        </span>
      </div>

      <div className="wall__body">
        <motion.span
          className="wall__rail wall__rail--left"
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : undefined}
          transition={{ duration: 0.6, ease: ease.out }}
        />
        <motion.span
          className="wall__rail wall__rail--right"
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : undefined}
          transition={{ duration: 0.6, ease: ease.out }}
        />
        <ul role="list" className="wall__rows">
          {rows.map((r, i) => {
            const label = w.rows[r.key];
            const delay = 0.25 + Math.min(i, 6) * 0.08;
            return (
              <li key={r.key} className="wall__row">
                <Branch side="left" allowed={r.guardian} inView={inView} delay={delay} />
                <span className="wall__item">{label}</span>
                <Branch side="right" allowed={r.teacher} inView={inView} delay={delay + 0.04} />
                <span className="visually-hidden">
                  {r.guardian ? w.srAllowed(w.guardian, label) : w.srBlocked(w.guardian, label)}{' '}
                  {r.teacher ? w.srAllowed(w.teacher, label) : w.srBlocked(w.teacher, label)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="wall__legend" aria-hidden="true">
        <span>
          <i className="wall__mark wall__mark--ok">
            <Check size={12} weight="bold" />
          </i>
          {t.common.canSee}
        </span>
        <span>
          <i className="wall__mark wall__mark--no">
            <LockSimple size={12} weight="bold" />
          </i>
          {t.common.neverSees}
        </span>
      </div>
    </div>
  );
}

function Branch({ side, allowed, inView, delay }: { side: 'left' | 'right'; allowed: boolean; inView: boolean; delay: number }) {
  // Drawn left→right in a 100×20 box; the right side is mirrored with CSS.
  const d = allowed ? 'M 0 10 L 100 10' : 'M 0 10 L 52 10';
  return (
    <span className={`wall__branch wall__branch--${side}${allowed ? ' is-ok' : ' is-no'}`} aria-hidden="true">
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="wall__svg">
        <motion.path
          d={d}
          className="wall__line"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : undefined}
          transition={{ duration: 0.5, ease: ease.out, delay }}
        />
      </svg>
      <motion.i
        className={`wall__mark ${allowed ? 'wall__mark--ok' : 'wall__mark--no'}`}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={inView ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.28, ease: ease.out, delay: delay + 0.4 }}
      >
        {allowed ? <Check size={12} weight="bold" /> : <LockSimple size={12} weight="bold" />}
      </motion.i>
    </span>
  );
}
