/**
 * Web port of the 5-question swipe-up quiz overlay (src/components/student/FullQuizOverlay.tsx
 * and native OverlayController.kt): sage-green card over a dimmed feed, 5 progress segments,
 * fraction visual, A–D choices, instant explanation, and "Swipe up when finished" pill.
 * Uses sample data (never pitch-mode data).
 */
import { ArrowUp, Check, Lightbulb } from '@phosphor-icons/react';

import { useT } from '../i18n/useT';
import './mockups.css';

export function BreakScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        // REVIEW
        meta: 'Grade 8 · Math · 2 / 5',
        q: 'Ano ang 2/3 + 1/6?',
        // REVIEW
        explain: 'Pagparehuhin muna ang denominator: 2/3 = 4/6, kaya 4/6 + 1/6 = 5/6.',
        // REVIEW
        swipe: 'Mag-swipe pataas pagkatapos',
      }
    : {
        meta: 'Grade 8 · Math · 2 / 5',
        q: 'What is 2/3 + 1/6?',
        explain: 'Match the bottoms first: 2/3 = 4/6, so 4/6 + 1/6 = 5/6.',
        swipe: 'Swipe up when finished',
      };

  return (
    <div className="app fq" lang={lang} aria-hidden="true">
      <div className="fq__backdrop" />
      <div className="fq__sheet">
        <div className="fq__segs">
          <span className="is-done" />
          <span className="is-now" />
          <span />
          <span />
          <span />
        </div>

        <div className="fq__top">
          <span className="fq__badge">{L.meta}</span>
          <span className="fq__bulb">
            <Lightbulb weight="fill" className="app__i16" />
          </span>
        </div>

        <div className="fq__visual">
          <div className="fq__frac">
            <div className="fq__bar">
              <i className="is-on" />
              <i className="is-on" />
              <i className="is-on" />
              <i className="is-on" />
              <i />
              <i />
            </div>
            <span className="fq__frac-lbl">4/6</span>
          </div>
          <span className="fq__plus">+</span>
          <div className="fq__frac">
            <div className="fq__bar">
              <i className="is-on" />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className="fq__frac-lbl">1/6</span>
          </div>
        </div>

        <p className="fq__q">{L.q}</p>

        <div className="fq__opts">
          <span className="fq__opt">
            <b>A</b>
            <span>3/9</span>
          </span>
          <span className="fq__opt fq__opt--ok">
            <b>B</b>
            <span>5/6</span>
            <Check weight="bold" className="fq__check" />
          </span>
          <span className="fq__opt">
            <b>C</b>
            <span>3/6</span>
          </span>
          <span className="fq__opt">
            <b>D</b>
            <span>7/6</span>
          </span>
        </div>

        <p className="fq__explain">{L.explain}</p>

        <div className="fq__swipe">
          <ArrowUp weight="bold" className="app__i14" />
          <span>{L.swipe}</span>
        </div>
      </div>
    </div>
  );
}
