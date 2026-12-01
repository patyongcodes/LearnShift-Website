import {
  ArrowSquareOut,
  ChartLine,
  Desktop,
  Files,
  GridFour,
  Laptop,
  ListChecks,
  MagnifyingGlass,
  QrCode,
  Robot,
  UserFocus,
  WifiHigh,
} from '@phosphor-icons/react';

import { BrowserFrame } from '../components/BrowserFrame/BrowserFrame';
import { Button } from '../components/Button/Button';
import { Block, CheckList, CtaBand, FeatureGrid, PageHero, SeeNever, Split, SplitPoint, SubNav, usePageTitle } from '../components/PageKit/PageKit';
import { links } from '../config/links';
import copy from '../content/teachers';
import { usePick } from '../i18n/useT';
import './pages.css';

const PROBLEM_ICONS = [MagnifyingGlass, Files, Robot];
const PRIMARY_ICONS = [Desktop, Laptop, UserFocus, WifiHigh];
const MORE_ICONS = [GridFour, Files, ListChecks, QrCode];
const IDS = ['problem', 'solution', 'features', 'see', 'trust'];

export default function Teachers() {
  // English only by design (teacher UI is English in the app); the page stays English in FIL mode.
  const c = usePick(copy);
  usePageTitle(c.meta);
  const [invite, classes, studio] = c.solution.shots;

  return (
    <div lang="en">
      <PageHero
        overline={c.hero.overline}
        title={c.hero.title}
        summary={c.hero.summary}
        actions={
          <>
            <Button href={links.teacherWebApp} size="lg" iconRight={<ArrowSquareOut size={20} weight="bold" />}>
              Open the teacher app
            </Button>
            <Button to="/privacy" size="lg" variant="secondary">
              Privacy
            </Button>
          </>
        }
        aside={
          classes ? (
            <BrowserFrame src={classes.src} alt={classes.alt} width={1366} height={768} eager className="teach-hero-shot" />
          ) : undefined
        }
      />
      <SubNav label="Teachers page sections" items={IDS.map((id, i) => ({ id, label: c.nav[i] ?? id }))} />

      <Block id="problem" overline={c.problem.overline} title={c.problem.title} summary={c.problem.summary}>
        <FeatureGrid
          items={c.problem.items.map((it, i) => {
            const Icon = PROBLEM_ICONS[i] ?? ChartLine;
            return { ...it, icon: <Icon size={20} weight="bold" /> };
          })}
        />
      </Block>

      <Block id="solution" overline={c.solution.overline} title={c.solution.title} summary={c.solution.summary}>
        {[invite, classes, studio].map((s, i) =>
          s ? (
            <Split
              key={s.src}
              reverse={i % 2 === 1}
              media={<BrowserFrame src={s.src} alt={s.alt} width={1366} height={768} className="shot" />}
            >
              <SplitPoint title={s.title} body={s.body} />
            </Split>
          ) : null,
        )}
      </Block>

      <Block id="features" band overline={c.features.overline} title={c.features.title} summary={c.features.summary}>
        <FeatureGrid
          cols={2}
          items={c.features.primary.map((it, i) => {
            const Icon = PRIMARY_ICONS[i] ?? Desktop;
            return { ...it, icon: <Icon size={20} weight="bold" /> };
          })}
        />
        <p className="fg-subhead">{c.features.moreTitle}</p>
        <FeatureGrid
          cols={2}
          items={c.features.more.map((it, i) => {
            const Icon = MORE_ICONS[i] ?? GridFour;
            return { ...it, icon: <Icon size={20} weight="bold" /> };
          })}
        />
      </Block>

      <Block id="see" overline={c.see.overline} title={c.see.title} summary={c.see.summary}>
        <SeeNever seeTitle={c.see.seeTitle} neverTitle={c.see.neverTitle} see={c.see.see} never={c.see.never} />
      </Block>

      <Block id="trust" overline={c.trust.overline} title={c.trust.title} summary={c.trust.summary}>
        <CheckList items={c.trust.items} />
      </Block>

      <CtaBand
        title={c.cta.title}
        summary={c.cta.summary}
        actions={
          <>
            <Button href={links.teacherWebApp} size="lg" iconRight={<ArrowSquareOut size={20} weight="bold" />}>
              Open the teacher app
            </Button>
            <Button to="/how-it-works" size="lg" variant="secondary">
              How it works
            </Button>
          </>
        }
      />
    </div>
  );
}
