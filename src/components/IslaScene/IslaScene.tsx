import { motion, useReducedMotion, useTransform, type MotionValue, motionValue } from 'motion/react';
import { useEffect, useId, useMemo, useRef, type CSSProperties, type ReactNode } from 'react';

import { ease } from '../../motion/tokens';
import { useOnScreen } from '../../motion/useOnScreen';
import './IslaScene.css';

/*
 * Isometric Isla / Kapuluan scene, drawn fresh for the site (inspired by the
 * app's src/components/isla). All colors come from CSS variables, so the
 * day → night sky shift follows the theme toggle with the 220 ms crossfade.
 *
 * Islands are drawn in local coordinates (top face centered on 0,0) and
 * placed with a static transform attribute; motion animates an inner <g>.
 */

const N = 5;
const TW = 56;
const TH = 28;
const SIDE = 20;
const CUT = 0.7;

type P = { x: number; y: number };
const iso = (col: number, row: number): P => ({ x: (col - row) * (TW / 2), y: (col + row - N) * (TH / 2) });
const pts = (arr: P[]) => arr.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ');
const down = (q: P, d = SIDE): P => ({ x: q.x, y: q.y + d });

const TOP = [
  iso(CUT, 0),
  iso(N - CUT, 0),
  iso(N, CUT),
  iso(N, N - CUT),
  iso(N - CUT, N),
  iso(CUT, N),
  iso(0, N - CUT),
  iso(0, CUT),
];
// Lower boundary, left to right: (CUT,N) → (N-CUT,N) → (N,N-CUT) → (N,CUT)
const B0 = iso(CUT, N);
const B1 = iso(N - CUT, N);
const B2 = iso(N, N - CUT);
const B3 = iso(N, CUT);

/** Footprint corners of a w×d (cells) box standing at (x, y), lifted by `lift`. */
function footprint(x: number, y: number, w: number, d: number, lift = 0) {
  const qx = TW / 4;
  const qy = TH / 4;
  return {
    n: { x: x + (d - w) * qx, y: y - (w + d) * qy - lift },
    e: { x: x + (w + d) * qx, y: y + (w - d) * qy - lift },
    s: { x: x + (w - d) * qx, y: y + (w + d) * qy - lift },
    w: { x: x - (w + d) * qx, y: y + (d - w) * qy - lift },
  };
}

function Box({ x, y, w, d, h, lift = 0, top, left, right }: { x: number; y: number; w: number; d: number; h: number; lift?: number; top: string; left: string; right: string }) {
  const b = footprint(x, y, w, d, lift);
  const t = footprint(x, y, w, d, lift + h);
  return (
    <g>
      <polygon points={pts([t.w, t.s, b.s, b.w])} className={left} />
      <polygon points={pts([t.s, t.e, b.e, b.s])} className={right} />
      <polygon points={pts([t.n, t.e, t.s, t.w])} className={top} />
    </g>
  );
}

function Roof({ x, y, w, d, peak, left, right, top }: { x: number; y: number; w: number; d: number; peak: number; left: string; right: string; top: string }) {
  const b = footprint(x, y, w + 0.22, d + 0.22);
  const pk = { x, y: y - peak };
  return (
    <g>
      <polygon points={pts([b.n, b.e, pk])} className={top} />
      <polygon points={pts([b.w, b.n, pk])} className={top} />
      <polygon points={pts([b.w, b.s, pk])} className={left} />
      <polygon points={pts([b.s, b.e, pk])} className={right} />
    </g>
  );
}

/** Where a sprite stands on a cell. */
const at = (col: number, row: number) => iso(col + 0.5, row + 0.5);

function Shadow({ x, y, rx = 22 }: { x: number; y: number; rx?: number }) {
  return <ellipse cx={x + 3} cy={y + 3} rx={rx} ry={rx * 0.38} className="i-shadow" />;
}

