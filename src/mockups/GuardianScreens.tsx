/**
 * Dedicated Guardian screen ports for the Parents "See what you control" explorer.
 * Mirrors src/app/guardian/index.tsx, src/components/guardian/AppUsage.tsx,
 * src/app/(student)/bedtime.tsx, and src/i18n/staff.ts (EN + FIL).
 * No imports from /src; uses neutral sample names (Paty, Nico).
 */
import {
  BellRinging,
  BookOpen,
  ChatsTeardrop,
  Check,
  Clock,
  GameController,
  LockSimple,
  MoonStars,
  PhoneCall,
  Plus,
  ShieldCheck,
  SignOut,
  Sliders,
  Sparkle,
  Trash,
  UsersThree,
} from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';

import { useT } from '../i18n/useT';
import { ease } from '../motion/tokens';
import { AppChip, PillButton, ProgressBar } from './appUi';
import './mockups.css';

function StatusChrome({ lang, children, dark = false }: { lang: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={`app gs${dark ? ' gs--dark' : ''}`} lang={lang} aria-hidden="true">
      <div className={`app__status mock-status${dark ? ' bl__status' : ''}`}>
        <span>9:41</span>
        <span className="mock-status__dots">
          <i />
          <i />
        </span>
      </div>
      <div className="app__scroll gs__scroll">{children}</div>
    </div>
  );
}

/* 1. Weekly dashboard: live activity + Today / Yesterday / 7 days per-app breakdown */
export function GuardianWeeklyScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        role: 'GUARDIAN',
        title: 'Linggo ni Paty',
        // REVIEW
        nowOver: 'GINAGAMIT NGAYON · ANDROID',
        // REVIEW
        nowApp: 'Nag-aaral sa LearnShift',
        // REVIEW
        nowSub: '12 min ngayon · Break sa ~8 min',
        // REVIEW
        appsOver: 'SCREEN TIME BAWAT APP',
        // REVIEW
        tabs: ['Ngayon', 'Kahapon', '7 araw'],
        // REVIEW
        weekOver: 'SCREEN TIME KADA ARAW',
        note: 'Gawi lang ang nakikita mo, hindi mensahe o nilalaman.',
      }
    : {
        role: 'GUARDIAN',
        title: 'Paty’s week',
        nowOver: 'USING NOW · ANDROID',
        nowApp: 'Studying in LearnShift right now',
        nowSub: '12m now · Break in ~8 min',
        appsOver: 'SCREEN TIME BY APP',
        tabs: ['Today', 'Yesterday', '7 days'],
        weekOver: 'SCREEN TIME PER DAY',
        note: 'You see habits, never messages or content.',
      };

  const apps = [
    { name: 'YouTube', min: '26m', pct: 0.72, color: 'var(--accent)' },
    { name: 'LearnShift', min: '18m', pct: 0.5, color: 'var(--success)' },
    { name: 'TikTok', min: '14m', pct: 0.39, color: 'var(--warning)' },
  ];
  const days = [72, 64, 58, 60, 52, 66, 48];
  const max = Math.max(...days);

  return (
    <StatusChrome lang={lang}>
      <div className="gs__head">
        <p className="a-overline">{L.role}</p>
        <p className="a-largeTitle">{L.title}</p>
      </div>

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
          {apps.map((a) => (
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

      <div className="a-card gh__chart">
        <p className="a-overline">{L.weekOver}</p>
        <div className="gh__bars gs__bars">
          {days.map((d, i) => (
            <span key={i} style={{ height: `${(d / max) * 100}%` }} className={i === days.length - 1 ? 'is-today' : ''} />
          ))}
        </div>
        <p className="a-caption a-muted">{L.note}</p>
      </div>
    </StatusChrome>
  );
}

/* 2. Learning profile: learning style + strong & growing skills, never grades */
export function GuardianProfileScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        // REVIEW
        over: 'BUOD NG PAG-AARAL',
        // REVIEW
        title: 'Learning summary',
        // REVIEW
        styleLabel: 'ISTILO NG PAG-AARAL',
        // REVIEW
        styleTitle: 'Steady daily builder',
        // REVIEW
        styleDesc: 'Tuloy-tuloy na hinuhubog ni Paty ang mga skill sa maikling sesyon (9 na break ngayong linggo).',
        // REVIEW
        strongOver: 'NAUUNAWAANG MABUTI',
        // REVIEW
        growingOver: 'SUSUNOD NA PINAPATIBAY',
        // REVIEW
        habitsOver: 'MABUTING GAWI',
        // REVIEW
        habits: ['Kumukuha ng learning break', 'Kalmadong bedtime'],
        // REVIEW
        neverNote: 'Hindi kailanman ipinapakita ang grades, sagot sa quiz, o numerong score.',
      }
    : {
        over: 'GUARDIAN VIEW',
        title: 'Learning summary',
        styleLabel: 'LEARNER STYLE',
        styleTitle: 'Steady daily builder',
        styleDesc: 'Paty builds skills steadily across regular practice sessions (9 breaks this week).',
        strongOver: 'UNDERSTANDS VERY WELL',
        growingOver: 'BUILDING NEXT',
        habitsOver: 'POSITIVE HABITS SPOTTED',
        habits: ['Taking learning breaks', 'Calm bedtimes'],
        neverNote: 'Grades, quiz answers, and numeric mastery scores are never shown here.',
      };

  return (
    <StatusChrome lang={lang}>
      <div className="gs__head">
        <p className="a-overline">{L.over}</p>
        <p className="a-largeTitle">{L.title}</p>
      </div>

      <div className="a-card app__gap">
        <p className="a-overline">{L.styleLabel}</p>
        <div className="app__row app__rowCenter">
          <Sparkle weight="fill" className="app__i20" style={{ color: 'var(--accent)' }} />
          <p className="a-title">{L.styleTitle}</p>
        </div>
        <p className="a-subhead a-muted">{L.styleDesc}</p>
      </div>

      <div className="a-card app__gap">
        <p className="a-overline">{L.strongOver}</p>
        <div className="gh__chips">
          <AppChip label="Integers" kind="neutral" />
          <AppChip label="Geometry" kind="neutral" />
          <AppChip label="Measurement" kind="neutral" />
        </div>
        <p className="a-overline">{L.growingOver}</p>
        <div className="gh__chips">
          <AppChip label="Fractions" kind="tinted" />
          <AppChip label="Ratios" kind="tinted" />
        </div>
      </div>

      <div className="a-card app__gap">
        <p className="a-overline">{L.habitsOver}</p>
        <div className="gh__chips">
          {L.habits.map((h) => (
            <AppChip key={h} label={h} kind="neutral" icon={<Check weight="bold" className="app__i12" />} />
          ))}
        </div>
        <p className="a-caption a-muted gh__priv">
          <ShieldCheck weight="fill" className="app__i16" style={{ color: 'var(--success)' }} />
          {L.neverNote}
        </p>
      </div>
    </StatusChrome>
  );
}

