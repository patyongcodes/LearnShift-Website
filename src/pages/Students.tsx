import {
  ArrowRight,
  Bridge,
  ChatsCircle,
  DownloadSimple,
  HandHeart,
  HourglassMedium,
  Island,
  Lock,
  MoonStars,
  PuzzlePiece,
  QrCode,
  Timer,
} from '@phosphor-icons/react';
import { lazy } from 'react';

import { Button } from '../components/Button/Button';
import { LazyMount } from '../components/LazyMount/LazyMount';
import { Block, CheckList, CtaBand, FeatureGrid, PageHero, SeeNever, Split, SplitPoint, SubNav, usePageTitle } from '../components/PageKit/PageKit';
import { PhoneFrame } from '../components/PhoneFrame/PhoneFrame';
import { links } from '../config/links';
import copy from '../content/students';
import { usePick, useT } from '../i18n/useT';
import { BreakScreen } from '../mockups/BreakScreen';
import { InsightsScreen } from '../mockups/InsightsScreen';
import { ModuleStudyScreen } from '../mockups/ModuleStudyScreen';
import { SkillsGraphScreen } from '../mockups/SkillsGraphScreen';
import { StudentHome } from '../mockups/StudentHome';
import { TutorScreen } from '../mockups/TutorScreen';
import './pages.css';

const IslaScene = lazy(() => import('../components/IslaScene/IslaScene').then((m) => ({ default: m.IslaScene })));

const PROBLEM_ICONS = [HourglassMedium, PuzzlePiece, Lock];
const FEATURE_ICONS = [Island, Bridge, HandHeart, QrCode, Timer, MoonStars];
const HIGHLIGHT_MOCKUPS = [SkillsGraphScreen, ModuleStudyScreen, TutorScreen, InsightsScreen];
const IDS = ['problem', 'solution', 'highlights', 'features', 'data', 'safety'];

export default function Students() {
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
            <Button href={links.androidApk} size="lg" icon={<DownloadSimple size={20} weight="bold" />}>
              {t.common.downloadAndroid}
            </Button>
            <Button to="/how-it-works" size="lg" variant="secondary" iconRight={<ArrowRight size={20} weight="bold" />}>
              {t.nav.how}
            </Button>
          </>
        }
        aside={
          <PhoneFrame width={280} label={t.common.todoScreen}>
            <StudentHome />
          </PhoneFrame>
        }
      />
      <SubNav label={c.hero.overline} items={IDS.map((id, i) => ({ id, label: c.nav[i] ?? id }))} />

      <Block id="problem" overline={c.problem.overline} title={c.problem.title} summary={c.problem.summary}>
        <FeatureGrid
          items={c.problem.items.map((it, i) => {
            const Icon = PROBLEM_ICONS[i] ?? Lock;
            return { ...it, icon: <Icon size={20} weight="bold" /> };
          })}
        />
      </Block>

      <Block id="solution" overline={c.solution.overline} title={c.solution.title} summary={c.solution.summary}>
        <Split
          media={
            <PhoneFrame width={280} label={c.solution.title}>
              <BreakScreen />
            </PhoneFrame>
          }
        >
          {c.solution.points.map((p) => (
            <SplitPoint key={p.title} {...p} />
          ))}
        </Split>
      </Block>

      <Block id="highlights" overline={c.highlights.overline} title={c.highlights.title} summary={c.highlights.summary}>
        {c.highlights.rows.map((row, i) => {
          const Screen = HIGHLIGHT_MOCKUPS[i] ?? SkillsGraphScreen;
          return (
            <Split
              key={row.title}
              reverse={i % 2 === 1}
              media={
                <PhoneFrame width={280} label={row.title}>
                  <Screen />
                </PhoneFrame>
              }
            >
              <SplitPoint title={row.title} body={row.body} />
              {row.points.map((p) => (
                <SplitPoint key={p.title} {...p} />
              ))}
            </Split>
          );
        })}
      </Block>

      <Block id="features" band overline={c.features.overline} title={c.features.title} summary={c.features.summary}>
        <div className="page-scene">
          <LazyMount aspectRatio="900 / 560">
            <IslaScene label={t.home.isla.sceneLabel} youLabel={t.home.isla.you} />
          </LazyMount>
        </div>
        <FeatureGrid
          items={c.features.items.map((it, i) => {
            const Icon = FEATURE_ICONS[i] ?? Island;
            return { ...it, icon: <Icon size={20} weight="bold" /> };
          })}
        />
      </Block>

      <Block id="data" overline={c.data.overline} title={c.data.title} summary={c.data.summary}>
        <SeeNever seeTitle={c.data.seeTitle} neverTitle={c.data.neverTitle} see={c.data.see} never={c.data.never} />
      </Block>

      <Block id="safety" overline={c.safety.overline} title={c.safety.title} summary={c.safety.summary}>
        <CheckList items={c.safety.items} />
        <p className="page-aside-note">
          <ChatsCircle size={18} weight="bold" aria-hidden="true" />
          {t.home.privacy.body}
        </p>
      </Block>

      <CtaBand
        title={c.cta.title}
        summary={c.cta.summary}
        actions={
          <>
            <Button href={links.androidApk} size="lg" icon={<DownloadSimple size={20} weight="bold" />}>
              {t.common.downloadAndroid}
            </Button>
            <Button to="/privacy" size="lg" variant="secondary">
              {t.nav.privacy}
            </Button>
          </>
        }
      />
    </>
  );
}