function BahayKubo({ x, y }: { x: number; y: number }) {
  const lift = 9;
  const f = footprint(x, y, 1.1, 1);
  return (
    <g>
      <Shadow x={x} y={y} rx={26} />
      {[f.w, f.s, f.e].map((q, i) => (
        <line key={i} x1={q.x} y1={q.y} x2={q.x} y2={q.y - lift} className="i-stilt" />
      ))}
      <Box x={x} y={y} w={1.1} d={1} h={17} lift={lift} top="i-wall-top" left="i-wall" right="i-wall-deep" />
      {/* door and window */}
      <polygon points={pts([{ x: x - 6, y: y - lift + 1 }, { x: x + 1, y: y - lift + 4.5 }, { x: x + 1, y: y - lift - 8 }, { x: x - 6, y: y - lift - 11.5 }])} className="i-door" />
      <polygon points={pts([{ x: x + 9, y: y - lift - 2 }, { x: x + 16, y: y - lift - 5.5 }, { x: x + 16, y: y - lift - 12 }, { x: x + 9, y: y - lift - 8.5 }])} className="i-window" />
      <Roof x={x} y={y - lift - 17} w={1.1} d={1} peak={24} top="i-roof-top" left="i-roof" right="i-roof-deep" />
    </g>
  );
}

function MangoTree({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Shadow x={x} y={y} rx={18} />
      <rect x={x - 2.5} y={y - 20} width={5} height={21} rx={2} className="i-trunk" />
      <circle cx={x - 9} cy={y - 26} r={11} className="i-tree-deep" />
      <circle cx={x + 8} cy={y - 28} r={12} className="i-tree-deep" />
      <circle cx={x} cy={y - 36} r={14} className="i-tree" />
      <circle cx={x - 6} cy={y - 30} r={2.4} className="i-mango" />
      <circle cx={x + 7} cy={y - 34} r={2.4} className="i-mango" />
      <circle cx={x + 2} cy={y - 24} r={2.4} className="i-mango" />
    </g>
  );
}

function SariSari({ x, y }: { x: number; y: number }) {
  const t = footprint(x, y, 1, 0.9, 20);
  const b = footprint(x, y, 1, 0.9, 12);
  return (
    <g>
      <Shadow x={x} y={y} rx={24} />
      <Box x={x} y={y} w={1} d={0.9} h={20} top="i-store-top" left="i-store" right="i-store-deep" />
      {/* counter window on the left face */}
      <polygon points={pts([{ x: (b.w.x + b.s.x) / 2 - 10, y: (b.w.y + b.s.y) / 2 - 5 }, { x: (b.w.x + b.s.x) / 2 + 8, y: (b.w.y + b.s.y) / 2 + 4 }, { x: (b.w.x + b.s.x) / 2 + 8, y: (b.w.y + b.s.y) / 2 - 3 }, { x: (b.w.x + b.s.x) / 2 - 10, y: (b.w.y + b.s.y) / 2 - 12 }])} className="i-window" />
      {/* awning over the left face */}
      <polygon points={pts([t.w, t.s, { x: t.s.x - 3, y: t.s.y + 8 }, { x: t.w.x - 3, y: t.w.y + 8 }])} className="i-awning" />
      {[0.2, 0.45, 0.7].map((k) => {
        const p0 = { x: t.w.x + (t.s.x - t.w.x) * k, y: t.w.y + (t.s.y - t.w.y) * k };
        return <line key={k} x1={p0.x} y1={p0.y} x2={p0.x - 3} y2={p0.y + 8} className="i-awning-stripe" />;
      })}
      <Box x={x} y={y} w={1.08} d={0.98} h={3} lift={20} top="i-roof-flat-top" left="i-roof-flat" right="i-roof-flat-deep" />
    </g>
  );
}

