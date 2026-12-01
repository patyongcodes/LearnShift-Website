import { CaretLeft, CaretRight, Pause, Play } from '@phosphor-icons/react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { BrowserFrame } from '../components/BrowserFrame/BrowserFrame';
import { usePageTitle } from '../components/PageKit/PageKit';
import { Paty } from '../components/Paty/Paty';
import { PhoneFrame } from '../components/PhoneFrame/PhoneFrame';
import copy from '../content/why';
import { usePick } from '../i18n/useT';
import { BreakScreen } from '../mockups/BreakScreen';
import { GuardianHome } from '../mockups/GuardianHome';
import { ModuleStudyScreen } from '../mockups/ModuleStudyScreen';
import { SkillsGraphScreen } from '../mockups/SkillsGraphScreen';
import { StudentHome } from '../mockups/StudentHome';
import { TutorScreen } from '../mockups/TutorScreen';
import { IslaProgressScreen, ScrollNudgeScreen } from '../mockups/WalkthroughScreens';
import { ease, inViewOptions } from '../motion/tokens';
import { useLenis } from '../motion/useSmoothScroll';
import './WhyLearnShift.css';

const CROSSFADE = { duration: 0.7, ease: ease.out };

/**
 * /why-learnshift — Six-slide investor pitch deck.
 * English only. Keyboard-navigable (ArrowDown/ArrowUp/PageDown/PageUp).
 */
