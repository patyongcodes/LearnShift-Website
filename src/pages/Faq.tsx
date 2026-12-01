import { EnvelopeSimple } from '@phosphor-icons/react';

import { Accordion } from '../components/Accordion/Accordion';
import { Button } from '../components/Button/Button';
import { CtaBand, PageHero, usePageTitle } from '../components/PageKit/PageKit';
import { links } from '../config/links';
import copy from '../content/faq';
import { usePick } from '../i18n/useT';
import { Reveal } from '../motion/Reveal';
import './pages.css';

export default function Faq() {
  const c = usePick(copy);
  usePageTitle(c.meta);
  return (
    <>
      <PageHero overline={c.hero.overline} title={c.hero.title} summary={c.hero.summary} />
      <section className="blk" aria-label={c.hero.overline}>
        <div className="container g12">
          {c.groups.map((g, i) => (
            <Reveal key={g.title} index={i} className="faq-group">
              <h2 className="faq-group__h">{g.title}</h2>
              <Accordion items={g.items} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        title={c.more.title}
        summary={c.more.summary}
        actions={
          // TODO: links.contactEmail is a placeholder (src/config/links.ts).
          <Button href={`mailto:${links.contactEmail}`} size="lg" icon={<EnvelopeSimple size={20} weight="bold" />}>
            {c.more.cta}
          </Button>
        }
      />
    </>
  );
}
