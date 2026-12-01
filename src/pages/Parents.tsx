import { ArrowRight, ChartBar, DownloadSimple, Eye, ProhibitInset, ShieldCheck } from '@phosphor-icons/react';

import { Button } from '../components/Button/Button';
import { Block, CheckList, CtaBand, FeatureGrid, PageHero, SeeNever, Split, SplitPoint, SubNav, usePageTitle } from '../components/PageKit/PageKit';
import { PhoneFrame } from '../components/PhoneFrame/PhoneFrame';
import { ScrollExplorer, type ExplorerStep } from '../components/ScrollExplorer/ScrollExplorer';
import { links } from '../config/links';
import copy from '../content/parents';
import { usePick, useT } from '../i18n/useT';
import { GuardianHome } from '../mockups/GuardianHome';
import {
  GuardianAccountApprovalScreen,
  GuardianAlertsSocialScreen,
  GuardianBedtimeScreen,
  GuardianLimitsScreen,
  GuardianLockdownScreen,
  GuardianMultiChildScreen,
  GuardianProfileScreen,
  GuardianRequestFlowScreen,
  GuardianWeeklyScreen,
} from '../mockups/GuardianScreens';
import './pages.css';

const PROBLEM_ICONS = [ProhibitInset, Eye, ChartBar];
const EXPLORER_SCREENS = [
  GuardianWeeklyScreen,
  GuardianProfileScreen,
  GuardianBedtimeScreen,
  GuardianLockdownScreen,
  GuardianRequestFlowScreen,
  GuardianLimitsScreen,
  GuardianAlertsSocialScreen,
  GuardianAccountApprovalScreen,
  GuardianMultiChildScreen,
];
const IDS = ['problem', 'solution', 'features', 'see', 'trust'];

export default function Parents() {
  const c = usePick(copy);
  const { t } = useT();
  usePageTitle(c.meta);

  const explorerSteps: ExplorerStep[] = c.features.steps.map((s, i) => {
    const Screen = EXPLORER_SCREENS[i] ?? GuardianWeeklyScreen;
    return {
      ...s,
      callouts: s.callouts.map((co) => ({ ...co, side: co.side as 'left' | 'right' })),
      screen: <Screen />,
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
        aside={
          <PhoneFrame width={280} label={c.hero.overline}>
            <GuardianHome />
          </PhoneFrame>
        }
      />
      <SubNav label={c.hero.overline} items={IDS.map((id, i) => ({ id, label: c.nav[i] ?? id }))} />

      <Block id="problem" overline={c.problem.overline} title={c.problem.title} summary={c.problem.summary}>
        <FeatureGrid
          items={c.problem.items.map((it, i) => {
            const Icon = PROBLEM_ICONS[i] ?? Eye;
            return { ...it, icon: <Icon size={20} weight="bold" /> };
          })}
        />
      </Block>

      <Block id="solution" overline={c.solution.overline} title={c.solution.title} summary={c.solution.summary}>
        <Split reverse media={<LinkCode consent={c.solution.points[0]?.body ?? ''} />}>
          {c.solution.points.map((p) => (
            <SplitPoint key={p.title} {...p} />
          ))}
        </Split>
      </Block>

      <Block id="features" band overline={c.features.overline} title={c.features.title} summary={c.features.summary}>
        <ScrollExplorer steps={explorerSteps} phoneFirst ariaLabel={c.features.overline} />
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

/** The 6-digit link step, as a calm panel (sample code). */
function LinkCode({ consent }: { consent: string }) {
  return (
    <div className="linkcode" aria-hidden="true">
      <span className="linkcode__icon">
        <ShieldCheck size={22} weight="bold" />
      </span>
      <div className="linkcode__digits">
        {['4', '8', '2', '9', '1', '6'].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <p className="linkcode__consent">{consent}</p>
    </div>
  );
}