export default function WhyLearnShift() {
  const c = usePick(copy);
  usePageTitle(c.meta);
  const reduced = useReducedMotion() ?? false;
  const lenis = useLenis();
  const slideRefs = useRef<(HTMLElement | null)[]>([]);

  // Keyboard slide navigation without trapping focus or breaking normal scroll
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const dir =
        e.key === 'ArrowDown' || e.key === 'PageDown'
          ? 1
          : e.key === 'ArrowUp' || e.key === 'PageUp'
            ? -1
            : 0;
      if (!dir) return;

      const els = slideRefs.current.filter((el): el is HTMLElement => Boolean(el));
      if (!els.length) return;
      const mid = window.innerHeight * 0.45;
      let current = 0;
      let best = Infinity;
      els.forEach((el, idx) => {
        const d = Math.abs(el.getBoundingClientRect().top + el.offsetHeight * 0.35 - mid);
        if (d < best) {
          best = d;
          current = idx;
        }
      });
      const next = Math.max(0, Math.min(els.length - 1, current + dir));
      if (next === current) return;
      e.preventDefault();
      const target = els[next];
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { offset: -84 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lenis, reduced]);

  // Slide 02 persona switcher
  const [personaIdx, setPersonaIdx] = useState(0);
  const activePersona = c.slides[1]?.personas?.[personaIdx];

  // Slide 03 solution build stepper
  const [solIdx, setSolIdx] = useState(0);
  const solRef = useRef<HTMLDivElement>(null);
  const solInView = useInView(solRef, { once: true, margin: '-15% 0px' });
  useEffect(() => {
    if (reduced || !solInView) return;
    const id = window.setInterval(() => setSolIdx((i) => (i + 1) % 4), 3200);
    return () => window.clearInterval(id);
  }, [reduced, solInView]);

  // Slide 05 seamless marquee state (pauses on offscreen, hover, focus, or toggle)
  const s5Ref = useRef<HTMLDivElement>(null);
  const s5InView = useInView(s5Ref, { amount: 0.05 });
  const [s5Paused, setS5Paused] = useState(false);
  const [s5Nudge, setS5Nudge] = useState(0);
  const nudgeStep = (dir: -1 | 1) => {
    setS5Nudge((prev) => {
      const next = prev + dir * 234;
      // Keep nudge bounded within one item-group cycle
      if (next > 468) return 0;
      if (next < -936) return 0;
      return next;
    });
  };

  const s1 = c.slides[0]!;
  const s2 = c.slides[1]!;
  const s3 = c.slides[2]!;
  const s4 = c.slides[3]!;
  const s5 = c.slides[4]!;
  const s6 = c.slides[5]!;

  return (
    <main lang="en" className="deck-stage">
      <h1 className="visually-hidden">{c.pageTitle}</h1>

      <div className="deck-list">
        {/* SLIDE 01: The problem being addressed */}
        <SlideFrame
          index={0}
          num={s1.num}
          title={s1.title}
          tone="cream"
          reduced={reduced}
          refCb={(el) => {
            slideRefs.current[0] = el;
          }}
        >
          <div className="s1-layout">
            <ul className="deck-points" role="list">
              {s1.points!.map((pt, i) => (
                <BuildPoint key={pt} index={i} reduced={reduced}>
                  {pt}
                </BuildPoint>
              ))}
            </ul>
            <div className="s1-visual">
              <div className="s1-feed" aria-hidden="true">
                <span className="deck-illus">Illustrative</span>
                <p className="s1-feed__head">Unbroken feed session</p>
                <div className="s1-feed__bars">
                  {[
                    { m: '1m', w: '24%' },
                    { m: '15m', w: '56%' },
                    { m: '25m', w: '78%' },
                    { m: '45m', w: '100%' },
                  ].map((b, i) => (
                    <div key={b.m} className="s1-feed__row">
                      <span>{b.m}</span>
                      <motion.i
                        initial={reduced ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={inViewOptions}
                        transition={{ duration: 0.7, delay: 0.25 + i * 0.12, ease: ease.out }}
                        style={{ width: b.w }}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <PhoneFrame width={220} label="Simulated social feed with a gentle LearnShift check-in nudge">
                <ScrollNudgeScreen />
              </PhoneFrame>
            </div>
          </div>
        </SlideFrame>

        {/* SLIDE 02: The target users */}
        <SlideFrame
          index={1}
          num={s2.num}
          title={s2.title}
          tone="white"
          reduced={reduced}
          refCb={(el) => {
            slideRefs.current[1] = el;
          }}
        >
          <div className="s2-layout">
            <div className="s2-left">
              <div className="s2-tabs" role="tablist" aria-label="Target user personas">
                {s2.personas!.map((p, i) => {
                  const on = i === personaIdx;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      className={`s2-tab${on ? ' is-on' : ''}`}
                      onClick={() => setPersonaIdx(i)}
                    >
                      {on && !reduced ? (
                        <motion.span layoutId="deck-persona-pill" className="s2-tab__pill" transition={{ duration: 0.35, ease: ease.out }} />
                      ) : on ? (
                        <span className="s2-tab__pill" />
                      ) : null}
                      <span className="s2-tab__txt">{p.label}</span>
                    </button>
                  );
                })}
              </div>

              {activePersona ? (
                <div className="s2-detail" aria-live="polite">
                  <p className="s2-role">{activePersona.role}</p>
                  <dl className="s2-dl">
                    <div>
                      <dt>Struggle</dt>
                      <dd>{activePersona.struggle}</dd>
                    </div>
                    <div>
                      <dt>What LearnShift gives</dt>
                      <dd>{activePersona.gets}</dd>
                    </div>
                    <div>
                      <dt>Privacy boundary</dt>
                      <dd>{activePersona.never}</dd>
                    </div>
                  </dl>
                </div>
              ) : null}
            </div>

            <div className="s2-right">
              <div className="s2-stage">
                <AnimatePresence mode="wait" initial={false}>
                  {personaIdx === 2 ? (
                    <motion.div
                      key="teacher"
                      className="s2-browser"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={CROSSFADE}
                    >
                      <BrowserFrame
                        src="/assets/screenshots/classes.png"
                        alt={activePersona?.caption ?? 'Teacher class dashboard'}
                        width={1366}
                        height={768}
                        className="shot"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={activePersona?.id}
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={CROSSFADE}
                    >
                      <PhoneFrame width={236} label={activePersona?.caption}>
                        {personaIdx === 0 ? <StudentHome /> : <GuardianHome />}
                      </PhoneFrame>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <p className="deck-caption" aria-live="polite">
                {activePersona?.caption}
              </p>
            </div>
          </div>
        </SlideFrame>

        {/* SLIDE 03: The proposed solution */}
        <SlideFrame
          index={2}
          num={s3.num}
          title={s3.title}
          tone="paper"
          reduced={reduced}
          refCb={(el) => {
            slideRefs.current[2] = el;
          }}
        >
          <div ref={solRef} className="s3-layout">
            <div className="s3-left">
              <ul className="deck-points" role="list">
                {s3.points!.map((pt, i) => (
                  <BuildPoint key={pt} index={i} reduced={reduced}>
                    {pt}
                  </BuildPoint>
                ))}
              </ul>
              <div className="s3-steps" role="tablist" aria-label="Solution build steps">
                {s3.steps!.map((st, i) => (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={i === solIdx}
                    className={`s3-step${i === solIdx ? ' is-on' : ''}`}
                    onClick={() => setSolIdx(i)}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
              <p className="deck-caption s3-cap" aria-live="polite">
                {s3.steps![solIdx]?.caption}
              </p>
            </div>

            <div className="s3-right">
              <PhoneFrame width={236} label={s3.steps![solIdx]?.caption}>
                <div className="deck-screen-stack">
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={s3.steps![solIdx]?.id}
                      className="deck-screen-layer"
                      initial={reduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      transition={CROSSFADE}
                    >
                      {solIdx === 0 ? (
                        <ScrollNudgeScreen />
                      ) : solIdx === 1 ? (
                        <BreakScreen />
                      ) : solIdx === 2 ? (
                        <SkillsGraphScreen />
                      ) : (
                        <IslaProgressScreen />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </PhoneFrame>
            </div>
          </div>
        </SlideFrame>

        {/* SLIDE 04: AI integration (DARK SLIDE) */}
        <SlideFrame
          index={3}
          num={s4.num}
          title={s4.title}
          tone="dark"
          reduced={reduced}
          refCb={(el) => {
            slideRefs.current[3] = el;
          }}
        >
          <div className="s4-layout">
            {/* Inline SVG pipeline diagram drawing step by step */}
            <div className="s4-pipe" aria-label="AI and code verification pipeline">
              <svg viewBox="0 0 860 88" className="s4-pipe__svg" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <motion.line
                    key={i}
                    x1={148 + i * 174}
                    y1={44}
                    x2={182 + i * 174}
                    y2={44}
                    stroke="#f4b05e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={reduced ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={inViewOptions}
                    transition={{ duration: 0.45, delay: 0.35 + i * 0.14, ease: ease.out }}
                  />
                ))}
                {s4.pipeline!.map((node, i) => {
                  const x = 10 + i * 174;
                  const isCheck = i === 2 || i === 3;
                  return (
                    <g key={node}>
                      <rect
                        x={x}
                        y={16}
                        width={138}
                        height={56}
                        rx={14}
                        fill={isCheck ? 'rgba(20, 107, 80, 0.28)' : 'rgba(255, 255, 255, 0.06)'}
                        stroke={isCheck ? '#34d399' : 'rgba(255, 255, 255, 0.22)'}
                        strokeWidth="1.5"
                      />
                      <text x={x + 69} y={48} textAnchor="middle" fill="#f4f5f9" fontSize="12" fontWeight="700">
                        {node}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="s4-bottom">
              <div className="s4-copy">
                <ul className="deck-points" role="list">
                  {s4.points!.map((pt, i) => (
                    <BuildPoint key={pt} index={i} reduced={reduced}>
                      {pt}
                    </BuildPoint>
                  ))}
                </ul>
                <div className="s4-guards">
                  <p className="s4-guards__h">Guardrails</p>
                  <ul role="list">
                    {s4.guardrails!.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="s4-phone">
                <PhoneFrame width={224} label={s4.caption}>
                  <TutorScreen />
                </PhoneFrame>
              </div>
            </div>
          </div>
        </SlideFrame>

        {/* SLIDE 05: Key features (continuous seamless CSS marquee) */}
        <SlideFrame
          index={4}
          num={s5.num}
          title={s5.title}
          tone="white"
          reduced={reduced}
          refCb={(el) => {
            slideRefs.current[4] = el;
          }}
        >
          <div
            ref={s5Ref}
            className={`s5-marquee${s5Paused ? ' is-paused' : ''}${!s5InView ? ' is-offscreen' : ''}`}
          >
            <div className="s5-controls">
              <button
                type="button"
                className="s5-ctrl"
                aria-label="Previous feature"
                onClick={() => nudgeStep(1)}
              >
                <CaretLeft size={16} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="s5-ctrl"
                aria-label={s5Paused ? 'Play feature loop' : 'Pause feature loop'}
                aria-pressed={s5Paused}
                onClick={() => setS5Paused((p) => !p)}
              >
                {s5Paused ? <Play size={15} weight="fill" aria-hidden="true" /> : <Pause size={15} weight="fill" aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="s5-ctrl"
                aria-label="Next feature"
                onClick={() => nudgeStep(-1)}
              >
                <CaretRight size={16} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="s5-viewport">
              <div className="s5-nudge" style={reduced ? undefined : { transform: `translate3d(${s5Nudge}px, 0, 0)` }}>
                <div className="s5-track">
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={copyIdx}
                      className={`s5-group${copyIdx === 1 ? ' s5-group--clone' : ''}`}
                      aria-hidden={copyIdx === 1 ? true : undefined}
                    >
                      {s5.features!.map((f) => (
                        <figure key={`${copyIdx}-${f.id}`} className={`s5-item${f.id === 'teacher' ? ' s5-item--wide' : ''}`}>
                          <div className="s5-media">
                            {f.id === 'teacher' ? (
                              <BrowserFrame
                                src="/assets/screenshots/classes.png"
                                alt={copyIdx === 0 ? f.label : ''}
                                width={1366}
                                height={768}
                                className="shot"
                              />
                            ) : (
                              <PhoneFrame width={192} label={copyIdx === 0 ? f.label : undefined}>
                                {f.id === 'break' ? (
                                  <BreakScreen />
                                ) : f.id === 'skills' ? (
                                  <SkillsGraphScreen />
                                ) : f.id === 'tutor' ? (
                                  <TutorScreen />
                                ) : f.id === 'module' ? (
                                  <ModuleStudyScreen />
                                ) : f.id === 'isla' ? (
                                  <IslaProgressScreen />
                                ) : (
                                  <GuardianHome />
                                )}
                              </PhoneFrame>
                            )}
                          </div>
                          <figcaption className="s5-cap">
                            <strong>{f.label}</strong>
                            <span>{f.line}</span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SlideFrame>

        {/* SLIDE 06: Technical implementation */}
        <SlideFrame
          index={5}
          num={s6.num}
          title={s6.title}
          tone="cream"
          reduced={reduced}
          refCb={(el) => {
            slideRefs.current[5] = el;
          }}
        >
          <div className="s6-layout">
            <div className="s6-diag" aria-label="LearnShift technical architecture diagram">
              <svg viewBox="0 0 340 420" className="s6-svg" role="img" aria-label="Expo app and native monitors connected to Supabase Postgres RLS and Edge Functions">
                {/* Connecting lines */}
                {[
                  { x1: 170, y1: 88, x2: 170, y2: 152, d: 0.2 },
                  { x1: 170, y1: 238, x2: 170, y2: 302, d: 0.4 },
                ].map((l, i) => (
                  <motion.line
                    key={i}
                    x1={l.x1}
                    y1={l.y1}
                    x2={l.x2}
                    y2={l.y2}
                    stroke="var(--accent)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={reduced ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={inViewOptions}
                    transition={{ duration: 0.55, delay: l.d, ease: ease.out }}
                  />
                ))}

                {[
                  { y: 12, k: 'CLIENT + OFFLINE', t: 'Expo / RN + Kotlin Monitor', s: '3,000 Qs · Partial iOS Screen Time' },
                  { y: 152, k: 'SUPABASE DATA + RLS', t: 'Postgres (18 migrations) + Realtime', s: '59 README / 143 test assertions' },
                  { y: 302, k: 'EDGE FUNCTIONS + PUSH', t: 'Gemini Tutor · Ingest · Notify', s: 'Manila UTC+8 · Expo Push' },
                ].map((n, i) => (
                  <motion.g
                    key={n.t}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={inViewOptions}
                    transition={{ duration: 0.5, delay: i * 0.15, ease: ease.out }}
                  >
                    <rect x={12} y={n.y} width={316} height={82} rx={18} className="s6-node" />
                    <text x={30} y={n.y + 24} className="s6-node__k">
                      {n.k}
                    </text>
                    <text x={30} y={n.y + 46} className="s6-node__t">
                      {n.t}
                    </text>
                    <text x={30} y={n.y + 66} className="s6-node__s">
                      {n.s}
                    </text>
                  </motion.g>
                ))}
              </svg>
            </div>

            <dl className="s6-dl">
              {s6.specs!.map((sp) => (
                <div key={sp.term} className="s6-dl__row">
                  <dt>{sp.term}</dt>
                  <dd>{sp.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </SlideFrame>
      </div>
    </main>
  );
}

function SlideFrame({
  index,
  num,
  title,
  tone,
  reduced,
  refCb,
  children,
}: {
  index: number;
  num: string;
  title: string;
  tone: 'cream' | 'white' | 'paper' | 'dark';
  reduced: boolean;
  refCb: (el: HTMLElement | null) => void;
  children: ReactNode;
}) {
  return (
    <motion.section
      ref={refCb}
      className={`slide slide--${tone}`}
      aria-labelledby={`slide-h-${index}`}
      initial={reduced ? false : { opacity: 0, scale: 0.98, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={inViewOptions}
      transition={{ duration: 0.7, ease: ease.out }}
    >
      <header className="slide__head">
        <div className="slide__brand">
          <Paty size={26} pose="still" className="slide__paty" />
          <span>LearnShift</span>
        </div>
        <h2 id={`slide-h-${index}`} className="slide__title">
          {title}
        </h2>
        <motion.span
          className="slide__rule"
          aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={inViewOptions}
          transition={{ duration: 0.65, delay: 0.12, ease: ease.out }}
        />
      </header>

      <div className="slide__body">{children}</div>

      <footer className="slide__foot">
        <span>LearnShift</span>
        <span>{num}</span>
      </footer>
    </motion.section>
  );
}

function BuildPoint({ index, reduced, children }: { index: number; reduced: boolean; children: ReactNode }) {
  return (
    <motion.li
      className="deck-point"
      initial={reduced ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewOptions}
      transition={{ duration: 0.7, delay: 0.18 + index * 0.1, ease: ease.out }}
    >
      <span className="deck-point__n" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span>{children}</span>
    </motion.li>
  );
}
