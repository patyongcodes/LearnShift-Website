/**
 * Dedicated screen ports for the How It Works "From scroll to lesson" storyboard.
 * Mirrors:
 * - ScrollNudgeScreen: Android check-in nudge (modules/usage-monitor/Nudges.kt)
 * - IslaProgressScreen: Student Isla + Insights summary (src/app/(student)/(tabs)/home.tsx & insights.tsx)
 * - PrivacyReceiptScreen: Student Privacy Center & Scroll Receipt (src/app/(student)/privacy.tsx)
 * No imports from /src; uses neutral sample data.
 */
import {
  Clock,
  Eye,
  EyeSlash,
  Island,
  ShieldCheck,
  Sparkle,
  Timer,
} from '@phosphor-icons/react';

import { Paty } from '../components/Paty/Paty';
import { useT } from '../i18n/useT';
import { AppChip, PillButton } from './appUi';
import './mockups.css';

/* Step 1: Student scrolls an app — minutes & gentle check-in nudge (timing, not content) */
export function ScrollNudgeScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        // REVIEW
        nudgeOver: 'LEARNSHIFT · CHECK-IN',
        // REVIEW
        nudgeTitle: 'Saglit na break?',
        // REVIEW
        nudgeBody: '25 minuto ka nang tuloy-tuloy nag-i-scroll.',
        // REVIEW
        dismiss: 'Mamaya na',
        // REVIEW
        start: 'Simulan',
        // REVIEW
        timing: 'Oras lang · hindi binabasa ang pinapanood mo',
        // REVIEW
        min: '25 min',
      }
    : {
        nudgeOver: 'LEARNSHIFT · CHECK-IN',
        nudgeTitle: 'Quick break?',
        nudgeBody: '25 minutes of continuous scrolling.',
        dismiss: 'Not now',
        start: 'Start break',
        timing: 'Timing only · never reads what you watch',
        min: '25 min',
      };

  return (
    <div className="app ws" lang={lang} aria-hidden="true">
      <div className="ws__feed">
        <div className="ws__top">
          <span className="ws__tabs">
            <span>Following</span>
            <b>For You</b>
          </span>
          <span className="ws__clock">
            <Clock weight="bold" className="app__i12" />
            {L.min}
          </span>
        </div>

        <div className="ws__nudge">
          <div className="app__row app__rowCenter">
            <Paty size={38} pose="still" className="ws__paty" />
            <div className="app__flex">
              <p className="a-overline">{L.nudgeOver}</p>
              <p className="a-headline">{L.nudgeTitle}</p>
              <p className="a-caption a-muted">{L.nudgeBody}</p>
            </div>
          </div>
          <div className="app__row">
            <PillButton label={L.start} size="sm" />
            <PillButton label={L.dismiss} size="sm" kind="neutral" />
          </div>
        </div>

        <div className="ws__ghost" />

        <div className="ws__pill">
          <ShieldCheck weight="fill" className="app__i14" />
          <span>{L.timing}</span>
        </div>
      </div>
    </div>
  );
}

/* Step 5: Progress shows on the student's isla and insights */
const MINI_HEAT = [
  1, 2, 1, 3, 2, 1, 2, 3, 4, 2, 3, 4,
  2, 0, 2, 2, 3, 2, 1, 3, 3, 4, 3, 3,
  1, 2, 3, 1, 2, 3, 2, 4, 3, 3, 2, 4,
  0, 2, 2, 3, 4, 2, 3, 2, 4, 3, 4, 3,
];

