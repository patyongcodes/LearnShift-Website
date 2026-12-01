import { ArrowRight, Check, DownloadSimple } from '@phosphor-icons/react';
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';

import { Button } from '../../components/Button/Button';
import { Chip } from '../../components/Chip/Chip';
import { Paty } from '../../components/Paty/Paty';
import { PhoneFrame } from '../../components/PhoneFrame/PhoneFrame';
import { links } from '../../config/links';
import { useT } from '../../i18n/useT';
import { StudentHome } from '../../mockups/StudentHome';
import { ease, spring } from '../../motion/tokens';

export function Hero() {
  const { t, lang } = useT();
  const h = t.home.hero;
  const words = h.headline.split(' ');
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  // As the hero scrolls away, the phone's Home screen scrolls too, like the real app.
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const screenY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['0%', '-34%']);

  return (
    <section ref={section} className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.p
            className="hero__overline t-overline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.28, ease: ease.out }}
          >
            {h.overline}
          </motion.p>
          {/* key on lang so the words rise again after a language switch */}
          <h1 id="hero-title" className="hero__title" key={lang}>
            {words.map((w, i) => (
              <motion.span
                key={`${w}-${i}`}
                className="hero__word"
                initial={{ opacity: 0, y: '0.35em' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: ease.out, delay: 0.06 + i * 0.07 }}
              >
                {w}
                {i < words.length - 1 ? ' ' : ''}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="t-lead hero__sub"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: ease.out, delay: 0.3 }}
          >
            {h.sub}
          </motion.p>
          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: ease.out, delay: 0.36 }}
          >
            <Button href={links.androidApk} size="lg" icon={<DownloadSimple size={20} weight="bold" />}>
              {t.common.downloadAndroid}
            </Button>
            <Button to="/how-it-works" size="lg" variant="secondary" iconRight={<ArrowRight size={20} weight="bold" />}>
              {h.ctaSecondary}
            </Button>
          </motion.div>
          <motion.ul
            role="list"
            className="hero__chips"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.28, ease: ease.out, delay: 0.44 }}
          >
            {h.chips.map((c) => (
              <li key={c}>
                <Chip icon={<Check size={16} weight="bold" />}>{c}</Chip>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="hero__stage">
          <div className="hero__backdrop" aria-hidden="true" />
          <motion.div
            className="hero__phone"
            initial={{ opacity: 0, y: 56 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring.morph, delay: 0.12 }}
          >
            <PhoneFrame width={300} label={t.common.todoScreen}>
              <StudentHome scrollY={screenY} />
            </PhoneFrame>
          </motion.div>
          <motion.div
            className="hero__ring"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring.ui, delay: 0.55 }}
          >
            <BreakRing />
          </motion.div>
          <div className="hero__paty">
            <Paty size={150} pose="idle" label={t.common.paty} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** "45s" ring: counts down once on load (sped up, about 4 s), then shows a check. */
function BreakRing() {
  const { t } = useT();
  const reduced = useReducedMotion();
  const secs = useMotionValue(45);
  const shown = useTransform(secs, (v) => `${Math.ceil(v)}`);
  const length = useTransform(secs, [0, 45], [0, 1]);
  const done = useTransform(secs, [0.4, 0], [0, 1]);
  const counting = useTransform(done, (d) => 1 - d);

  useEffect(() => {
    if (reduced) return;
    const c = animate(secs, 0, { duration: 4, ease: 'linear', delay: 1.1 });
    return () => c.stop();
  }, [reduced, secs]);

  return (
    <div className="ring" role="img" aria-label={t.home.hero.ringLabel}>
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <circle cx="32" cy="32" r="26" className="ring__track" />
        <motion.circle
          cx="32"
          cy="32"
          r="26"
          className="ring__fill"
          style={{ pathLength: length, opacity: counting, rotate: -90, transformOrigin: '50% 50%' }}
        />
      </svg>
      <motion.span className="ring__num" style={{ opacity: counting }} aria-hidden="true">
        <motion.span>{shown}</motion.span>
        <small>s</small>
      </motion.span>
      <motion.span className="ring__done" style={{ opacity: done }} aria-hidden="true">
        <Check size={22} weight="bold" />
      </motion.span>
      <span className="ring__caption" aria-hidden="true">
        <motion.span style={{ opacity: counting }}>{t.home.hero.ringCaption}</motion.span>
        <motion.span style={{ opacity: done }} className="ring__caption-done">
          {t.home.hero.ringDone}
        </motion.span>
      </span>
    </div>
  );
}
