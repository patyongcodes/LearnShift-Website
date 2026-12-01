/**
 * Scroll-synced sticky PhoneFrame (or BrowserFrame) explorer.
 * - Desktop: sticky phone stage on one side, clickable/scrollable steps on the other.
 * - Mobile (<= 900px): sticky compact phone above the steps, swapping as steps enter view.
 * - Motion: 700ms ease-out crossfade on top of each other (zero layout shift),
 *   optional callout labels with thin leader lines fading in after the screen settles.
 * - Accessibility: aria-live caption, keyboard-clickable steps, full text parity.
 * - Reduced motion: simple stacked list with a static phone per step, no crossfade.
 */
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

import { ease } from '../../motion/tokens';
import { useLenis } from '../../motion/useSmoothScroll';
import { PhoneFrame } from '../PhoneFrame/PhoneFrame';
import './ScrollExplorer.css';

export type Callout = {
  label: string;
  /** Which side of the phone the label sits on (desktop). */
  side: 'left' | 'right';
  /** Vertical position along the phone (e.g. '28%', '64%'). */
  top: string;
};

export type ExplorerStep = {
  id: string;
  title: string;
  body: string;
  /** Short accessible caption announced via aria-live when this screen is active. */
  caption: string;
  /** Optional platform badge (e.g. 'Android only'). */
  badge?: string;
  /** Screen rendered inside PhoneFrame (unless `kind === 'browser'`). */
  screen: ReactNode;
  /** Default is 'phone'; use 'browser' for desktop Teacher screenshots. */
  kind?: 'phone' | 'browser';
  /** Optional callout labels with thin leader lines pointing to key parts of the screen. */
  callouts?: Callout[];
};

const CROSSFADE = { duration: 0.7, ease: ease.out };
const CALLOUT_IN = { duration: 0.45, delay: 0.42, ease: ease.out };

export function ScrollExplorer({
  steps,
  numbered = false,
  phoneFirst = false,
  ariaLabel,
}: {
  steps: ExplorerStep[];
  numbered?: boolean;
  /** On desktop, put the sticky phone on the left instead of the right. */
  phoneFirst?: boolean;
  ariaLabel: string;
}) {
  const reduced = useReducedMotion() ?? false;
  const lenis = useLenis();
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const lockUntil = useRef(0);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start center', 'end center'],
  });

  const syncFromScroll = useCallback(() => {
    if (reduced || Date.now() < lockUntil.current) return;
    const anchor = window.innerWidth <= 900 ? window.innerHeight * 0.56 : window.innerHeight * 0.44;
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < steps.length; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height * 0.35;
      const dist = Math.abs(mid - anchor);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    setActive(best);
  }, [reduced, steps.length]);

  useMotionValueEvent(scrollYProgress, 'change', syncFromScroll);

  useEffect(() => {
    if (reduced) return;
    const onResize = () => syncFromScroll();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [reduced, syncFromScroll]);

  const jumpTo = (index: number) => {
    setActive(index);
    lockUntil.current = Date.now() + 700;
    const el = itemRefs.current[index];
    if (!el) return;
    const offset = window.innerWidth <= 900 ? -360 : -180;
    if (lenis) lenis.scrollTo(el, { offset });
    else el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  /* ---- Reduced motion: stacked static list, no crossfade, no scroll sync ---- */
  if (reduced) {
    return (
      <ol className="exp-static" role="list" aria-label={ariaLabel}>
        {steps.map((s, i) => (
          <li key={s.id} className="exp-static__item">
            <div className="exp-static__media">
              {s.kind === 'browser' ? (
                <div className="exp-stage__browser">{s.screen}</div>
              ) : (
                <PhoneFrame width={260} label={s.caption}>
                  {s.screen}
                </PhoneFrame>
              )}
              <p className="exp-caption">{s.caption}</p>
            </div>
            <div className="exp-static__copy">
              <div className="exp-step__meta">
                {numbered ? <span className="exp-step__num">{i + 1}</span> : null}
                {s.badge ? <span className="exp-step__badge">{s.badge}</span> : null}
              </div>
              <h3 className="fg__title">{s.title}</h3>
              <p className="fg__body">{s.body}</p>
              {s.callouts && s.callouts.length > 0 ? (
                <ul className="exp-pills" role="list">
                  {s.callouts.map((c) => (
                    <li key={c.label}>{c.label}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  const current = steps[active] ?? steps[0];
  if (!current) return null;

  return (
    <div ref={rootRef} className={`exp${phoneFirst ? ' exp--phone-first' : ''}`} aria-label={ariaLabel}>
      {/* Sticky visual stage */}
      <div className="exp-stage-col">
        <div className="exp-stage">
          <div className="exp-stage__wrap">
            {current.kind === 'browser' ? (
              <div className="exp-stage__slot exp-stage__slot--browser">
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={current.id}
                    className="exp-stage__layer exp-stage__layer--browser"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={CROSSFADE}
                  >
                    {current.screen}
                  </motion.div>
                </AnimatePresence>
              </div>
            ) : (
              <div className="exp-stage__phone-box">
                <PhoneFrame width={290} label={current.caption} className="exp-phone">
                  <div className="exp-screen-stack">
                    <AnimatePresence mode="sync" initial={false}>
                      <motion.div
                        key={current.id}
                        className="exp-screen-layer"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={CROSSFADE}
                      >
                        {current.screen}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </PhoneFrame>

                {/* Desktop leader-line callouts (fade in after screen settles) */}
                {current.callouts && current.callouts.length > 0 ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${current.id}-callouts`}
                      className="exp-callouts"
                      aria-hidden="true"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      transition={CALLOUT_IN}
                    >
                      {current.callouts.map((c) => (
                        <div
                          key={c.label}
                          className={`exp-callout exp-callout--${c.side}`}
                          style={{ top: c.top }}
                        >
                          <span className="exp-callout__dot" />
                          <span className="exp-callout__line" />
                          <span className="exp-callout__tag">{c.label}</span>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                ) : null}
              </div>
            )}
          </div>

          {/* Mobile/tablet callout pills (never clip at 390px) */}
          {current.callouts && current.callouts.length > 0 ? (
            <ul className="exp-pills exp-pills--compact" role="list" aria-hidden="true">
              {current.callouts.map((c) => (
                <li key={c.label}>{c.label}</li>
              ))}
            </ul>
          ) : null}

          <p className="exp-caption" aria-live="polite" aria-atomic="true">
            {current.caption}
          </p>
        </div>
      </div>

      {/* Scrollable / clickable steps column */}
      <ol className="exp-steps" role="list">
        {steps.map((s, i) => {
          const isOn = i === active;
          return (
            <li
              key={s.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className={`exp-step${isOn ? ' is-on' : ''}`}
            >
              <button
                type="button"
                className="exp-step__btn"
                aria-current={isOn ? 'step' : undefined}
                onClick={() => jumpTo(i)}
              >
                <div className="exp-step__meta">
                  {numbered ? <span className="exp-step__num">{i + 1}</span> : <span className="exp-step__idx">{String(i + 1).padStart(2, '0')}</span>}
                  {s.badge ? <span className="exp-step__badge">{s.badge}</span> : null}
                </div>
                <h3 className="exp-step__title">{s.title}</h3>
                <p className="exp-step__body">{s.body}</p>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
