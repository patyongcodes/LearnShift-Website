import { ChatCircle, Check, Heart, MusicNotes, ShareFat, Sparkle } from '@phosphor-icons/react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { Paty } from '../../components/Paty/Paty';
import { PhoneFrame } from '../../components/PhoneFrame/PhoneFrame';
import { useT } from '../../i18n/useT';
import { Reveal } from '../../motion/Reveal';
import { ease } from '../../motion/tokens';
import './DoomscrollDemo.css';

/*
 * The shift, told in one phone. Two kinds of motion:
 *  - continuous, scroll-linked: the feed swiping up, the minute counter and
 *    the timeline rail (useScroll + useTransform, no springs, no snapping);
 *  - discrete moments with long eases (700–900 ms): the live activity, the
 *    break card, the answer, the celebration and the return to the feed.
 * Moments play forward or backward as the reader scrolls past a threshold,
 * so nothing ever sits half-scrubbed.
 */

/** Phase thresholds across the sticky track (0..1). */
const PHASES = [0, 0.18, 0.38, 0.54, 0.68, 0.86];
type Phase = 0 | 1 | 2 | 3 | 4 | 5;
/** Which story step each phase belongs to. */
const STEP_OF: Record<Phase, number> = { 0: 0, 1: 1, 2: 2, 3: 2, 4: 3, 5: 3 };

const SLOW = { duration: 0.85, ease: ease.out };
const MID = { duration: 0.7, ease: ease.out };

/** Placeholder "video" posts in another app's feed. Flat tones, no real content. */
const POSTS = [
  { app: 'tiktok', tone: '#2c3a4d', shape: 'a' },
  { app: 'youtube', tone: '#3d2f47', shape: 'b' },
  { app: 'instagram', tone: '#2d4237', shape: 'c' },
  { app: 'mobilelegends', tone: '#4a3631', shape: 'a' },
  { app: 'reddit', tone: '#2a3550', shape: 'b' },
  { app: 'facebook', tone: '#3a3a4f', shape: 'c' },
  { app: 'tiktok', tone: '#2f4044', shape: 'a' },
];

function phaseAt(v: number): Phase {
  let i = 0;
  for (let k = 0; k < PHASES.length; k++) if (v >= (PHASES[k] ?? 1)) i = k;
  return i as Phase;
}

function useIsNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 900px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

