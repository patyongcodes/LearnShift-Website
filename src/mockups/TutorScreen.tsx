/**
 * Web port of the Bilingual AI Tutor sheet (src/app/(student)/tutor.tsx):
 * EN/FIL toggle, wrong vs. right comparison, numbered step cards, quick variant
 * chips ("Simpler", "Another example"), and live follow-up chat input.
 */
import { Check, PaperPlaneTilt, ShieldCheck, X } from '@phosphor-icons/react';

import { useT } from '../i18n/useT';
import { AppChip } from './appUi';
import './mockups.css';

export function TutorScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        // REVIEW
        title: 'AI Tutor',
        // REVIEW
        badge: 'Sinuri ng code · Bank ng guro',
        q: '2/3 + 1/6 = ?',
        // REVIEW
        yours: 'Sagot mo: 3/9',
        // REVIEW
        right: 'Tama: 5/6',
        // REVIEW
        why: 'ANG NANGYARI',
        // REVIEW
        whyText: 'Pinagsama mo ang mga denominator (3 + 6). Gawin muna silang pareho bago mag-add.',
        // REVIEW
        steps: [
          'Gawing 6 ang denominator ng 2/3 → 4/6.',
          'Pagsamahin ang mga numerator: 4 + 1 = 5 → 5/6.',
        ],
        // REVIEW
        chips: ['Mas simple', 'Ibang halimbawa'],
        // REVIEW
        ask: 'Magtanong pa tungkol dito…',
      }
    : {
        title: 'AI Tutor',
        badge: 'Code-checked · Vetted bank',
        q: '2/3 + 1/6 = ?',
        yours: 'Your answer: 3/9',
        right: 'Correct: 5/6',
        why: 'WHAT HAPPENED',
        whyText: 'You added the bottom numbers (3 + 6). Match the denominators first before adding.',
        steps: [
          'Convert 2/3 to sixths: multiply top & bottom by 2 → 4/6.',
          'Add the top numbers only: 4/6 + 1/6 = 5/6.',
        ],
        chips: ['Simpler', 'Another example'],
        ask: 'Ask a follow-up question…',
      };

  return (
    <div className="app tu" lang={lang} aria-hidden="true">
      <div className="app__status mock-status">
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>

      <div className="app__scroll">
        <div className="tu__head">
          <p className="a-title">{L.title}</p>
          <div className="tu__lang">
            <span className={!fil ? 'is-on' : ''}>EN</span>
            <span className={fil ? 'is-on' : ''}>FIL</span>
          </div>
        </div>

        <AppChip label={L.badge} kind="tinted" icon={<ShieldCheck weight="fill" className="app__i14" />} />

        <div className="a-card tu__compare">
          <p className="a-headline">{L.q}</p>
          <div className="tu__pair">
            <span className="tu__pill tu__pill--bad">
              <X weight="bold" className="app__i12" />
              {L.yours}
            </span>
            <span className="tu__pill tu__pill--ok">
              <Check weight="bold" className="app__i12" />
              {L.right}
            </span>
          </div>
        </div>

        <div className="a-card app__gap">
          <p className="a-overline">{L.why}</p>
          <p className="a-subhead">{L.whyText}</p>
          <ol className="tu__steps" role="list">
            {L.steps.map((s, i) => (
              <li key={i}>
                <b>{i + 1}</b>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <div className="tu__chips">
            {L.chips.map((c) => (
              <AppChip key={c} label={c} kind="neutral" />
            ))}
          </div>
        </div>

        <div className="tu__composer">
          <span className="a-subhead a-muted">{L.ask}</span>
          <span className="tu__send">
            <PaperPlaneTilt weight="fill" className="app__i16" />
          </span>
        </div>
      </div>
    </div>
  );
}
