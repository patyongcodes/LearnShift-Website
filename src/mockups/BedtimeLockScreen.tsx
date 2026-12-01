/**
 * Web port of the Bedtime / Guardian Lock screen (src/app/(student)/lock.tsx):
 * forced night palette, countdown ring until wake-up, sleepy Paty,
 * "Ask guardian for 15 min" pill, and "Emergency call (911)" button.
 */
import { Clock, MoonStars, PhoneCall } from '@phosphor-icons/react';

import { Paty } from '../components/Paty/Paty';
import { useT } from '../i18n/useT';
import './mockups.css';

export function BedtimeLockScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        // REVIEW
        over: 'BEDTIME LOCK · WALANG QUIZ SA GABI',
        // REVIEW
        title: 'Oras na para magpahinga',
        // REVIEW
        until: 'Hanggang 6:00 AM',
        // REVIEW
        ask: 'Humingi ng 15 min sa magulang',
        // REVIEW
        emergency: 'Emergency call (911)',
        // REVIEW
        note: 'Laging gumagana ang emergency calls kahit naka-lock.',
      }
    : {
        over: 'BEDTIME LOCK · NO QUIZZES AT NIGHT',
        title: 'Time to rest',
        until: 'Until 6:00 AM',
        ask: 'Ask guardian for 15 min',
        emergency: 'Emergency call (911)',
        note: 'Emergency calls always work while locked.',
      };

  return (
    <div className="app bl" lang={lang} aria-hidden="true">
      <div className="app__status mock-status bl__status">
        <span>9:35</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>

      <div className="bl__body">
        <span className="bl__chip">
          <MoonStars weight="fill" className="app__i14" />
          {L.over}
        </span>

        <div className="bl__ring">
          <Paty size={96} pose="still" className="bl__paty" />
        </div>

        <p className="a-largeTitle bl__title">{L.title}</p>
        <p className="a-headline bl__until">{L.until}</p>

        <div className="bl__actions">
          <span className="bl__btn bl__btn--ask">
            <Clock weight="bold" className="app__i18" />
            {L.ask}
          </span>
          <span className="bl__btn bl__btn--sos">
            <PhoneCall weight="fill" className="app__i18" />
            {L.emergency}
          </span>
        </div>

        <p className="a-caption bl__note">{L.note}</p>
      </div>
    </div>
  );
}
