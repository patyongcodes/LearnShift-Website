import { ArrowRight, ChalkboardTeacher, LockSimple, UsersThree } from '@phosphor-icons/react';
import { lazy } from 'react';

import { Button } from '../../components/Button/Button';
import { IconChip } from '../../components/Chip/Chip';
import { LazyMount } from '../../components/LazyMount/LazyMount';
import { useT } from '../../i18n/useT';
import { Reveal } from '../../motion/Reveal';

const PrivacyWall = lazy(() => import('../../components/PrivacyWall/PrivacyWall').then((m) => ({ default: m.PrivacyWall })));

const POINT_ICONS = [
  { Icon: UsersThree, color: 'var(--role-insights)' },
  { Icon: ChalkboardTeacher, color: 'var(--role-learn)' },
  { Icon: LockSimple, color: 'var(--role-profile)' },
];

/** Two columns on desktop: the promise in words on the left, the wall on the right. */
export function PrivacyStrip() {
  const { t } = useT();
  const s = t.home.privacy;
  return (
    <section id="privacy-wall" className="section privacy-strip" aria-labelledby="privacy-wall-title">
      <div className="container privacy-strip__grid">
        <div className="privacy-strip__copy">
          <Reveal>
            <p className="t-overline section__overline">{s.overline}</p>
            <h2 id="privacy-wall-title" className="t-large-title">
              {s.title}
            </h2>
            <p className="t-lead privacy-strip__intro">{s.body}</p>
          </Reveal>
          <ul role="list" className="privacy-points">
            {s.points.map((pt, i) => {
              const { Icon, color } = POINT_ICONS[i] ?? POINT_ICONS[0]!;
              return (
                <Reveal as="li" index={i + 1} key={pt.who} className="privacy-point">
                  <IconChip color={color} size={36}>
                    <Icon size={18} weight="bold" />
                  </IconChip>
                  <div>
                    <p className="t-headline">{pt.who}</p>
                    <p className="t-subhead muted">{pt.what}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
          <Reveal index={4}>
            <Button to="/privacy" variant="secondary" iconRight={<ArrowRight size={18} weight="bold" />}>
              {s.cta}
            </Button>
          </Reveal>
        </div>
        <Reveal index={1} className="privacy-strip__wall">
          <LazyMount minHeight={460}>
            <PrivacyWall />
          </LazyMount>
        </Reveal>
      </div>
    </section>
  );
}
