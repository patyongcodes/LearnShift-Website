import { ArrowRight } from '@phosphor-icons/react';
import { lazy } from 'react';

import { Button } from '../components/Button/Button';
import { LazyMount } from '../components/LazyMount/LazyMount';
import { Block, CheckList, CtaBand, PageHero, SeeNever, SubNav, usePageTitle } from '../components/PageKit/PageKit';
import copy from '../content/privacy';
import { usePick, useT } from '../i18n/useT';
import { Reveal } from '../motion/Reveal';
import './pages.css';

const PrivacyWall = lazy(() => import('../components/PrivacyWall/PrivacyWall').then((m) => ({ default: m.PrivacyWall })));

const IDS = ['wall', 'collect', 'enforce', 'consent', 'controls'];

export default function Privacy() {
  const c = usePick(copy);
  const { t } = useT();
  usePageTitle(c.meta);

  return (
    <>
      <PageHero
        overline={c.hero.overline}
        title={c.hero.title}
        summary={c.hero.summary}
        actions={
          <>
            <Button to="/privacy-policy" size="lg" iconRight={<ArrowRight size={20} weight="bold" />}>
              {c.cta.policy}
            </Button>
            <Button to="/faq" size="lg" variant="secondary">
              {t.nav.faq}
            </Button>
          </>
        }
      />
      <SubNav label={c.hero.overline} items={IDS.map((id, i) => ({ id, label: c.nav[i] ?? id }))} />

      <Block id="wall" overline={c.wall.overline} title={c.wall.title} summary={c.wall.summary}>
        <Reveal>
          <LazyMount minHeight={460}>
            <PrivacyWall />
          </LazyMount>
        </Reveal>
      </Block>

      <Block id="collect" band overline={c.collect.overline} title={c.collect.title} summary={c.collect.summary}>
        <SeeNever seeTitle={c.collect.seeTitle} neverTitle={c.collect.neverTitle} see={c.collect.see} never={c.collect.never} />
      </Block>

      <Block id="enforce" overline={c.enforce.overline} title={c.enforce.title} summary={c.enforce.summary}>
        <Reveal className="dtable-wrap">
          <table className="dtable">
            <thead>
              <tr>
                <th scope="col">{c.enforce.head[0]}</th>
                <th scope="col">{c.enforce.head[1]}</th>
              </tr>
            </thead>
            <tbody>
              {c.enforce.rows.map(([data, who]) => (
                <tr key={data}>
                  <td>{data}</td>
                  <td data-label={c.enforce.head[1]}>{who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <div className="enforce-list">
          <CheckList items={c.enforce.items} />
        </div>
      </Block>

      <Block id="consent" band overline={c.consent.overline} title={c.consent.title} summary={c.consent.summary}>
        <CheckList items={c.consent.items} />
      </Block>

      <Block id="controls" overline={c.controls.overline} title={c.controls.title} summary={c.controls.summary}>
        <CheckList items={c.controls.items} />
      </Block>

      <CtaBand
        title={c.cta.title}
        summary={c.cta.summary}
        actions={
          <>
            <Button to="/privacy-policy" size="lg">
              {c.cta.policy}
            </Button>
            <Button to="/terms" size="lg" variant="secondary">
              {t.footer.terms}
            </Button>
          </>
        }
      />
    </>
  );
}
