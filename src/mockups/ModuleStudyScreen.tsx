/**
 * Web port of the Teacher Module Study screen (src/app/(student)/module/[id].tsx):
 * "FROM YOUR TEACHER" header, Flashcards | Quiz toggle, flip card, progress bar,
 * "View original file" chip, and +25 coins quiz CTA.
 */
import { BookOpen, FileText, Sparkle } from '@phosphor-icons/react';

import { useT } from '../i18n/useT';
import { AppChip, PillButton, ProgressBar } from './appUi';
import './mockups.css';

export function ModuleStudyScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        // REVIEW
        over: 'MULA SA GURO MO · GRADE 8 MATH',
        // REVIEW
        title: 'Pagdaragdag ng Magkaibang Fractions',
        // REVIEW
        seg1: 'Flashcards (2/5)',
        seg2: 'Quiz',
        // REVIEW
        cardOver: 'KONSEPTO · I-TAP PARA BALIGTARIN',
        // REVIEW
        front: 'Bakit kailangan muna ng common denominator?',
        // REVIEW
        back: 'Para magkapareho ang laki ng bawat bahagi bago mo pagsamahin ang mga numerator.',
        // REVIEW
        source: 'Tingnan ang orihinal na file',
        // REVIEW
        cta: 'Simulan ang Quiz · +25 barya',
      }
    : {
        over: 'FROM YOUR TEACHER · GRADE 8 MATH',
        title: 'Adding Unlike Fractions',
        seg1: 'Flashcards (2/5)',
        seg2: 'Quiz',
        cardOver: 'CONCEPT · TAP TO FLIP',
        front: 'Why do fractions need a common denominator first?',
        back: 'So every slice is the same size before you add the numerators together.',
        source: 'View original file',
        cta: 'Start Quiz · +25 coins',
      };

  return (
    <div className="app ms" lang={lang} aria-hidden="true">
      <div className="app__status mock-status">
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>

      <div className="app__scroll">
        <div className="ms__head">
          <p className="a-overline" style={{ color: 'var(--role-learn)' }}>
            {L.over}
          </p>
          <p className="a-title">{L.title}</p>
        </div>

        <div className="a-seg">
          <span className="is-on">{L.seg1}</span>
          <span>{L.seg2}</span>
        </div>

        <ProgressBar segments={[{ value: 0.4, color: 'var(--role-learn)' }, { value: 0.6, color: 'transparent' }]} height={8} label={L.seg1} />

        <div className="a-card ms__flash">
          <div className="app__row app__rowCenter">
            <BookOpen weight="fill" className="app__i16" style={{ color: 'var(--role-learn)' }} />
            <p className="a-overline">{L.cardOver}</p>
          </div>
          <p className="a-headline ms__front">{L.front}</p>
          <div className="ms__answer">
            <p className="a-body">{L.back}</p>
          </div>
        </div>

        <div className="ms__actions">
          <AppChip label={L.source} kind="neutral" icon={<FileText weight="bold" className="app__i14" />} />
          <PillButton label={L.cta} size="md" block icon={<Sparkle weight="fill" className="app__i16" />} />
        </div>
      </div>
    </div>
  );
}