/* 3. Bedtime lock: scheduled by day type + student lock screen preview with emergency calls */
export function GuardianBedtimeScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        over: 'KONTROL',
        title: 'Oras ng tulog',
        // REVIEW
        days: ['May pasok', 'Weekend', 'Gabi-gabi'],
        // REVIEW
        window: '9:30 PM – 6:00 AM',
        // REVIEW
        lockLabel: 'Guardian lock',
        // REVIEW
        lockSub: 'Naka-lock pagkalampas ng bedtime. Laging gumagana ang emergency calls.',
        // REVIEW
        previewOver: 'SCREEN NG ESTUDYANTE KAPAG NAKA-LOCK',
        // REVIEW
        until: 'Oras na para magpahinga · Hanggang 6:00 AM',
        // REVIEW
        sos: 'Emergency call (911)',
      }
    : {
        over: 'CONTROLS',
        title: 'Bedtime lock',
        days: ['School nights', 'Weekends', 'Every night'],
        window: '9:30 PM – 6:00 AM',
        lockLabel: 'Guardian lock',
        lockSub: 'Offline lockdown after bedtime. Emergency calls always work.',
        previewOver: 'STUDENT LOCK SCREEN',
        until: 'Time to rest · Until 6:00 AM',
        sos: 'Emergency call (911)',
      };

  const letters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <StatusChrome lang={lang}>
      <div className="gs__head">
        <p className="a-overline">{L.over}</p>
        <p className="a-largeTitle">{L.title}</p>
      </div>

      <div className="a-card app__gap">
        <div className="a-seg a-seg--sm">
          <span className="is-on">{L.days[0]}</span>
          <span>{L.days[1]}</span>
          <span>{L.days[2]}</span>
        </div>
        <div className="gs__days">
          {letters.map((d, i) => (
            <span key={i} className={i <= 4 ? 'is-on' : ''}>
              {d}
            </span>
          ))}
        </div>
        <div className="gh__ctl">
          <MoonStars weight="fill" className="app__i20" style={{ color: 'var(--indigo)' }} />
          <span className="a-headline app__flex">{L.window}</span>
        </div>
        <div className="gh__ctl">
          <LockSimple weight="fill" className="app__i20" style={{ color: 'var(--accent)' }} />
          <div className="app__flex">
            <p className="a-subhead a-bold">{L.lockLabel}</p>
            <p className="a-caption a-muted">{L.lockSub}</p>
          </div>
          <span className="gh__toggle" />
        </div>
      </div>

      <div className="gs__night-preview">
        <p className="gs__night-over">{L.previewOver}</p>
        <p className="gs__night-title">{L.until}</p>
        <span className="gs__sos-pill">
          <PhoneCall weight="fill" className="app__i14" />
          {L.sos}
        </span>
      </div>
    </StatusChrome>
  );
}

