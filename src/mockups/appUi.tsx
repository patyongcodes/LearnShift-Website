/**
 * Web ports of the app's UI pieces used on the student Home screen
 * (src/components/ui/{TickGauge,Chip,PillButton,ProgressBar,TabBar}.tsx).
 * Same geometry, tokens and states; React Native and Reanimated replaced by
 * DOM, SVG and motion. Sizes use --pt (one app point) so they scale with the
 * phone frame. Nothing here is imported from /src.
 */
import { BookOpen, ChartBar, House, Plus, UserCircle } from '@phosphor-icons/react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { ease } from '../motion/tokens';

const deg = Math.PI / 180;

type GaugeProps = {
  /** 0–1. */
  progress: number;
  /** Gauge width in app points. */
  width?: number;
  ticks?: number;
  /** Degrees of arc, centered on the top. */
  sweep?: number;
  color?: string;
  children?: ReactNode;
  label: string;
};

/**
 * TickGauge: an arc of short ticks that fill with the accent, ramping from
 * faint to full toward the "now" marker. Draws on once in view (700 ms
 * strong ease-out, standing in for the app's slow `spring.draw`).
 */
export function TickGauge({ progress, width = 300, ticks = 44, sweep = 220, color = 'var(--accent)', children, label }: GaugeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduced = useReducedMotion();
  const [p, setP] = useState(reduced ? progress : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setP(progress);
      return;
    }
    const c = animate(0, progress, { duration: 0.9, ease: ease.out, delay: 0.2, onUpdate: setP });
    return () => c.stop();
  }, [inView, progress, reduced]);

  const R = width / 2 - 12;
  const r1 = R - 12;
  const cx = width / 2;
  const cy = R + 12;
  const start = -90 - sweep / 2;
  const step = sweep / (ticks - 1);
  const bottom = cy + Math.max(0, Math.sin((start + sweep) * deg)) * R + 14;

  const lines = useMemo(
    () =>
      Array.from({ length: ticks }, (_, i) => {
        const a = (start + i * step) * deg;
        return { i, x1: cx + r1 * Math.cos(a), y1: cy + r1 * Math.sin(a), x2: cx + R * Math.cos(a), y2: cy + R * Math.sin(a) };
      }),
    [ticks, start, step, cx, cy, r1, R],
  );

  const filled = p * (ticks - 1);
  const am = (start + p * sweep) * deg;
  const rm = (R + r1) / 2;

  return (
    <div
      ref={ref}
      className="a-gauge"
      style={{ width: `calc(${width} * var(--pt))`, height: `calc(${bottom} * var(--pt))` }}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
    >
      <svg viewBox={`0 0 ${width} ${bottom}`} width="100%" height="100%" aria-hidden="true">
        {lines.map((l) => (
          <line key={`b${l.i}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} className="a-gauge__idle" />
        ))}
        {lines.map((l) => {
          if (l.i > filled + 0.001) return null;
          const t = filled <= 0 ? 1 : l.i / filled;
          return (
            <line
              key={`f${l.i}`}
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              className="a-gauge__fill"
              style={{ stroke: color, strokeOpacity: 0.28 + 0.72 * t * t }}
            />
          );
        })}
        <circle cx={cx + rm * Math.cos(am)} cy={cy + rm * Math.sin(am)} r={7} className="a-gauge__marker" style={{ fill: color }} />
      </svg>
      {children ? (
        <div className="a-gauge__center" style={{ top: `calc(${cy - R * 0.5} * var(--pt))` }}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

type ChipKind = 'accent' | 'tinted' | 'neutral';

/** Chip: 30 pt pill, subhead 13 pt label, optional icon or custom tint. */
export function AppChip({ label, icon, kind = 'neutral', tint }: { label: string; icon?: ReactNode; kind?: ChipKind; tint?: { bg: string; fg: string } }) {
  const style = tint ? { background: tint.bg, color: tint.fg } : undefined;
  return (
    <span className={`a-chip a-chip--${kind}`} style={style}>
      {icon}
      <span className="a-chip__label">{label}</span>
    </span>
  );
}

type PillKind = 'primary' | 'secondary' | 'neutral';

/** PillButton: heights 32 / 44 / 54 pt, pill radius; `soft` uses the faded accent. */
export function PillButton({
  label,
  kind = 'primary',
  size = 'md',
  icon,
  block,
  soft,
}: {
  label: string;
  kind?: PillKind;
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  block?: boolean;
  soft?: boolean;
}) {
  return (
    <span className={`a-pill a-pill--${kind} a-pill--${size}${block ? ' a-pill--block' : ''}${soft ? ' a-pill--soft' : ''}`}>
      {icon}
      <span>{label}</span>
    </span>
  );
}

/** ProgressBar with colored segments (fractions of the whole), 2 pt gaps. Grows on once in view. */
export function ProgressBar({ segments, height = 10, label }: { segments: { value: number; color: string }[]; height?: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const total = segments.reduce((a, s) => a + s.value, 0);
  return (
    <div
      ref={ref}
      className="a-progress"
      style={{ height: `calc(${height} * var(--pt))` }}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(Math.min(1, total) * 100)}
    >
      <div className={`a-progress__fill${inView ? ' is-in' : ''}`}>
        {segments.map((s, i) => (
          <span key={i} style={{ flex: s.value, background: s.color }} />
        ))}
      </div>
    </div>
  );
}

const TABS = [
  { key: 'home', Icon: House, tint: 'var(--role-student)' },
  { key: 'learn', Icon: BookOpen, tint: 'var(--role-learn)' },
  { key: 'insights', Icon: ChartBar, tint: 'var(--role-insights)' },
  { key: 'profile', Icon: UserCircle, tint: 'var(--role-profile)' },
] as const;

/**
 * The floating five-slot bar: four tinted tabs (only the current one shows
 * its name) and the Shift "+" centered in the middle slot. Near-clear glass
 * with a light wash, like FloatingBarShell, plus the home indicator below.
 */
export function TabBar({ labels, active = 'home' }: { labels: Record<'home' | 'learn' | 'insights' | 'profile', string>; active?: string }) {
  const tab = (t: (typeof TABS)[number]) => {
    const on = t.key === active;
    return (
      <span key={t.key} className={`a-tab${on ? ' is-on' : ''}`}>
        <t.Icon weight="fill" className="a-tab__icon" style={{ color: on ? t.tint : 'var(--tab-idle)' }} />
        <span className="a-tab__label">{labels[t.key]}</span>
      </span>
    );
  };
  return (
    <div className="a-tabbar" aria-hidden="true">
      <div className="a-tabbar__glass">
        {TABS.slice(0, 2).map(tab)}
        <span className="a-tabbar__slot">
          <span className="a-tabbar__plus">
            <Plus weight="bold" />
          </span>
        </span>
        {TABS.slice(2).map(tab)}
      </div>
      <span className="a-home-indicator" />
    </div>
  );
}
