/**
 * Web port of the Learn -> Skills screen (src/app/(student)/(tabs)/learn.tsx):
 * segmented For You / Skills bar, 5 subject chips, SVG prerequisite graph with
 * pulsing Root Gap node, legend, and mastery forecast card.
 */
import { Sparkle, TrendUp } from '@phosphor-icons/react';

import { useT } from '../i18n/useT';
import { AppChip, TabBar } from './appUi';
import './mockups.css';

type Node = { id: string; x: number; y: number; label: string; pct: number; root?: boolean };

const NODES: Node[] = [
  { id: 'int', x: 75, y: 42, label: 'Integers', pct: 84 },
  { id: 'geo', x: 225, y: 42, label: 'Geometry', pct: 76 },
  { id: 'fra', x: 150, y: 112, label: 'Fractions', pct: 44, root: true },
  { id: 'rat', x: 75, y: 184, label: 'Ratios', pct: 52 },
  { id: 'alg', x: 225, y: 184, label: 'Algebra', pct: 58 },
];

const EDGES: [string, string, boolean][] = [
  ['int', 'fra', false],
  ['geo', 'fra', false],
  ['fra', 'rat', true],
  ['fra', 'alg', true],
];

export function SkillsGraphScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        title: 'Matuto',
        seg1: 'Para sa iyo',
        seg2: 'Mga skill',
        // REVIEW
        subjects: ['Math', 'English', 'Filipino', 'Science', 'AP'],
        // REVIEW
        rootTag: 'Ugat ng hirap · Fractions',
        // REVIEW
        forecastOver: 'MASTERY FORECAST',
        // REVIEW
        forecastTitle: 'Fractions → 70% sa loob ng 2 linggo',
        // REVIEW
        forecastSub: 'Tinatayang 4 na break pa. Binubuksan nito ang Ratios at Algebra.',
        tabs: { home: 'Home', learn: 'Matuto', insights: 'Ulat', profile: 'Profile' },
      }
    : {
        title: 'Learn',
        seg1: 'For You',
        seg2: 'Skills',
        subjects: ['Math', 'English', 'Filipino', 'Science', 'AP'],
        rootTag: 'Root gap · Fractions',
        forecastOver: 'MASTERY FORECAST',
        forecastTitle: 'Fractions → 70% in ~2 weeks',
        forecastSub: 'About 4 more breaks. Unblocks Ratios and Algebra.',
        tabs: { home: 'Home', learn: 'Learn', insights: 'Insights', profile: 'Profile' },
      };

  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

  return (
    <div className="app sg" lang={lang} aria-hidden="true">
      <div className="app__status mock-status">
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>

      <div className="app__scroll">
        <div className="app__header">
          <p className="a-largeTitle">{L.title}</p>
        </div>

        <div className="a-seg">
          <span>{L.seg1}</span>
          <span className="is-on">{L.seg2}</span>
        </div>

        <div className="sg__pills">
          {L.subjects.map((s, i) => (
            <AppChip key={s} label={s} kind={i === 0 ? 'accent' : 'neutral'} />
          ))}
        </div>

        <div className="a-card sg__card">
          <div className="sg__head">
            <AppChip label={L.rootTag} kind="tinted" icon={<Sparkle weight="fill" className="app__i13" />} />
          </div>

          <svg viewBox="0 0 300 228" className="sg__svg" aria-hidden="true">
            {EDGES.map(([a, b, blocked]) => {
              const n1 = byId[a];
              const n2 = byId[b];
              if (!n1 || !n2) return null;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={n1.x}
                  y1={n1.y}
                  x2={n2.x}
                  y2={n2.y}
                  className={blocked ? 'sg__edge sg__edge--hot' : 'sg__edge'}
                />
              );
            })}
            {NODES.map((n) => {
              const tone = n.pct >= 70 ? 'var(--success)' : n.pct >= 50 ? 'var(--warning)' : 'var(--accent)';
              return (
                <g key={n.id}>
                  {n.root ? <circle cx={n.x} cy={n.y} r={28} className="sg__pulse" /> : null}
                  <circle cx={n.x} cy={n.y} r={22} className="sg__node" style={{ stroke: tone }} />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" className="sg__pct" style={{ fill: tone }}>
                    {n.pct}%
                  </text>
                  <text x={n.x} y={n.y + 36} textAnchor="middle" className="sg__lbl">
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="sg__legend">
            <span>
              <i style={{ background: 'var(--accent)' }} />
              &lt;50%
            </span>
            <span>
              <i style={{ background: 'var(--warning)' }} />
              50%+
            </span>
            <span>
              <i style={{ background: 'var(--success)' }} />
              70%+
            </span>
          </div>
        </div>

        <div className="a-card app__gap">
          <div className="app__row app__rowCenter">
            <TrendUp weight="bold" className="app__i20" style={{ color: 'var(--accent)' }} />
            <p className="a-overline">{L.forecastOver}</p>
          </div>
          <p className="a-headline">{L.forecastTitle}</p>
          <p className="a-subhead a-muted">{L.forecastSub}</p>
        </div>
      </div>

      <TabBar labels={L.tabs} active="learn" />
    </div>
  );
}