/* 4. Instant "Total lockdown now" */
export function GuardianLockdownScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        over: 'AGARANG KONTROL',
        title: 'Total lockdown now',
        // REVIEW
        badge: 'LOCKDOWN ON',
        // REVIEW
        sub: 'Agad nitong nila-lock ang buong phone offline hanggang i-off mo. Emergency calls lang ang bukas.',
        // REVIEW
        status: 'Naka-lock ang phone ni Paty ngayon',
        // REVIEW
        since: 'Sinimulan 7:15 PM · Walang abiso o ibang app',
        // REVIEW
        sos: 'Bukas lagi ang emergency calls (911)',
        // REVIEW
        turnOff: 'I-off ang lockdown',
      }
    : {
        over: 'INSTANT CONTROL',
        title: 'Total lockdown now',
        badge: 'LOCKDOWN ON',
        sub: 'Immediately locks the entire phone offline until switched off. Emergency calls only.',
        status: 'Paty’s phone is locked right now',
        since: 'Active since 7:15 PM · Apps & navigation paused',
        sos: 'Emergency calls (911) always work',
        turnOff: 'Switch lockdown off',
      };

  return (
    <StatusChrome lang={lang}>
      <div className="gs__head">
        <p className="a-overline">{L.over}</p>
        <p className="a-largeTitle">{L.title}</p>
      </div>

      <div className="a-card app__gap gs__lock-card">
        <div className="app__leisure-top">
          <span className="gs__lock-badge">
            <LockSimple weight="fill" className="app__i13" />
            {L.badge}
          </span>
          <span className="gh__toggle" />
        </div>
        <p className="a-subhead">{L.sub}</p>
      </div>

      <div className="gs__night-preview gs__night-preview--tall">
        <LockSimple weight="fill" className="app__i24" style={{ color: '#e06d53' }} />
        <p className="gs__night-title">{L.status}</p>
        <p className="gs__night-sub">{L.since}</p>
        <span className="gs__sos-pill">
          <PhoneCall weight="fill" className="app__i14" />
          {L.sos}
        </span>
      </div>

      <PillButton label={L.turnOff} size="md" kind="neutral" block />
    </StatusChrome>
  );
}

