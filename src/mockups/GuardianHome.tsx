/**
 * Web port of the Guardian dashboard (src/app/guardian/index.tsx &
 * src/components/guardian/AppUsage.tsx): multi-child switcher, live NowCard,
 * Today/Yesterday/Week AppsCard with category bar, qualitative Learning Profile
 * (never grades), pending "15 more minutes" request, and Total Lockdown toggle.
 * Sample illustrative data (never pitch-mode data).
 */
import { BookOpen, Clock, LockSimple, ShieldCheck, Sparkle } from '@phosphor-icons/react';

import { useT } from '../i18n/useT';
import { AppChip, PillButton, ProgressBar } from './appUi';
import './mockups.css';

const APPS = [
  { name: 'YouTube', min: '26m', pct: 0.72, color: 'var(--accent)' },
  { name: 'LearnShift', min: '18m', pct: 0.5, color: 'var(--success)' },
  { name: 'TikTok', min: '14m', pct: 0.39, color: 'var(--warning)' },
];

export function GuardianHome() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        role: 'GUARDIAN',
        hello: 'Buod ni Paty',
        // REVIEW
        nowOver: 'NGAYON · ANDROID',
        // REVIEW
        nowApp: 'Nag-aaral sa LearnShift',
        // REVIEW
        nowSub: '12 min ngayon · Pribado ang mga sagot',
        // REVIEW
        appsOver: 'MINUTO BAWAT APP',
        // REVIEW
        tabs: ['Ngayon', 'Kahapon', 'Linggo'],
        // REVIEW
        profOver: 'LEARNING PROFILE · WALANG GRADES',
        // REVIEW
        style: 'Consistent builder',
        // REVIEW
        strong: 'Malakas: Integers, Geometry',
        // REVIEW
        growing: 'Lumalago: Fractions',
        requests: 'Mga hiling',
        req: '15 minuto pa',
        approve: 'Payagan',
        decline: 'Tanggihan',
        // REVIEW
        lockNow: 'Total lockdown now',
        note: 'Gawi at learning style lang—hindi grades o mensahe.',
      }
    : {
        role: 'GUARDIAN',
        hello: 'Paty’s summary',
        nowOver: 'RIGHT NOW · ANDROID',
        nowApp: 'Studying in LearnShift',
        nowSub: '12 min session · Answers stay private',
        appsOver: 'MINUTES PER APP',
        tabs: ['Today', 'Yesterday', 'Week'],
        profOver: 'LEARNING PROFILE · NO GRADES',
        style: 'Consistent builder',
        strong: 'Strong: Integers, Geometry',
        growing: 'Growing: Fractions',
        requests: 'Requests',
        req: '15 more minutes',
        approve: 'Approve',
        decline: 'Decline',
        lockNow: 'Total lockdown now',
        note: 'Habits and learning style only—never grades or messages.',
      };

  return (
    <div className="app gh" lang={lang} aria-hidden="true">
      <div className="app__status mock-status">
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>
      <div className="app__scroll">
        <div className="app__header">
          <div className="app__flex">
            <p className="a-overline">{L.role}</p>
            <p className="a-largeTitle">{L.hello}</p>
          </div>
        </div>

        <div className="a-seg">
          <span className="is-on">Paty</span>
          <span>Nico</span>
        </div>

        {/* NowCard */}
        <div className="a-card gh__now">
          <div className="app__leisure-top">
            <p className="a-overline">{L.nowOver}</p>
            <span className="gh__live-dot" />
          </div>
          <div className="app__row app__rowCenter">
            <span className="gh__study-ico">
              <BookOpen weight="fill" className="app__i18" />
            </span>
            <div className="app__flex">
              <p className="a-headline">{L.nowApp}</p>
              <p className="a-caption a-muted">{L.nowSub}</p>
            </div>
          </div>
        </div>

        {/* AppsCard */}
        <div className="a-card app__gap">
          <p className="a-overline">{L.appsOver}</p>
          <div className="a-seg a-seg--sm">
            <span className="is-on">{L.tabs[0]}</span>
            <span>{L.tabs[1]}</span>
            <span>{L.tabs[2]}</span>
          </div>
          <ProgressBar
            segments={[
              { value: 0.45, color: 'var(--accent)' },
              { value: 0.31, color: 'var(--success)' },
              { value: 0.24, color: 'var(--warning)' },
            ]}
            height={8}
            label={L.appsOver}
          />
          <div className="gh__applist">
            {APPS.map((a) => (
              <div key={a.name} className="gh__approw">
                <span className="a-subhead a-bold">{a.name}</span>
                <span className="gh__appbar">
                  <i style={{ width: `${a.pct * 100}%`, background: a.color }} />
                </span>
                <span className="a-caption a-muted">{a.min}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Qualitative Learning Profile */}
        <div className="a-card app__gap">
          <p className="a-overline">{L.profOver}</p>
          <div className="app__row app__rowCenter">
            <Sparkle weight="fill" className="app__i18" style={{ color: 'var(--accent)' }} />
            <p className="a-headline">{L.style}</p>
          </div>
          <div className="gh__chips">
            <AppChip label={L.strong} kind="neutral" />
            <AppChip label={L.growing} kind="tinted" />
          </div>
        </div>

        {/* Request + Instant Lockdown */}
        <div className="a-card app__gap">
          <p className="a-overline">{L.requests}</p>
          <div className="gh__req">
            <Clock className="app__i24" style={{ color: 'var(--accent)' }} />
            <div className="app__flex">
              <p className="a-headline">{L.req}</p>
              <p className="a-caption a-muted">Paty · 8:40 PM</p>
            </div>
          </div>
          <div className="app__row">
            <PillButton label={L.approve} size="sm" />
            <PillButton label={L.decline} size="sm" kind="neutral" />
          </div>
          <div className="gh__ctl">
            <LockSimple className="app__i20" style={{ color: 'var(--accent)' }} />
            <span className="a-subhead a-bold app__flex">{L.lockNow}</span>
            <span className="gh__toggle" />
          </div>
          <p className="a-caption a-muted gh__priv">
            <ShieldCheck weight="fill" className="app__i14" />
            {L.note}
          </p>
        </div>
      </div>
    </div>
  );
}
