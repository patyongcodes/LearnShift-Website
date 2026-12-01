/**
 * Web port of the app's student Home tab (src/app/(student)/(tabs)/home.tsx):
 * greeting header, entertainment screen-time card with the tick gauge, the
 * "Scrolling better minutes" card with Paty, the Isla card, the focus /
 * total-time pair and the learning-breaks card, under the floating tab bar.
 *
 * Copy is the app's own EN/FIL text. Numbers are illustrative sample data
 * (the student is named Paty, after the mascot), never real usage.
 */
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  Clock,
  Flame,
  GearSix,
  MonitorPlay,
  MoonStars,
  ShieldCheck,
  UsersThree,
} from '@phosphor-icons/react';
import { motion, type MotionValue } from 'motion/react';

import { IslaScene } from '../components/IslaScene/IslaScene';
import { Paty } from '../components/Paty/Paty';
import { useT } from '../i18n/useT';
import { AppChip, PillButton, ProgressBar, TabBar, TickGauge } from './appUi';
import './mockups.css';

/** Sample day (minutes). */
const S = {
  name: 'Paty',
  grade: 8,
  video: 26,
  social: 15,
  games: 7,
  other: 64,
  learning: 18,
  breaks: 4,
  capMin: 120,
  coins: 1240,
  streak: 6,
  islands: 4,
};

function fmt(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const r = minutes % 60;
  if (h === 0) return `${r}m`;
  if (r === 0) return `${h}h`;
  return `${h}h ${r}m`;
}

type Props = {
  /** Scroll offset for the screen content (e.g. scroll-linked from the page). */
  scrollY?: MotionValue<string>;
};