/* 5. "15 more minutes" request flow: two-step animation (Student asks -> Guardian approves) */
export function GuardianRequestFlowScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const reduced = useReducedMotion() ?? false;
  const [step, setStep] = useState<0 | 1>(0);

  useEffect(() => {
    if (reduced) {
      setStep(1);
      return;
    }
    const id = window.setInterval(() => setStep((s) => (s === 0 ? 1 : 0)), 3200);
    return () => window.clearInterval(id);
  }, [reduced]);

  const L = fil
    ? {
        // REVIEW
        stepA: 'HAKBANG 1 · PHONE NG ESTUDYANTE',
        // REVIEW
        stepB: 'HAKBANG 2 · PHONE NG MAGULANG',
        // REVIEW
        askTitle: 'Humingi ng 15 min pa',
        // REVIEW
        askSub: 'Nagpadala si Paty ng hiling mula sa lock screen.',
        // REVIEW
        sent: 'Naipadala sa magulang · 8:40 PM',
        // REVIEW
        reqOver: 'MGA HILING',
        reqTitle: '15 minuto pa',
        approve: 'Payagan',
        decline: 'Tanggihan',
        // REVIEW
        approved: 'Pinayagan · Bukas hanggang 8:55 PM',
      }
    : {
        stepA: 'STEP 1 · STUDENT PHONE',
        stepB: 'STEP 2 · GUARDIAN PHONE',
        askTitle: 'Ask for 15 more minutes',
        askSub: 'Paty taps once from the bedtime lock screen.',
        sent: 'Sent to guardian · 8:40 PM',
        reqOver: 'REQUESTS',
        reqTitle: '15 more minutes',
        approve: 'Approve',
        decline: 'Decline',
        approved: 'Approved · Unlocked until 8:55 PM',
      };

  return (
    <StatusChrome lang={lang}>
      <div className="a-seg a-seg--sm">
        <span className={step === 0 ? 'is-on' : ''}>1 · Student</span>
        <span className={step === 1 ? 'is-on' : ''}>2 · Guardian</span>
      </div>

      <div className="gs__flow-box">
        <AnimatePresence mode="wait" initial={false}>
          {step === 0 ? (
            <motion.div
              key="req-student"
              className="gs__flow-pane"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.55, ease: ease.out }}
            >
              <div className="gs__night-preview gs__night-preview--tall">
                <p className="gs__night-over">{L.stepA}</p>
                <Clock weight="fill" className="app__i24" style={{ color: '#e06d53' }} />
                <p className="gs__night-title">{L.askTitle}</p>
                <p className="gs__night-sub">{L.askSub}</p>
                <span className="gs__ask-pill">{L.sent}</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="req-guardian"
              className="gs__flow-pane"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.55, ease: ease.out }}
            >
              <div className="a-card app__gap">
                <p className="a-overline">{L.stepB}</p>
                <div className="gh__req">
                  <Clock className="app__i24" style={{ color: 'var(--accent)' }} />
                  <div className="app__flex">
                    <p className="a-headline">{L.reqTitle}</p>
                    <p className="a-caption a-muted">Paty · 8:40 PM</p>
                  </div>
                </div>
                <div className="app__row">
                  <PillButton label={L.approve} size="sm" icon={<Check weight="bold" className="app__i13" />} />
                  <PillButton label={L.decline} size="sm" kind="neutral" />
                </div>
                <span className="gs__ok-strip">
                  <Check weight="bold" className="app__i14" />
                  {L.approved}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StatusChrome>
  );
}

/* 6. Limits: separate scroll & game limits + break pacing */
export function GuardianLimitsScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        over: 'LIMIT AT DALAS',
        // REVIEW
        title: 'Break pagkalipas ng',
        // REVIEW
        scroll: 'Videos at social',
        scrollSub: 'TikTok, YouTube, Instagram…',
        games: 'Games',
        // REVIEW
        gamesSub: 'Tuloy-tuloy na laro bago ang break',
        // REVIEW
        timer: 'Break card timer',
        // REVIEW
        timerSub: 'Umiikli kapag tuloy-tuloy sa libangan.',
        limit: 'Limit kada araw',
        // REVIEW
        adaptive: 'Adaptive',
        fixed: 'Fixed',
      }
    : {
        over: 'LIMITS & PACING',
        title: 'Break after',
        scroll: 'Videos & social',
        scrollSub: 'TikTok, YouTube, Instagram…',
        games: 'Games',
        gamesSub: 'Non-stop play before a break',
        timer: 'Break card timer',
        timerSub: 'Auto-tightens when scrolling continuously.',
        limit: 'Daily limit',
        adaptive: 'Adaptive',
        fixed: 'Fixed',
      };

  return (
    <StatusChrome lang={lang}>
      <div className="gs__head">
        <p className="a-overline">{L.over}</p>
        <p className="a-largeTitle">{L.title}</p>
      </div>

      <div className="a-card app__gap">
        <div className="gh__ctl">
          <Sliders weight="bold" className="app__i20" style={{ color: 'var(--accent)' }} />
          <div className="app__flex">
            <p className="a-subhead a-bold">{L.scroll}</p>
            <p className="a-caption a-muted">{L.scrollSub}</p>
          </div>
          <AppChip label="25 min" kind="tinted" />
        </div>
        <div className="gh__ctl">
          <GameController weight="bold" className="app__i20" style={{ color: 'var(--warning)' }} />
          <div className="app__flex">
            <p className="a-subhead a-bold">{L.games}</p>
            <p className="a-caption a-muted">{L.gamesSub}</p>
          </div>
          <AppChip label="40 min" kind="neutral" />
        </div>
      </div>

      <div className="a-card app__gap">
        <p className="a-subhead a-bold">{L.timer}</p>
        <div className="gh__chips">
          <AppChip label="45s" kind="neutral" />
          <AppChip label="3m" kind="accent" />
          <AppChip label="9m" kind="neutral" />
          <AppChip label="15m" kind="neutral" />
        </div>
        <p className="a-caption a-muted">{L.timerSub}</p>
      </div>

      <div className="a-card app__gap">
        <p className="a-subhead a-bold">{L.limit}</p>
        <div className="a-seg a-seg--sm">
          <span className="is-on">{L.adaptive}</span>
          <span>{L.fixed}</span>
        </div>
      </div>
    </StatusChrome>
  );
}

