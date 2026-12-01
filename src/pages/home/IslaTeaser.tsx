import { ArrowRight, Bridge, CloudFog, HandHeart, Sun } from '@phosphor-icons/react';
import { motion, useScroll } from 'motion/react';
import { lazy, useRef, useState } from 'react';

import { Button } from '../../components/Button/Button';
import { IconChip } from '../../components/Chip/Chip';
import { LazyMount } from '../../components/LazyMount/LazyMount';
import { Section } from '../../components/Section/Section';
import { Tile } from '../../components/Tile/Tile';
import { useT } from '../../i18n/useT';
import { pressable } from '../../motion/PressableScale';
import { Reveal } from '../../motion/Reveal';

const IslaScene = lazy(() => import('../../components/IslaScene/IslaScene').then((m) => ({ default: m.IslaScene })));

const TILE_ICONS = [
  { Icon: Bridge, color: 'var(--role-insights)' },
  { Icon: HandHeart, color: 'var(--role-student)' },
  { Icon: CloudFog, color: 'var(--role-profile)' },
];

export function IslaTeaser() {
  const { t } = useT();
  const s = t.home.isla;
  const [fog, setFog] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  // Grows while the scene scrolls from the bottom of the screen to the middle.
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start 0.95', 'center 0.5'] });

  return (
    <Section id="isla" overline={s.overline} title={s.title} intro={s.body} className="isla-teaser">
      <Reveal>
        <div ref={stage} className="isla-teaser__stage">
          <LazyMount aspectRatio="900 / 560">
            <IslaScene progress={scrollYProgress} fog={fog} label={s.sceneLabel} youLabel={s.you} />
          </LazyMount>
        </div>
        <div className="isla-teaser__bar">
          <motion.button
            type="button"
            className="fog-btn"
            aria-pressed={fog}
            onClick={() => setFog((f) => !f)}
            {...pressable('chip')}
          >
            {fog ? <Sun size={20} weight="bold" aria-hidden="true" /> : <CloudFog size={20} weight="bold" aria-hidden="true" />}
            {fog ? s.fogOff : s.fogOn}
          </motion.button>
          <p className="t-subhead muted isla-teaser__note" aria-live="polite">
            {fog ? s.fogLabelOn + ' ' : ''}
            {s.fogNote}
          </p>
          <Button to="/students" variant="ghost" iconRight={<ArrowRight size={18} weight="bold" />}>
            {s.cta}
          </Button>
        </div>
      </Reveal>

      <ul role="list" className="isla-tiles">
        {s.tiles.map((tile, i) => {
          const { Icon, color } = TILE_ICONS[i] ?? TILE_ICONS[0]!;
          return (
            <Reveal as="li" index={i} key={tile.k}>
              <Tile tone="paper" className="isla-tile">
                <IconChip color={color}>
                  <Icon size={22} weight="bold" />
                </IconChip>
                <p className="isla-tile__k">{tile.k}</p>
                <h3 className="t-headline">{tile.title}</h3>
                <p className="t-subhead muted">{tile.body}</p>
              </Tile>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
