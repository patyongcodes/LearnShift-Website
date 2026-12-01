import { SealCheck } from '@phosphor-icons/react';

import { Chip } from '../../components/Chip/Chip';
import { Section } from '../../components/Section/Section';
import { useT } from '../../i18n/useT';
import { Reveal } from '../../motion/Reveal';

/**
 * The same tutor explanation in both languages. This sample is fixed (it is
 * the thing being demonstrated), so it does not switch with the site language.
 */
const SAMPLE = {
  en: {
    steps: [
      'Make the bottom numbers match first. 3 fits into 6, so 2/3 becomes 4/6.',
      'Now the bottoms are the same. Add the tops: 4 + 1 = 5.',
      'So 2/3 + 1/6 = 5/6.',
    ],
    checked: 'Math checked by code',
  },
  fil: {
    // REVIEW: tutor sample in Filipino
    steps: [
      'Pagparehuhin muna ang mga numero sa ibaba. Kasya ang 3 sa 6, kaya ang 2/3 ay nagiging 4/6.',
      'Pareho na ang nasa ibaba. Pagsamahin ang nasa itaas: 4 + 1 = 5.',
      'Kaya ang 2/3 + 1/6 = 5/6.',
    ],
    checked: 'Sinuri ng code ang math',
  },
};

export function Bilingual() {
  const { t } = useT();
  const s = t.home.bilingual;
  return (
    <Section id="bilingual" overline={s.overline} title={s.title} intro={s.body}>
      <div className="bi">
        {(['en', 'fil'] as const).map((l, i) => (
          <Reveal key={l} index={i}>
            <article className="bi__card" lang={l}>
              <div className="bi__top">
                <Chip tone="accent">{l === 'en' ? s.enLabel : s.filLabel}</Chip>
                <span className="bi__q">{s.question}</span>
              </div>
              <ol className="bi__steps">
                {SAMPLE[l].steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="bi__checked t-subhead">
                <SealCheck size={18} weight="fill" aria-hidden="true" />
                {SAMPLE[l].checked}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
