/**
 * Web port of the Student Insights screen (src/app/(student)/(tabs)/insights.tsx):
 * 22-week learning heatmap, 7-day screen-time bar chart, stat tiles, and Weekly
 * Report Card ring. Sample illustrative data (never pitch-mode data).
 */
import { ShareNetwork } from '@phosphor-icons/react';

import { useT } from '../i18n/useT';
import { AppChip, TabBar } from './appUi';
import './mockups.css';

// 14 columns × 7 rows (compact viewport slice of the 22-week heatmap)
const HEAT: number[] = [
  0, 1, 2, 1, 3, 2, 1, 2, 3, 4, 2, 3, 3, 4,
  1, 2, 0, 2, 2, 3, 2, 1, 3, 3, 4, 2, 4, 3,
  2, 1, 2, 3, 1, 2, 3, 2, 4, 3, 3, 3, 2, 4,
  1, 0, 2, 2, 3, 4, 2, 3, 2, 4, 3, 4, 3, 3,
  0, 2, 1, 3, 2, 2, 1, 3, 3, 2, 4, 3, 4, 4,
  1, 1, 2, 1, 3, 3, 2, 2, 4, 3, 2, 3, 3, 2,
  0, 1, 1, 2, 2, 1, 3, 2, 2, 3, 3, 2, 4, 3,
];

const WEEK = [68, 59, 62, 54, 49, 64, 44];

export function InsightsScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const max = Math.max(...WEEK);
  const L = fil
    ? {
        title: 'Ulat',
        share: 'Ibahagi',
        // REVIEW
        heatOver: '22-LINGGONG ARAW NG PAG-AARAL',
        // REVIEW
        heatSub: 'Biy · 18 min inaral · 2 break',
        // REVIEW
        screenOver: 'SCREEN TIME NGAYONG LINGGO',
        // REVIEW
        drop: '↓ 14 min bawat araw',
        late: 'Puyat',
        breaks: 'Mga break',
        gain: 'Pag-angat',
        // REVIEW
        reportOver: 'LINGGUHANG REPORT CARD',
        // REVIEW
        reportTitle: '6 na kalmadong gabi',
        // REVIEW
        reportSub: 'Tuloy-tuloy na ritmo nang walang puyat.',
        tabs: { home: 'Home', learn: 'Matuto', insights: 'Ulat', profile: 'Profile' },
      }
    : {
        title: 'Insights',
        share: 'Share',
        heatOver: '22-WEEK LEARNING DAYS',
        heatSub: 'Fri · 18m studied · 2 breaks',
        screenOver: '7-DAY SCREEN TIME',
        drop: '↓ 14 min/day',
        late: 'Late-night',
        breaks: 'Breaks',
        gain: 'Fractions',
        reportOver: 'WEEKLY REPORT CARD',
        reportTitle: '6 calm nights',
        reportSub: 'Steady study days without late-night scrolling.',
        tabs: { home: 'Home', learn: 'Learn', insights: 'Insights', profile: 'Profile' },
      };

  return (
    <div className="app ins" lang={lang} aria-hidden="true">
      <div className="app__status mock-status">
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>

      <div className="app__scroll">
        <div className="app__header">
          <p className="a-largeTitle app__flex">{L.title}</p>
          <AppChip label={L.share} kind="neutral" icon={<ShareNetwork weight="bold" className="app__i13" />} />
        </div>

        <div className="a-card app__gap">
          <p className="a-overline">{L.heatOver}</p>
          <div className="ins__heat">
            {HEAT.map((v, i) => (
              <i key={i} style={{ background: `var(--heat-${v})` }} />
            ))}
          </div>
          <p className="a-caption a-muted">{L.heatSub}</p>
        </div>

        <div className="a-card gh__chart">
          <div className="app__leisure-top">
            <p className="a-overline">{L.screenOver}</p>
            <AppChip label={L.drop} kind="tinted" />
          </div>
          <div className="gh__bars ins__bars">
            {WEEK.map((d, i) => (
              <span key={i} style={{ height: `${(d / max) * 100}%` }} className={i === WEEK.length - 1 ? 'is-today' : ''} />
            ))}
          </div>
          <div className="app__row">
            <div className="app__compare">
              <p className="a-caption a-bold a-muted">{L.late}</p>
              <p className="a-headline">0m</p>
            </div>
            <div className="app__compare">
              <p className="a-caption a-bold a-muted">{L.breaks}</p>
              <p className="a-headline">11</p>
            </div>
            <div className="app__compare">
              <p className="a-caption a-bold a-muted">{L.gain}</p>
              <p className="a-headline" style={{ color: 'var(--success)' }}>
                +9%
              </p>
            </div>
          </div>
        </div>

        <div className="a-card ins__report">
          <div className="ins__ring">
            <span>A-</span>
          </div>
          <div className="app__flex">
            <p className="a-overline">{L.reportOver}</p>
            <p className="a-headline">{L.reportTitle}</p>
            <p className="a-caption a-muted">{L.reportSub}</p>
          </div>
        </div>
      </div>

      <TabBar labels={L.tabs} active="insights" />
    </div>
  );
}