/* 7. Late-night alerts and social / chat switches */
export function GuardianAlertsSocialScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        over: 'KALIGTASAN',
        // REVIEW
        title: 'Alerto at Social',
        alerts: 'Alerto sa puyat',
        // REVIEW
        alertsSub: 'Abiso kapag gising pa pagkalampas ng bedtime.',
        // REVIEW
        socialOver: 'SOCIAL AT KAPULUAN',
        // REVIEW
        social: 'Kaibigan at shared isla',
        // REVIEW
        chat: 'Chat ng kaibigan at barkada',
        // REVIEW
        friends: 'Mga konektadong kaibigan (3)',
        // REVIEW
        note: 'Nakikita ang listahan ng kaibigan para sa kaligtasan; nananatiling pribado ang mga mensahe.',
      }
    : {
        over: 'SAFETY SWITCHES',
        title: 'Alerts & Social',
        alerts: 'Late-night alerts',
        alertsSub: 'Push alert when active past bedtime.',
        socialOver: 'SOCIAL & KAPULUAN',
        social: 'Friends & shared islands',
        chat: 'Friend & barkada chat',
        friends: 'Friends connected (3)',
        note: 'Friend lists are visible for safety; private chat messages stay private.',
      };

  return (
    <StatusChrome lang={lang}>
      <div className="gs__head">
        <p className="a-overline">{L.over}</p>
        <p className="a-largeTitle">{L.title}</p>
      </div>

      <div className="a-card app__gap">
        <div className="gh__ctl">
          <BellRinging weight="fill" className="app__i20" style={{ color: 'var(--indigo)' }} />
          <div className="app__flex">
            <p className="a-subhead a-bold">{L.alerts}</p>
            <p className="a-caption a-muted">{L.alertsSub}</p>
          </div>
          <span className="gh__toggle" />
        </div>
      </div>

      <div className="a-card app__gap">
        <p className="a-overline">{L.socialOver}</p>
        <div className="gh__ctl">
          <UsersThree weight="fill" className="app__i20" style={{ color: 'var(--success)' }} />
          <span className="a-subhead a-bold app__flex">{L.social}</span>
          <span className="gh__toggle" />
        </div>
        <div className="gh__ctl">
          <ChatsTeardrop weight="fill" className="app__i20" style={{ color: 'var(--text-2)' }} />
          <span className="a-subhead a-bold app__flex">{L.chat}</span>
          <span className="gh__toggle gh__toggle--off" />
        </div>
      </div>

      <div className="a-card app__gap">
        <p className="a-subhead a-bold">{L.friends}</p>
        <div className="gh__chips">
          <AppChip label="Tala" kind="neutral" />
          <AppChip label="Lia" kind="neutral" />
          <AppChip label="Sam" kind="neutral" />
        </div>
        <p className="a-caption a-muted gh__priv">
          <ShieldCheck weight="fill" className="app__i14" style={{ color: 'var(--success)' }} />
          {L.note}
        </p>
      </div>
    </StatusChrome>
  );
}