export function IslaProgressScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        // REVIEW
        over: 'ISLA AT ULAT',
        // REVIEW
        title: 'Lumalagong progreso',
        // REVIEW
        coins: '1,240 barya · 600/araw cap',
        // REVIEW
        tulay: '6-araw na Tulay · 4 na isla',
        // REVIEW
        next: 'Susunod na gusali: Parola (80%)',
        // REVIEW
        heatOver: '22-LINGGONG ARAW NG PAG-AARAL',
        // REVIEW
        grade: 'A- ngayong linggo · 6 na kalmadong gabi',
      }
    : {
        over: 'ISLA & INSIGHTS',
        title: 'Steady progress',
        coins: '1,240 coins · 600/day cap',
        tulay: '6-day Tulay · 4 islands steady',
        next: 'Next landmark: Parola (80%)',
        heatOver: '22-WEEK LEARNING DAYS',
        grade: 'A- this week · 6 calm nights',
      };

  return (
    <div className="app gs" lang={lang} aria-hidden="true">
      <div className="app__status mock-status">
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>
      <div className="app__scroll gs__scroll">
        <div className="gs__head">
          <p className="a-overline">{L.over}</p>
          <p className="a-largeTitle">{L.title}</p>
        </div>

        <div className="a-card app__gap">
          <div className="app__row app__rowCenter">
            <span className="gh__study-ico">
              <Island weight="fill" className="app__i20" />
            </span>
            <div className="app__flex">
              <p className="a-headline">{L.coins}</p>
              <p className="a-caption a-muted">{L.tulay}</p>
            </div>
          </div>
          <AppChip label={L.next} kind="tinted" icon={<Sparkle weight="fill" className="app__i13" />} />
        </div>

        <div className="a-card app__gap">
          <p className="a-overline">{L.heatOver}</p>
          <div className="ws__heat">
            {MINI_HEAT.map((v, i) => (
              <i key={i} style={{ background: `var(--heat-${v})` }} />
            ))}
          </div>
          <div className="app__row app__rowCenter">
            <span className="ins__ring ws__ring">
              <span>A-</span>
            </span>
            <p className="a-subhead a-bold app__flex">{L.grade}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 7: Student Privacy screen (Sees vs Never sees + Scroll Receipt) */
export function PrivacyReceiptScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        title: 'Privacy',
        // REVIEW
        sees: 'Nakikita',
        // REVIEW
        never: 'Hindi kailanman',
        // REVIEW
        seesList: ['Minuto bawat app', 'Bilang ng break', 'Oras ng paggamit'],
        // REVIEW
        neverList: ['Mga chat', 'Laman ng screen', 'Browsing history'],
        // REVIEW
        receipt: 'Scroll Receipt',
        // REVIEW
        noRead: 'Walang pagbasa ng screen',
        // REVIEW
        receiptBody: '14 na swipe ang nabilang ngayon sa memory lang—walang naka-save na text o history.',
        // REVIEW
        clear: 'I-clear ang bilang ngayon',
        // REVIEW
        pause: 'I-pause ang monitoring',
      }
    : {
        title: 'Privacy',
        sees: 'Sees',
        never: 'Never sees',
        seesList: ['Minutes per app', 'Break counts', 'Session timing'],
        neverList: ['Chats', 'Screen text', 'Browsing'],
        receipt: 'Scroll Receipt',
        noRead: 'No screen reading',
        receiptBody: '14 swipes counted today in memory only—no touch coordinates, screen text, or scroll history saved.',
        clear: 'Clear today’s count',
        pause: 'Pause monitoring',
      };

  return (
    <div className="app gs" lang={lang} aria-hidden="true">
      <div className="app__status mock-status">
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>
      <div className="app__scroll gs__scroll">
        <div className="gs__head">
          <p className="a-largeTitle">{L.title}</p>
        </div>

        <div className="pr__cols">
          <div className="a-card pr__col">
            <div className="pr__col-head">
              <Eye weight="fill" className="app__i16" style={{ color: 'var(--success)' }} />
              <span className="a-subhead a-bold">{L.sees}</span>
            </div>
            {L.seesList.map((s) => (
              <span key={s} className="pr__item">
                {s}
              </span>
            ))}
          </div>

          <div className="a-card pr__col">
            <div className="pr__col-head">
              <EyeSlash weight="fill" className="app__i16" style={{ color: 'var(--accent)' }} />
              <span className="a-subhead a-bold">{L.never}</span>
            </div>
            {L.neverList.map((s) => (
              <span key={s} className="pr__item pr__item--no">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="a-card app__gap">
          <div className="app__leisure-top">
            <p className="a-headline">{L.receipt}</p>
            <AppChip label={L.noRead} kind="neutral" icon={<ShieldCheck weight="fill" className="app__i13" style={{ color: 'var(--success)' }} />} />
          </div>
          <p className="a-caption a-muted">{L.receiptBody}</p>
          <PillButton label={L.clear} size="sm" kind="neutral" />
        </div>

        <div className="a-card gh__ctl">
          <Timer weight="bold" className="app__i18" style={{ color: 'var(--text-2)' }} />
          <span className="a-subhead a-bold app__flex">{L.pause}</span>
          <span className="gh__toggle gh__toggle--off" />
        </div>
      </div>
    </div>
  );
}