function Palm({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  const s = flip ? -1 : 1;
  const tx = x + 8 * s;
  const ty = y - 40;
  return (
    <g>
      <Shadow x={x} y={y} rx={12} />
      <path d={`M${x} ${y} Q ${x - 2 * s} ${y - 22} ${tx} ${ty}`} className="i-palm-trunk" />
      {[
        [-18, 6],
        [18, 4],
        [-10, -10],
        [12, -10],
        [0, 12],
      ].map(([dx, dy], i) => (
        <path key={i} d={`M${tx} ${ty} Q ${tx + (dx ?? 0) * 0.6} ${ty - 8 + (dy ?? 0) * 0.2} ${tx + (dx ?? 0)} ${ty + (dy ?? 0)}`} className="i-palm-leaf" />
      ))}
    </g>
  );
}

function Banca({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 20} ${y} Q ${x} ${y + 9} ${x + 20} ${y} Z`} className="i-hull" />
      <line x1={x - 22} y1={y + 7} x2={x + 22} y2={y + 7} className="i-outrigger" />
      <line x1={x - 10} y1={y + 2} x2={x - 12} y2={y + 7} className="i-outrigger" />
      <line x1={x + 10} y1={y + 2} x2={x + 12} y2={y + 7} className="i-outrigger" />
    </g>
  );
}

function Flag({ x, y, tone }: { x: number; y: number; tone: string }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y - 30} className="i-pole" />
      <path d={`M${x} ${y - 30} L ${x + 16} ${y - 25} L ${x} ${y - 20} Z`} style={{ fill: tone }} />
    </g>
  );
}

/** Island body: foam ring, extruded sides, clipped checker grass. */
function IslandBase({ clipId }: { clipId: string }) {
  const cells: ReactNode[] = [];
  for (let c = 0; c < N; c++)
    for (let r = 0; r < N; r++) {
      const a = iso(c, r);
      const b = iso(c + 1, r);
      const d = iso(c + 1, r + 1);
      const e = iso(c, r + 1);
      cells.push(<polygon key={`${c}-${r}`} points={pts([a, b, d, e])} className={(c + r) % 2 ? 'i-grass-b' : 'i-grass-a'} />);
    }
  const ring = TOP.map((q) => ({ x: q.x * 1.12, y: q.y * 1.12 + SIDE + 4 }));
  return (
    <g>
      <polygon points={pts(ring)} className="i-foam" />
      <polygon points={pts([B0, B1, down(B1), down(B0)])} className="i-side" />
      <polygon points={pts([B1, B2, down(B2), down(B1)])} className="i-side-mid" />
      <polygon points={pts([B2, B3, down(B3), down(B2)])} className="i-side-deep" />
      {/* strata line */}
      <polyline points={pts([down(B0, 9), down(B1, 9), down(B2, 9), down(B3, 9)])} className="i-strata" />
      <clipPath id={clipId}>
        <polygon points={pts(TOP)} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>{cells}</g>
      <polygon points={pts(TOP)} className="i-lip" />
    </g>
  );
}

/** A thing that grows in once progress passes `from`. */
function Grow({ p, from, reduced, children, origin }: { p: MotionValue<number>; from: number; reduced: boolean; children: ReactNode; origin: P }) {
  const opacity = useTransform(p, [from, from + 0.06], [0, 1]);
  const scale = useTransform(p, [from, from + 0.08], reduced ? [1, 1] : [0.6, 1]);
  return (
    <motion.g style={{ opacity, scale, originX: `${origin.x}px`, originY: `${origin.y}px`, transformBox: 'view-box' }}>
      {children}
    </motion.g>
  );
}

type Friend = { id: string; x: number; y: number; s: number; tone: string; bridge: string };

/** Friend islands in scene coordinates; bridges run from the main island edge. */
const MAIN = { x: 450, y: 300 };
const FRIENDS: Friend[] = [
  { id: 'a', x: 150, y: 318, s: 0.55, tone: 'var(--role-insights)', bridge: 'M 318 312 Q 260 338 222 322' },
  { id: 'b', x: 752, y: 300, s: 0.55, tone: 'var(--role-learn)', bridge: 'M 584 310 Q 640 336 680 306' },
  { id: 'c', x: 620, y: 470, s: 0.5, tone: 'var(--role-profile)', bridge: 'M 524 342 Q 572 420 600 446' },
];

type Props = {
  /** 0..1 scroll progress: buildings grow first, then friends and bridges. Omit for the finished scene. */
  progress?: MotionValue<number>;
  /** Anod: gentle, reversible fog around one friend's island. Buildings never disappear. */
  fog?: boolean;
  /** kapuluan: your island plus three friends and bridges. solo: just your island (the app's Home card). */
  variant?: 'kapuluan' | 'solo';
  label: string;
  youLabel: string;
  /** Hide from assistive tech when the surrounding text already describes it. */
  decorative?: boolean;
  className?: string;
};

/** Paty's patrol along the front row of the main island (scene coordinates). */
const WALK_A = { x: 366, y: 308 };
const WALK_B = { x: 440, y: 345 };

/** Paty's walking speed in scene units per second. */
const WALK_SPEED = 10;

/**
 * Clouds drift in two layers: far ones small, faint and slow; near ones bigger
 * and quicker. Each starts and ends off-screen, so the loop wraps seamlessly.
 */
type Cloud = { x: number; y: number; w: number; dur: number; delay: number; far?: boolean };
type BirdConfig = { count: number; span: { from: number; to: number }; y: [number, number]; scale: [number, number]; secs: [number, number] };

const SCENES: Record<'kapuluan' | 'solo', { viewBox: string; clouds: Cloud[]; cloudSpan: { from: number; to: number }; birds: BirdConfig }> = {
  kapuluan: {
    viewBox: '0 0 900 560',
    clouds: [
      { x: 200, y: 18, w: 54, dur: 190, delay: -40, far: true },
      { x: 660, y: 42, w: 46, dur: 160, delay: -120, far: true },
      { x: 420, y: 30, w: 40, dur: 210, delay: -170, far: true },
      { x: 90, y: 48, w: 96, dur: 95, delay: -20 },
      { x: 520, y: 70, w: 120, dur: 120, delay: -70 },
      { x: 300, y: 36, w: 72, dur: 82, delay: -50 },
    ],
    cloudSpan: { from: -200, to: 960 },
    birds: { count: 4, span: { from: -40, to: 940 }, y: [54, 116], scale: [1.2, 1.9], secs: [14, 24] },
  },
  solo: {
    viewBox: '284 176 332 238',
    clouds: [
      { x: 380, y: 186, w: 34, dur: 110, delay: -60, far: true },
      { x: 330, y: 198, w: 70, dur: 60, delay: -10 },
      { x: 520, y: 208, w: 56, dur: 75, delay: -48 },
    ],
    cloudSpan: { from: 200, to: 640 },
    birds: { count: 2, span: { from: 270, to: 640 }, y: [196, 232], scale: [0.9, 1.4], secs: [8, 13] },
  },
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * Drives the parts of the island that need randomness: Paty's patrol (walk,
 * pause now and then, turn at each end) and birds crossing at random
 * intervals, heights, speeds and directions. Web Animations on transform and
 * opacity only. Everything holds while the scene is off-screen and nothing
 * starts under reduced motion.
 */
function useIslaLife(svg: React.RefObject<SVGSVGElement | null>, onScreen: boolean, reduced: boolean, birds: BirdConfig) {
  const visible = useRef(onScreen);
  const waiters = useRef<Array<() => void>>([]);
  const running = useRef(new Set<Animation>());

  // Pause or resume whatever is in flight when the scene leaves or enters view.
  useEffect(() => {
    visible.current = onScreen;
    running.current.forEach((a) => (onScreen ? a.play() : a.pause()));
    if (onScreen) waiters.current.splice(0).forEach((wake) => wake());
  }, [onScreen]);

  useEffect(() => {
    const root = svg.current;
    if (!root || reduced) return;
    let alive = true;
    const anims = running.current;

    const untilVisible = () =>
      visible.current ? Promise.resolve() : new Promise<void>((wake) => waiters.current.push(wake));
    const sleep = async (ms: number) => {
      await new Promise((r) => setTimeout(r, ms));
      await untilVisible();
    };
    /** Plays an animation to the end (pausing with the scene), then bakes its end state in. */
    const play = async (a: Animation) => {
      anims.add(a);
      if (!visible.current) a.pause();
      try {
        await a.finished;
        a.commitStyles();
      } catch {
        // Cancelled on unmount.
      }
      a.cancel();
      anims.delete(a);
    };

    // Paty: walk between the two ends, sometimes stopping partway, always
    // pausing briefly before turning around.
    const patrol = root.querySelector<SVGGElement>('.i-patrol');
    const face = root.querySelector<SVGGElement>('.i-face');
    if (patrol && face) {
      void (async () => {
        await untilVisible();
        let cur = { ...WALK_A };
        let towardB = true;
        while (alive) {
          const end = towardB ? WALK_B : WALK_A;
          const t = rand(0.3, 0.65);
          const stops = Math.random() < 0.45 ? [{ x: cur.x + (end.x - cur.x) * t, y: cur.y + (end.y - cur.y) * t }, end] : [end];
          for (const stop of stops) {
            if (!alive) return;
            face.style.transform = `scaleX(${stop.x >= cur.x ? 1 : -1})`;
            const dist = Math.hypot(stop.x - cur.x, stop.y - cur.y);
            patrol.classList.add('is-walking');
            await play(
              patrol.animate(
                [{ transform: `translate(${cur.x}px, ${cur.y}px)` }, { transform: `translate(${stop.x}px, ${stop.y}px)` }],
                { duration: (dist / WALK_SPEED) * 1000, easing: 'linear', fill: 'forwards' },
              ),
            );
            patrol.classList.remove('is-walking');
            cur = stop;
            if (!alive) return;
            await sleep(rand(700, 2400));
          }
          towardB = !towardB;
        }
      })();
    }

    // Birds: each crosses at a random moment, height, speed and direction.
    root.querySelectorAll<SVGGElement>('.i-bird').forEach((bird, i) => {
      void (async () => {
        await sleep(rand(1200, 6000) + i * 1500);
        while (alive) {
          const leftToRight = Math.random() < 0.7;
          const [x0, x1] = leftToRight ? [birds.span.from, birds.span.to] : [birds.span.to, birds.span.from];
          const y = rand(birds.y[0], birds.y[1]);
          const drift = rand(-30, 12);
          const s = rand(birds.scale[0], birds.scale[1]);
          await play(
            bird.animate(
              [
                { transform: `translate(${x0}px, ${y}px) scale(${s})`, opacity: 0 },
                { opacity: 1, offset: 0.06 },
                { opacity: 1, offset: 0.92 },
                { transform: `translate(${x1}px, ${y + drift}px) scale(${s})`, opacity: 0 },
              ],
              { duration: rand(birds.secs[0], birds.secs[1]) * 1000, easing: 'linear', fill: 'forwards' },
            ),
          );
          if (!alive) return;
          await sleep(rand(3500, 14000));
        }
      })();
    });

    return () => {
      alive = false;
      anims.forEach((a) => a.cancel());
      anims.clear();
    };
  }, [svg, reduced, birds]);
}

export function IslaScene({ progress, fog = false, variant = 'kapuluan', label, youLabel, decorative, className }: Props) {
  const reduced = useReducedMotion() ?? false;
  const uid = useId().replace(/:/g, '');
  const full = useMemo(() => motionValue(1), []);
  const p = progress ?? full;
  const solo = variant === 'solo';
  const scene = SCENES[variant];
  const ref = useRef<SVGSVGElement>(null);
  const onScreen = useOnScreen(ref, '100px');
  useIslaLife(ref, onScreen, reduced, scene.birds);

  const friendsO = useTransform(p, [0.5, 0.62], [0, 1]);
  const friendsY = useTransform(p, [0.5, 0.64], reduced ? [0, 0] : [14, 0]);
  const bridge = useTransform(p, [0.62, 0.84], [0, 1]);
  const planks = useTransform(p, [0.8, 0.88], [0, 1]);

  const ox = MAIN.x;
  const oy = MAIN.y;
  const g = (c: number, r: number) => {
    const q = at(c, r);
    return { x: q.x + ox, y: q.y + oy };
  };
  const ring = TOP.map((q) => ({ x: q.x * 1.12 + ox, y: q.y * 1.12 + SIDE + 4 + oy }));

  return (
    <svg
      ref={ref}
      viewBox={scene.viewBox}
      className={`isla${solo ? ' isla--solo' : ''}${onScreen ? '' : ' isla--paused'}${className ? ` ${className}` : ''}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
    >
      {/* Sky band and sea */}
      <rect x="0" y="0" width="900" height="560" className="i-sea" />
      {solo ? null : (
        <>
          <rect x="0" y="0" width="900" height="132" className="i-sky" />
          <rect x="0" y="128" width="900" height="8" className="i-horizon" />
          <g className="i-stars">
            {[
              [80, 30], [160, 70], [240, 24], [330, 58], [420, 20], [520, 64], [600, 30], [690, 84], [860, 26], [40, 96],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.2} className="i-star" />
            ))}
          </g>
          <g className="i-sun-wrap">
            <circle cx="800" cy="64" r="28" className="i-sun" />
            <circle cx="814" cy="54" r="24" className="i-moon-cut" />
          </g>
        </>
      )}

      {/* Waves ripple in place */}
      {(solo
        ? [[300, 196], [560, 190], [300, 392], [580, 380]]
        : [[80, 200], [260, 170], [640, 180], [820, 220], [90, 470], [300, 520], [800, 450], [480, 540]]
      ).map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y} q 8 -6 16 0 q 8 6 16 0`}
          className="i-wave"
          style={{ animationDelay: `${-(i * 0.7).toFixed(1)}s` }}
        />
      ))}

      {/* Bridges (Tulay): rope draws in, then planks appear */}
      {solo
        ? null
        : FRIENDS.map((f) => (
            <g key={f.id} className={fog && f.id === 'b' ? 'i-bridge i-bridge--drift' : 'i-bridge'}>
              <motion.path d={f.bridge} className="i-bridge-rope" style={{ pathLength: bridge }} />
              <motion.path d={f.bridge} className="i-bridge-planks" style={{ opacity: planks }} />
            </g>
          ))}

      {/* Friend islands */}
      {solo
        ? null
        : FRIENDS.map((f) => (
            <g key={f.id} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
              <motion.g style={{ opacity: friendsO, y: friendsY }}>
                <IslandBase clipId={`${uid}-f-${f.id}`} />
                <BahayKubo {...at(2, 2)} />
                {f.id !== 'c' ? <MangoTree {...at(1, 3)} /> : <Palm {...at(3, 1)} />}
                <Flag {...at(3.4, 3.2)} tone={f.tone} />
              </motion.g>
            </g>
          ))}

      {/* Shore ripples: two foam rings breathing outward, half a cycle apart */}
      <polygon points={pts(ring)} className="i-shore" />
      <polygon points={pts(ring)} className="i-shore i-shore--late" />

      {/* Main island: yours */}
      <g transform={`translate(${ox} ${oy})`}>
        <IslandBase clipId={`${uid}-main`} />
      </g>
      <Grow p={p} from={0.36} reduced={reduced} origin={{ x: g(-0.4, 4.6).x, y: g(-0.4, 4.6).y + 30 }}>
        <g className="i-bob">
          <Banca x={g(-0.4, 4.6).x - 10} y={g(-0.4, 4.6).y + 30} />
        </g>
      </Grow>
      <Grow p={p} from={0.3} reduced={reduced} origin={g(0.4, 1.6)}>
        <Palm {...g(0.4, 1.6)} />
      </Grow>
      <Grow p={p} from={0.2} reduced={reduced} origin={g(3, 0.6)}>
        <SariSari {...g(3, 0.6)} />
      </Grow>
      <Grow p={p} from={0.12} reduced={reduced} origin={g(1, 3)}>
        <MangoTree {...g(1, 3)} />
      </Grow>
      <Grow p={p} from={0.02} reduced={reduced} origin={g(2.3, 2.3)}>
        <BahayKubo {...g(2.3, 2.3)} />
      </Grow>

      {/* Paty walks the front row (useIslaLife), with a steps() walk cycle while moving */}
      <g
        className="i-patrol"
        style={
          {
            '--ax': `${WALK_A.x}px`,
            '--ay': `${WALK_A.y}px`,
            '--bx': `${WALK_B.x}px`,
            '--by': `${WALK_B.y}px`,
          } as CSSProperties
        }
      >
        <g className="i-face">
          <ellipse cx="0" cy="1" rx="8" ry="2.8" className="i-shadow" />
          <svg x="-16" y="-31" width="32" height="32" viewBox="0 0 50 50" overflow="hidden">
            <image href="/assets/paty/paty-sheet.png" width="550" height="50" className="i-walk" preserveAspectRatio="none" />
          </svg>
        </g>
      </g>

      <Grow p={p} from={0.3} reduced={reduced} origin={g(3.8, 3.4)}>
        <Palm {...g(3.8, 3.4)} flip />
      </Grow>

      {/* Clouds drift across, looping */}
      <g className="i-clouds">
        {scene.clouds.map((c, i) => (
          <g
            key={i}
            className={c.far ? "i-drift i-drift--far" : "i-drift"}
            style={
              {
                '--from': `${scene.cloudSpan.from - c.x - c.w}px`,
                '--to': `${scene.cloudSpan.to - c.x}px`,
                animationDuration: `${c.dur}s`,
                animationDelay: `${c.delay}s`,
              } as CSSProperties
            }
          >
            <rect x={c.x} y={c.y} width={c.w} height={c.w * 0.22} rx={c.w * 0.11} className="i-cloud" />
            <rect
              x={c.x + c.w * 0.3}
              y={c.y - c.w * 0.12}
              width={c.w * 0.54}
              height={c.w * 0.22}
              rx={c.w * 0.11}
              className="i-cloud"
            />
          </g>
        ))}
      </g>

      {/* Birds: flown by useIslaLife at random intervals, heights and speeds */}
      <g className="i-birds">
        {Array.from({ length: scene.birds.count }, (_, i) => (
          <g key={i} className="i-bird">
            <path d="M-7 1 Q -4 -5 0 0" className="i-wing" />
            <path d="M0 0 Q 4 -5 7 1" className="i-wing i-wing--r" />
          </g>
        ))}
      </g>

      {solo ? null : (
        <>
          {/* "You" tag */}
          <g transform={`translate(${ox} ${oy - 118})`} className="i-tag">
            <rect x="-30" y="-14" width="60" height="26" rx="13" className="i-tag-bg" />
            <text x="0" y="4" textAnchor="middle" className="i-tag-text">
              {youLabel}
            </text>
          </g>

          {/* Anod: fog drifts in around friend b, gently, and lifts again */}
          <motion.g
            className="i-fog"
            initial={false}
            animate={fog ? { opacity: 1, x: 0 } : { opacity: 0, x: reduced ? 0 : 24 }}
            transition={{ duration: 1.1, ease: ease.out }}
            aria-hidden="true"
          >
            {[
              [700, 300, 70, 20],
              [780, 282, 60, 18],
              [740, 330, 84, 20],
              [820, 318, 46, 14],
              [670, 330, 40, 12],
            ].map(([x, y, rx, ry], i) => (
              <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} className="i-fog-puff" />
            ))}
          </motion.g>
        </>
      )}
    </svg>
  );
}