/* 8. Guardian approval for student sign-out and account deletion */
export function GuardianAccountApprovalScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        over: 'SEGURIDAD NG ACCOUNT',
        // REVIEW
        title: 'Mga hiling sa account',
        // REVIEW
        signOut: 'Hiling na mag-sign out',
        // REVIEW
        signOutSub: 'Paty · Kailangan ang kumpirmasyon mo bago maka-sign out.',
        // REVIEW
        delTitle: 'Hiling na burahin ang account',
        // REVIEW
        delWarn: 'Buburahin nito ang profile at progreso, at ia-unlink ang account mo.',
        approve: 'Payagan',
        decline: 'Tanggihan',
        // REVIEW
        approveDel: 'Payagan at burahin',
      }
    : {
        over: 'ACCOUNT SAFETY',
        title: 'Account requests',
        signOut: 'Sign-out request',
        signOutSub: 'Paty · Needs your confirmation before signing out.',
        delTitle: 'Remove-account request',
        delWarn: 'Deletes their student profile, progress, and unlinks your account.',
        approve: 'Approve',
        decline: 'Decline',
        approveDel: 'Approve & remove',
      };

  return (
    <StatusChrome lang={lang}>
      <div className="gs__head">
        <p className="a-overline">{L.over}</p>
        <p className="a-largeTitle">{L.title}</p>
      </div>

      <div className="a-card app__gap">
        <div className="gh__req">
          <SignOut weight="bold" className="app__i20" style={{ color: 'var(--accent)' }} />
          <div className="app__flex">
            <p className="a-headline">{L.signOut}</p>
            <p className="a-caption a-muted">{L.signOutSub}</p>
          </div>
        </div>
        <div className="app__row">
          <PillButton label={L.approve} size="sm" />
          <PillButton label={L.decline} size="sm" kind="neutral" />
        </div>
      </div>

      <div className="a-card app__gap gs__danger-card">
        <div className="gh__req">
          <Trash weight="bold" className="app__i20" style={{ color: 'var(--accent)' }} />
          <div className="app__flex">
            <p className="a-headline">{L.delTitle}</p>
            <p className="a-caption a-muted">{L.delWarn}</p>
          </div>
        </div>
        <div className="app__row">
          <PillButton label={L.approveDel} size="sm" />
          <PillButton label={L.decline} size="sm" kind="neutral" />
        </div>
      </div>
    </StatusChrome>
  );
}

/* 9. Multi-child switcher */
export function GuardianMultiChildScreen() {
  const { lang } = useT();
  const fil = lang === 'fil';
  const L = fil
    ? {
        role: 'GUARDIAN · 2 ANAK',
        // REVIEW
        title: 'Linggo ni Nico',
        // REVIEW
        summary: 'Walang puyat. 7 na learning break ngayong linggo.',
        late: 'Puyat',
        breaks: 'Mga break',
        bedtime: 'Oras ng tulog',
        // REVIEW
        add: 'Magdagdag ng isa pang anak',
        // REVIEW
        hold: 'Pindutin nang matagal para magbukas ng 6-digit link',
      }
    : {
        role: 'GUARDIAN · 2 CHILDREN',
        title: 'Nico’s week',
        summary: 'No late nights. 7 learning breaks this week.',
        late: 'Late-night',
        breaks: 'Breaks taken',
        bedtime: 'Bedtime',
        add: 'Add another child',
        hold: 'Press and hold to add another child',
      };

  return (
    <StatusChrome lang={lang}>
      <div className="gs__head">
        <p className="a-overline">{L.role}</p>
        <p className="a-largeTitle">{L.title}</p>
      </div>

      <div className="a-seg">
        <span>Paty</span>
        <span className="is-on">Nico</span>
      </div>

      <div className="a-card app__gap">
        <p className="a-subhead a-muted">{L.summary}</p>
        <div className="app__row">
          <div className="app__compare">
            <p className="a-caption a-bold a-muted">{L.late}</p>
            <p className="a-title">0</p>
          </div>
          <div className="app__compare">
            <p className="a-caption a-bold a-muted">{L.breaks}</p>
            <p className="a-title">7</p>
          </div>
        </div>
        <div className="gh__ctl">
          <MoonStars weight="fill" className="app__i18" style={{ color: 'var(--indigo)' }} />
          <span className="a-subhead a-bold app__flex">{L.bedtime}</span>
          <span className="a-caption a-muted">9:00 PM – 6:00 AM</span>
        </div>
      </div>

      <div className="a-card app__gap">
        <PillButton label={L.add} size="sm" kind="secondary" icon={<Plus weight="bold" className="app__i14" />} />
        <p className="a-caption a-muted">{L.hold}</p>
      </div>
    </StatusChrome>
  );
}
