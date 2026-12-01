import { AndroidLogo, AppleLogo, ArrowSquareOut, Browser, DownloadSimple } from '@phosphor-icons/react';

import { Button } from '../components/Button/Button';
import { Block, PageHero, usePageTitle } from '../components/PageKit/PageKit';
import { QrCode } from '../components/QrCode/QrCode';
import { isPlaceholder, links } from '../config/links';
import copy from '../content/download';
import { usePick } from '../i18n/useT';
import { Reveal } from '../motion/Reveal';
import './pages.css';

export default function Download() {
  const c = usePick(copy);
  usePageTitle(c.meta);
  const o = c.options;
  const apkPending = isPlaceholder(links.androidApk);

  return (
    <>
      <PageHero overline={c.hero.overline} title={c.hero.title} summary={c.hero.summary} />

      <Block id="options" overline={o.overline} title={o.title} summary={o.summary}>
        <ul role="list" className="dl">
          <Reveal as="li" index={0} className="dl__opt">
            <span className="fg__icon" aria-hidden="true">
              <AndroidLogo size={20} weight="bold" />
            </span>
            <h3 className="dl__title">{o.android.title}</h3>
            <p className="fg__body">{o.android.body}</p>
            <QrCode value={links.androidApk} label={o.android.qr} pendingText={o.qrPending} />
            {/* TODO: replace links.androidApk in src/config/links.ts with the hosted APK URL. */}
            <Button href={links.androidApk} icon={<DownloadSimple size={18} weight="bold" />} download>
              {o.android.cta}
            </Button>
            {apkPending ? <p className="dl__pending">{o.android.pending}</p> : null}
          </Reveal>
          <Reveal as="li" index={1} className="dl__opt dl__opt--muted">
            <span className="fg__icon" aria-hidden="true">
              <AppleLogo size={20} weight="bold" />
            </span>
            <h3 className="dl__title">{o.ios.title}</h3>
            <p className="fg__body">{o.ios.body}</p>
            <QrCode value={links.iosAppStore ?? ''} label={o.ios.title} pendingText={o.qrPending} />
            <span className="dl__soon">{o.ios.cta}</span>
          </Reveal>
          <Reveal as="li" index={2} className="dl__opt">
            <span className="fg__icon" aria-hidden="true">
              <Browser size={20} weight="bold" />
            </span>
            <h3 className="dl__title">{o.teacher.title}</h3>
            <p className="fg__body">{o.teacher.body}</p>
            <QrCode value={links.teacherWebApp} label={o.teacher.qr} pendingText={o.qrPending} />
            <Button href={links.teacherWebApp} variant="secondary" iconRight={<ArrowSquareOut size={18} weight="bold" />}>
              {o.teacher.cta}
            </Button>
          </Reveal>
        </ul>
      </Block>

      <Block id="setup" band overline={c.setup.overline} title={c.setup.title} summary={c.setup.summary}>
        <ol className="flow flow--3" role="list">
          {c.setup.items.map((s, i) => (
            <Reveal as="li" index={i} key={s.title} className="flow__step">
              <span className="flow__n" aria-hidden="true">
                {i + 1}
              </span>
              <span className="flow__title">{s.title}</span>
              <span className="flow__body">{s.body}</span>
            </Reveal>
          ))}
        </ol>
      </Block>
    </>
  );
}
