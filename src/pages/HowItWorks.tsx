import {
  AndroidLogo,
  AppleLogo,
  ArrowRight,
  Browser,
  Calculator,
  CalendarCheck,
  Cpu,
  DownloadSimple,
  Hourglass,
  Robot,
  Tag,
  TreeStructure,
  TrendUp,
  UserCheck,
} from '@phosphor-icons/react';

import { BrowserFrame } from '../components/BrowserFrame/BrowserFrame';
import { Button } from '../components/Button/Button';
import { Block, CtaBand, FeatureGrid, PageHero, SubNav, usePageTitle } from '../components/PageKit/PageKit';
import { PrivacyWall } from '../components/PrivacyWall/PrivacyWall';
import { ScrollExplorer, type ExplorerStep } from '../components/ScrollExplorer/ScrollExplorer';
import { links } from '../config/links';
import copy from '../content/howItWorks';
import { usePick, useT } from '../i18n/useT';
import { BreakScreen } from '../mockups/BreakScreen';
import { SkillsGraphScreen } from '../mockups/SkillsGraphScreen';
import { TutorScreen } from '../mockups/TutorScreen';
import { IslaProgressScreen, PrivacyReceiptScreen, ScrollNudgeScreen } from '../mockups/WalkthroughScreens';
import './pages.css';

const IDS = ['walkthrough', 'roles-wall', 'detection', 'mastery', 'content', 'platforms'];

export default function HowItWorks() {
  const c = usePick(copy);
  const { t } = useT();
  usePageTitle(c.meta);
  const icons = (list: React.ElementType[]) => (items: { title: string; body: string }[]) =>
    items.map((it, i) => {
      const Icon = list[i] ?? Cpu;
      return { ...it, icon: <Icon size={20} weight="bold" /> };
    });

  const walkthroughSteps: ExplorerStep[] = c.walkthrough.steps.map((s) => {
    if (s.id === 'teacher') {
      return {
        ...s,
        kind: 'browser',
        screen: (
          <BrowserFrame
            src="/assets/screenshots/classes.png"
            alt={s.caption}
            width={1366}
            height={768}
            className="shot"
          />
        ),
      };
    }
    const screenMap: Record<string, React.ReactNode> = {
      scroll: <ScrollNudgeScreen />,
      break: <BreakScreen />,
      tutor: <TutorScreen />,
      skills: <SkillsGraphScreen />,
      progress: <IslaProgressScreen />,
      privacy: <PrivacyReceiptScreen />,
    };
    return {
      ...s,
      kind: 'phone',
      screen: screenMap[s.id] ?? <ScrollNudgeScreen />,
    };
  });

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
            <Button to="/privacy" size="lg" variant="secondary" iconRight={<ArrowRight size={20} weight="bold" />}>
              {t.nav.privacy}
            </Button>
          </>
        }
      />
      <SubNav label={c.hero.overline} items={IDS.map((id, i) => ({ id, label: c.nav[i] ?? id }))} />

      <Block id="walkthrough" overline={c.walkthrough.overline} title={c.walkthrough.title} summary={c.walkthrough.summary}>
        <ScrollExplorer steps={walkthroughSteps} numbered ariaLabel={c.walkthrough.overline} />
      </Block>

      <Block id="roles-wall" band overline={c.rolesWall.overline} title={c.rolesWall.title} summary={c.rolesWall.summary}>
        <PrivacyWall />
      </Block>

      <Block id="detection" overline={c.detection.overline} title={c.detection.title} summary={c.detection.summary}>
        <FeatureGrid items={icons([Hourglass, CalendarCheck, Cpu])(c.detection.items)} />
      </Block>

      <Block id="mastery" band overline={c.mastery.overline} title={c.mastery.title} summary={c.mastery.summary}>
        <FeatureGrid items={icons([Tag, TreeStructure, TrendUp])(c.mastery.items)} />
      </Block>

      <Block id="content" overline={c.content.overline} title={c.content.title} summary={c.content.summary}>
        <FeatureGrid items={icons([Robot, Calculator, UserCheck])(c.content.items)} />
      </Block>

      <Block id="platforms" band overline={c.platforms.overline} title={c.platforms.title} summary={c.platforms.summary}>
        <FeatureGrid items={icons([AndroidLogo, AppleLogo, Browser])(c.platforms.items)} />
      </Block>

      <CtaBand
        title={c.cta.title}
        summary={c.cta.summary}
        actions={
          <>
            <Button href={links.androidApk} size="lg" icon={<DownloadSimple size={20} weight="bold" />}>
              {t.common.downloadAndroid}
            </Button>
            <Button to="/faq" size="lg" variant="secondary">
              {t.nav.faq}
            </Button>
          </>
        }
      />
    </>
  );
}
