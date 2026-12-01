import { motion, useInView, useReducedMotion } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';

import { useT } from '../../i18n/useT';
import { Reveal } from '../../motion/Reveal';
import { ease } from '../../motion/tokens';
import './Steps.css';

/*
 * "How a break works": three steps in a zigzag (left, right, left), joined by
 * a thin hairline that leaves one step's edge, runs down the center and enters
 * the next step's edge. On narrow screens the steps stack left-aligned and the
 * line runs down the left edge between the numerals.
 *
 * First time in view: steps appear 400 ms apart (700 ms strong ease-out, fade
 * + small rise) and each connector draws as the next step arrives. Plays once,
 * everything stays visible. Reduced motion: shown immediately.
 */

const GAP = 0.4;
const NARROW = '(max-width: 900px)';

export function Steps() {
  const { t } = useT();
  const s = t.home.steps;
  const list = useRef<HTMLOListElement>(null);
  const inView = useInView(list, { once: true, margin: '0px 0px -20% 0px' });
  const reduced = useReducedMotion() ?? false;
  const shown = reduced || inView;
  const [paths, setPaths] = useState<string[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  // Measure the steps and build one elbow path per connection.
  useLayoutEffect(() => {
    const ol = list.current;
    if (!ol) return;
    // Layout offsets (not getBoundingClientRect) so the steps' entrance
    // transform never skews the measurement.
    type R = { left: number; top: number; right: number; bottom: number; width: number; height: number };
    const rectOf = (el: HTMLElement, within: HTMLElement): R => {
      let left = 0;
      let top = 0;
      let n: HTMLElement | null = el;
      while (n && n !== within) {
        left += n.offsetLeft;
        top += n.offsetTop;
        n = n.offsetParent as HTMLElement | null;
      }
      return { left, top, right: left + el.offsetWidth, bottom: top + el.offsetHeight, width: el.offsetWidth, height: el.offsetHeight };
    };
    const build = () => {
      const o = { width: ol.offsetWidth, height: ol.offsetHeight };
      const steps = [...ol.querySelectorAll<HTMLElement>('.zz__step')];
      const nums = [...ol.querySelectorAll<HTMLElement>('.zz__num')];
      const narrow = window.matchMedia(NARROW).matches;
      const cx = o.width / 2;
      const r = 12; // corner radius
      const gap = 14; // space between a step edge and the line
      const out: string[] = [];
      for (let i = 0; i < steps.length - 1; i++) {
        const a = rectOf(steps[i]!, ol);
        const b = rectOf(steps[i + 1]!, ol);
        const na = rectOf(nums[i]!, ol);
        const nb = rectOf(nums[i + 1]!, ol);
        if (narrow) {
          // Down the left edge, from just below one numeral to just above the next.
          const x = na.left + na.width / 2;
          out.push(`M ${x} ${na.bottom + gap} L ${x} ${nb.top - gap}`);
          continue;
        }
        const ya = na.top + na.height / 2;
        const yb = nb.top + nb.height / 2;
        const leftToRight = i % 2 === 0;
        const x0 = leftToRight ? a.right + gap : a.left - gap;
        const x1 = leftToRight ? b.left - gap : b.right + gap;
        const d1 = leftToRight ? 1 : -1; // direction toward the center from step a
        out.push(
          [
            `M ${x0} ${ya}`,
            `L ${cx - d1 * r} ${ya}`,
            `Q ${cx} ${ya} ${cx} ${ya + r}`,
            `L ${cx} ${yb - r}`,
            `Q ${cx} ${yb} ${cx + d1 * r} ${yb}`,
            `L ${x1} ${yb}`,
          ].join(' '),
        );
      }
      setBox({ w: o.width, h: o.height });
      setPaths(out);
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(ol);
    // Fonts change text heights once they load.
    void document.fonts?.ready.then(build);
    return () => ro.disconnect();
  }, [s.items]);

  return (
    <section id="how" className="section how" aria-labelledby="how-title">
      <div className="container">
        <Reveal className="section__head">
          <p className="t-overline section__overline">{s.overline}</p>
          <h2 id="how-title" className="t-large-title">
            {s.title}
          </h2>
        </Reveal>

        <ol ref={list} className="zz" role="list">
          <svg className="zz__lines" width={box.w} height={box.h} viewBox={`0 0 ${box.w || 1} ${box.h || 1}`} aria-hidden="true">
            {paths.map((d, i) => (
              <motion.path
                key={`${i}-${d}`}
                d={d}
                className="zz__line"
                initial={reduced ? false : { pathLength: 0 }}
                animate={shown ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.55, ease: ease.inOut, delay: (i + 0.5) * GAP }}
              />
            ))}
          </svg>

          {s.items.map((item, i) => (
            <motion.li
              key={item.title}
              className={`zz__step zz__step--${i % 2 === 0 ? 'left' : 'right'}`}
              style={{ gridRow: i + 1 }}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={shown ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, ease: ease.out, delay: i * GAP }}
            >
              <span className="zz__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="zz__text">
                <h3 className="zz__title">{item.title}</h3>
                <p className="zz__copy">{item.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