export function StudentHome({ scrollY }: Props) {
  const { lang } = useT();
  const fil = lang === 'fil';

  const ent = S.video + S.social + S.games;
  const entText = fmt(ent);
  const cap = fmt(S.capMin);
  const total = ent + S.other;
  const leisureShare = Math.round((ent / total) * 100);
  const otherShare = 100 - leisureShare;
  const num = entText.slice(0, -1);
  const unit = entText.slice(-1);

  return (
    <div className="app" lang={lang}>
      <div className="app__status mock-status" aria-hidden="true">
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>

      <motion.div className="app__scroll" style={{ y: scrollY }}>
        <div className="app__header">
          <div className="app__flex">
            <p className="a-overline">LEARN SHIFT</p>
            <p className="a-largeTitle">
              {fil ? 'Kumusta' : 'Hey'}, {S.name}!
            </p>
          </div>
          <span className="app__icon">
            <GearSix weight="bold" />
          </span>
        </div>

        {/* Entertainment screen time */}
        <div className="a-card app__leisure">
          <div className="app__leisure-top">
            <span className="app__leisure-title">
              <MonitorPlay weight="fill" className="app__i16" style={{ color: 'var(--text-2)' }} />
              <span className="a-overline">{fil ? 'ORAS SA LIBANGAN · NGAYON' : 'ENTERTAINMENT SCREEN TIME · TODAY'}</span>
            </span>
            <AppChip
              label={fil ? `Sakop: 0m – ${cap}` : `Range: 0m – ${cap}`}
              icon={<CheckCircle weight="fill" className="app__i12" style={{ color: 'var(--success)' }} />}
              tint={{ bg: 'var(--inset)', fg: 'var(--success)' }}
            />
          </div>

          <div className="app__center">
            <TickGauge progress={ent / S.capMin} width={260} label={`${entText} of ${cap} entertainment range`}>
              <div className="app__heroNum">
                <span className="a-display">{num}</span>
                <span className="a-displayUnit app__unit">{unit}</span>
              </div>
              <p className="a-subhead">
                {fil ? `Range sa libangan · 0m – ${cap}` : `Entertainment range · 0m – ${cap}`}
              </p>
              <p className="a-caption a-muted">{fil ? 'Video, social at games lang' : 'Videos, social & games only'}</p>
            </TickGauge>
          </div>

          <ProgressBar
            segments={[
              { value: ent, color: 'var(--warning)' },
              { value: S.other, color: 'var(--success)' },
            ]}
            label={`${leisureShare}% entertainment vs ${otherShare}% learning and other`}
          />

          <div className="app__row">
            <div className="app__compare">
              <p className="a-caption a-bold a-muted">
                {fil ? `Libangan (${leisureShare}%)` : `Entertainment (${leisureShare}%)`}
              </p>
              <p className="a-title">{entText}</p>
              <p className="a-caption a-muted a-ellipsis">
                Video {S.video}m · Social {S.social}m · Games {S.games}m
              </p>
            </div>
            <div className="app__compare">
              <p className="a-caption a-bold" style={{ color: 'var(--success)' }}>
                {fil ? `Pag-aaral at Iba (${otherShare}%)` : `Learning & Other (${otherShare}%)`}
              </p>
              <p className="a-title">{fmt(S.other)}</p>
              <p className="a-caption a-muted a-ellipsis">
                {fmt(S.learning)} {fil ? 'pag-aaral' : 'study'} · {S.breaks} {fil ? 'pahinga' : 'breaks'}
              </p>
            </div>
          </div>

          <div className="app__insight">
            <p className="a-subhead a-muted">
              {fil
                ? `Nagamit mo ang ${entText} sa 0m – ${cap} mong range sa libangan ngayon, at may oras pa para sa pag-aaral at pahinga.`
                : `You’ve used ${entText} of your 0m – ${cap} entertainment range today, leaving room for learning and rest.`}
            </p>
          </div>
        </div>

        {/* A little break. A new idea. */}
        <div className="a-card app__hero">
          <div className="app__heroHead">
            <div className="app__flex">
              <p className="a-overline" style={{ color: 'var(--accent)' }}>
                {fil ? 'MALIIT NA HAKBANG, BAGONG KAALAMAN' : 'A LITTLE BREAK. A NEW IDEA.'}
              </p>
              <p className="a-largeTitle app__headline">
                Scrolling
                <br />
                better minutes.
              </p>
            </div>
            <Paty pose="pencil" size={88} className="app__paty" />
          </div>
          <p className="a-body a-muted">
            {fil
              ? 'Pumili ng sagot. Alamin kung bakit. Mag-swipe kapag handa ka na.'
              : 'Pick an answer. Find out why. Swipe when you’re ready.'}
          </p>
          <div className="app__tag">
            <BookOpen className="app__i18" style={{ color: 'var(--accent)' }} />
            <span className="a-subhead">Grade {S.grade} · Math · Offline</span>
          </div>
          <PillButton
            label={fil ? 'Tara, matuto!' : 'Let’s learn'}
            block
            size="lg"
            icon={<ArrowRight weight="bold" className="app__i20" />}
          />
        </div>

        {/* Isla */}
        <div className="a-card app__isla">
          <div className="app__islaArt">
            <IslaScene variant="solo" label="" youLabel="" decorative />
          </div>
          <div className="app__islaBody">
            <div className="app__islaHead">
              <div className="app__flex">
                <p className="a-headline">{fil ? 'Ang munting isla mo' : 'Your little isla'}</p>
                <p className="a-subhead a-ellipsis">
                  {fil
                    ? `${S.coins.toLocaleString('en-US')} barya · lumalago bawat magandang araw`
                    : `${S.coins.toLocaleString('en-US')} coins · grows every good day`}
                </p>
              </div>
              <AppChip
                kind="tinted"
                label={fil ? `${S.streak} araw na Tulay` : `${S.streak}-day Tulay`}
                icon={<Flame weight="fill" className="app__i13" />}
              />
            </div>
            <p className="a-caption a-muted a-ellipsis">
              {fil ? `${S.islands} isla ang magkadugtong` : `${S.islands} islands steady at sea`}
            </p>
            <div className="app__islaActions">
              <PillButton label={fil ? 'Buksan ang isla' : 'Open isla'} size="sm" soft />
              <PillButton
                label={fil ? 'Kaibigan' : 'Friends'}
                size="sm"
                kind="neutral"
                icon={<UsersThree weight="bold" className="app__i14" />}
              />
            </div>
          </div>
        </div>

        <div className="app__row">
          <div className="a-card app__flex">
            <Clock className="app__i25" style={{ color: 'var(--accent)' }} />
            <p className="a-title app__mt">{fil ? 'Oras para tumutok' : 'Time to focus'}</p>
            <p className="a-subhead">{fil ? 'Magpahinga sa pag-scroll.' : 'Take a break from scrolling.'}</p>
          </div>
          <div className="a-card app__flex">
            <MoonStars className="app__i25" style={{ color: 'var(--indigo)' }} />
            <p className="a-title app__mt">{fmt(total)}</p>
            <p className="a-subhead">{fil ? 'Kabuuang oras sa screen' : 'Total screen time today'}</p>
          </div>
        </div>

        <div className="a-card app__gap">
          <div className="app__row app__rowCenter">
            <ShieldCheck className="app__i24" style={{ color: 'var(--success)' }} />
            <p className="a-headline app__flex">{fil ? 'Handa ang learning breaks' : 'Learning breaks are ready'}</p>
          </div>
          <p className="a-body a-muted">
            {fil
              ? 'Pagkatapos ng timer, lalabas ang learning card sa susunod mong pag-swipe pataas.'
              : 'When your timer ends, the learning card slides up on your next upward swipe.'}
          </p>
          <PillButton label={fil ? 'Mga setting ng pahinga' : 'Break settings'} kind="secondary" />
        </div>
      </motion.div>

      <TabBar
        labels={{
          home: 'Home',
          learn: fil ? 'Aral' : 'Learn',
          insights: fil ? 'Ulat' : 'Insights',
          profile: fil ? 'Ako' : 'Profile',
        }}
      />
    </div>
  );
}