export function DoomscrollDemo() {
  const { t } = useT();
  const d = t.home.demo;
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;
  const narrow = useIsNarrow();
  const { scrollYProgress: p } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const [phase, setPhase] = useState<Phase>(0);
  useMotionValueEvent(p, 'change', (v) => setPhase(phaseAt(v)));
  const step = STEP_OF[phase];

  // One scroll-linked minute counter feeds both the feed chip and the live activity.
  const minuteNum = useTransform(p, (v) => `${Math.round(1 + 24 * Math.min(1, Math.max(0, (v - 0.02) / 0.34)))}`);

  return (
    <section className="demo section" aria-labelledby="demo-title">
      <div className="container">
        <Reveal className="section__head">
          <p className="t-overline section__overline">{d.overline}</p>
          <h2 id="demo-title" className="t-large-title">
            {d.title}
          </h2>
        </Reveal>
      </div>

      <div ref={track} className="demo__track">
        <div className="demo__sticky">
          <div className="container demo__grid">
            <div className="demo__story">
              {/* Nodes sit above the line segments and never dim; only the text does. */}
              <ol className="demo__steps" role="list">
                {d.stages.map((s, i) => {
                  const on = i === step;
                  const done = i < step;
                  const last = i === d.stages.length - 1;
                  return (
                    <motion.li
                      key={s.k}
                      className={`demo__step${on ? ' is-on' : ''}${done ? ' is-done' : ''}`}
                      initial={false}
                      animate={{ opacity: narrow && !on ? 0 : 1 }}
                      transition={MID}
                      aria-current={on ? 'step' : undefined}
                    >
                      {last ? null : <span className="demo__seg" aria-hidden="true" />}
                      <span className="demo__dot" aria-hidden="true">
                        {done ? <Check size={14} weight="bold" className="demo__check" /> : <span>{i + 1}</span>}
                      </span>
                      <div className="demo__step-copy">
                        <p className="demo__k">{s.k}</p>
                        <h3 className="demo__title">{s.title}</h3>
                        <p className="demo__body">{s.body}</p>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>

            <div className="demo__phone">
              <PhoneFrame width={320} label={d.phoneLabel} island={<LiveActivity open={phase === 1 || phase === 2} minutes={minuteNum} />}>
                <DemoScreen p={p} phase={phase} reduced={reduced} minutes={minuteNum} />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Dynamic island growing into a LearnShift live activity, then settling back. */
function LiveActivity({ open, minutes }: { open: boolean; minutes: MotionValue<string> }) {
  const { t } = useT();
  const d = t.home.demo;
  return (
    <div className="live">
      <span className="phone__island-pill" />
      <motion.div
        className="live__wide"
        initial={false}
        animate={open ? { opacity: 1, scaleX: 1, scaleY: 1 } : { opacity: 0, scaleX: 0.44, scaleY: 0.8 }}
        transition={SLOW}
      >
        <motion.div
          className="live__content"
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ ...MID, delay: open ? 0.25 : 0 }}
        >
          <span className="live__paty" />
          <span className="live__text">
            <b>{d.liveTitle}</b>
            <small>
              <motion.span>{minutes}</motion.span> {d.liveMin}
            </small>
          </span>
          <span className="live__ring" />
        </motion.div>
      </motion.div>
    </div>
  );
}

function DemoScreen({
  p,
  phase,
  reduced,
  minutes,
}: {
  p: MotionValue<number>;
  phase: Phase;
  reduced: boolean;
  minutes: MotionValue<string>;
}) {
  const { t } = useT();
  const d = t.home.demo;

  // Continuous: the feed swipes up while scrolling, rests under the card, then moves on.
  const feedY = useTransform(
    p,
    [0, 0.38, 0.86, 1],
    reduced ? ['0%', '0%', '0%', '0%'] : ['0%', '-300%', '-300%', '-400%'],
  );

  const cardOpen = phase >= 2 && phase <= 4;
  const answered = phase >= 3;
  const celebrating = phase >= 4;

  return (
    <div className="dm">
      <motion.div className="dm__feed" style={{ y: feedY }}>
        {POSTS.map((post, i) => (
          <Post key={i} {...post} />
        ))}
      </motion.div>

      <div className="dm__chrome" aria-hidden="true">
        <span className="dm__tabs">
          <span>{d.feedTabs[0]}</span>
          <b>{d.feedTabs[1]}</b>
        </span>
        <motion.span
          className={`dm__clock${phase >= 1 && phase < 5 ? ' is-hot' : ''}`}
          initial={false}
          animate={{ opacity: phase === 5 ? 0 : 1 }}
          transition={MID}
        >
          <motion.span>{minutes}</motion.span> {d.minutes}
        </motion.span>
      </div>

      <motion.div
        className="dm__scrim"
        initial={false}
        animate={{ opacity: cardOpen ? 1 : 0 }}
        transition={SLOW}
      />

      <AnimatePresence>
        {cardOpen ? (
          <motion.div
            key="card"
            className="dm__card"
            initial={{ y: '106%' }}
            animate={{ y: 0 }}
            exit={{ y: '106%' }}
            transition={{ duration: 0.9, ease: ease.out }}
          >
            <span className="dm__grab" />
            <div className="dm__stack">
              {/* Question */}
              <motion.div
                className="dm__q"
                initial={false}
                animate={{ opacity: celebrating ? 0 : 1, y: celebrating ? -10 : 0 }}
                transition={MID}
              >
                <div className="dm__q-head">
                  <span className="dm__over">{d.cardLabel}</span>
                  <TimerRing done={answered} />
                </div>
                <span className="dm__gap">{d.rootGap}</span>
                <p className="dm__question">{d.question}</p>
                <div className="dm__opts">
                  {['3/9', '5/6', '3/6'].map((o, i) => {
                    const right = i === 1;
                    return (
                      <motion.span
                        key={o}
                        className="dm__opt"
                        initial={false}
                        animate={{ opacity: answered && !right ? 0.45 : 1 }}
                        transition={MID}
                      >
                        <span className="dm__letter">{'ABC'[i]}</span>
                        {o}
                        {right ? (
                          <motion.span
                            className="dm__opt-right"
                            initial={false}
                            animate={{ opacity: answered ? 1 : 0 }}
                            transition={MID}
                          >
                            <span className="dm__letter">B</span>
                            {o}
                            <Check size={14} weight="bold" className="dm__opt-check" />
                          </motion.span>
                        ) : null}
                      </motion.span>
                    );
                  })}
                </div>
                <span className="dm__skip">{d.skip}</span>
              </motion.div>

              {/* Celebration */}
              <motion.div
                className="dm__win"
                initial={false}
                animate={{ opacity: celebrating ? 1 : 0, y: celebrating ? 0 : 12 }}
                transition={{ ...SLOW, delay: celebrating ? 0.15 : 0 }}
                aria-hidden={!celebrating}
              >
                <div className="dm__burst" aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <motion.i
                      key={i}
                      style={{ rotate: i * 45 }}
                      initial={false}
                      animate={celebrating ? { opacity: [0, 1, 0], scale: [0.4, 1, 1.15] } : { opacity: 0, scale: 0.4 }}
                      transition={{ duration: 1.1, ease: ease.out, delay: celebrating ? 0.3 : 0 }}
                    />
                  ))}
                </div>
                <Paty size={100} pose="cheer" className="dm__paty" />
                <p className="dm__correct">{d.correct}</p>
                <p className="dm__explain">{d.explain}</p>
                <span className="dm__coins">
                  <Sparkle size={14} weight="fill" />
                  {d.coins}
                </span>
                <span className="dm__back">{d.backToFeed}</span>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function TimerRing({ done }: { done: boolean }) {
  return (
    <span className="dm__ring" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" className="ring__track" />
        <motion.circle
          cx="12"
          cy="12"
          r="9"
          className="ring__fill"
          initial={{ pathLength: 1 }}
          animate={{ pathLength: done ? 0.62 : 0.9 }}
          transition={{ duration: 0.9, ease: ease.out }}
          style={{ rotate: -90, transformOrigin: '50% 50%' }}
        />
      </svg>
    </span>
  );
}

function Post({ app, tone, shape }: { app: string; tone: string; shape: string }) {
  return (
    <div className="dm__post" style={{ background: tone }}>
      <div className={`dm__art dm__art--${shape}`} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="dm__side" aria-hidden="true">
        <span>
          <Heart size={20} weight="fill" />
          <small>12k</small>
        </span>
        <span>
          <ChatCircle size={20} weight="fill" />
          <small>384</small>
        </span>
        <span>
          <ShareFat size={20} weight="fill" />
          <small>91</small>
        </span>
      </div>
      <div className="dm__meta" aria-hidden="true">
        <img src={`/assets/apps/${app}.png`} alt="" width={64} height={64} loading="lazy" decoding="async" className="dm__avatar" />
        <div className="dm__lines">
          <span className="dm__line dm__line--w50" />
          <span className="dm__line dm__line--w80" />
          <span className="dm__sound">
            <MusicNotes size={11} weight="fill" />
            <span className="dm__line dm__line--w40" />
          </span>
        </div>
      </div>
      <span className="dm__progress" aria-hidden="true" />
    </div>
  );
}
