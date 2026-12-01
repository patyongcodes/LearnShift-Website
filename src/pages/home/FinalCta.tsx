import { ChalkboardTeacher, DownloadSimple } from '@phosphor-icons/react';

import { Button } from '../../components/Button/Button';
import { Paty } from '../../components/Paty/Paty';
import { Tile } from '../../components/Tile/Tile';
import { links } from '../../config/links';
import { useT } from '../../i18n/useT';
import { Reveal } from '../../motion/Reveal';

export function FinalCta() {
  const { t } = useT();
  const s = t.home.final;
  return (
    <section className="section final" aria-labelledby="final-title">
      <div className="container">
        <Reveal>
          <Tile tone="paper" className="final__tile">
            <div className="final__copy">
              <h2 id="final-title" className="t-large-title">
                {s.title}
              </h2>
              <p className="t-lead final__body">{s.body}</p>
              <div className="final__ctas">
                <Button href={links.androidApk} size="lg" icon={<DownloadSimple size={20} weight="bold" />}>
                  {t.common.downloadAndroid}
                </Button>
                <Button href={links.teacherWebApp} size="lg" variant="secondary" icon={<ChalkboardTeacher size={20} weight="bold" />}>
                  {t.common.teacherWebApp}
                </Button>
              </div>
            </div>
            <div className="final__paty">
              <Paty size={200} pose="wave" label={t.common.paty} />
            </div>
          </Tile>
        </Reveal>
      </div>
    </section>
  );
}
