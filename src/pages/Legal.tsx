import { Warning } from '@phosphor-icons/react';

import { PageHero, usePageTitle } from '../components/PageKit/PageKit';
import { links } from '../config/links';
import copy from '../content/legal';
import { usePick } from '../i18n/useT';
import { useLenis } from '../motion/useSmoothScroll';
import './pages.css';

/** Long-form legal layout with a sticky table of contents. Bodies are TODO placeholders. */
export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const doc = usePick(copy)[kind];
  usePageTitle(doc.meta);
  const lenis = useLenis();
  const id = (i: number) => `${kind}-s${i + 1}`;

  const go = (e: React.MouseEvent, target: string) => {
    const el = document.getElementById(target);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -96 });
    else el.scrollIntoView();
    el.focus({ preventScroll: true });
  };

  return (
    <>
      <PageHero overline={doc.overline} title={doc.title} summary={doc.summary} />
      <div className="blk legal">
        <div className="container g12">
          <nav className="legal__toc" aria-label={doc.toc}>
            <p className="t-overline">{doc.toc}</p>
            <ol>
              {doc.sections.map((s, i) => (
                <li key={s}>
                  <a href={`#${id(i)}`} onClick={(e) => go(e, id(i))}>
                    {s}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="legal__body">
            <p className="legal__updated">{doc.updated}</p>
            {/* TODO: replace with the final reviewed text. */}
            <p className="legal__draft">
              <Warning size={18} weight="bold" aria-hidden="true" />
              {doc.draft}
            </p>
            {doc.sections.map((s, i) => (
              <section key={s} id={id(i)} tabIndex={-1} className="legal__sec" aria-labelledby={`${id(i)}-h`}>
                <h2 id={`${id(i)}-h`}>
                  {i + 1}. {s}
                </h2>
                <p>
                  {doc.placeholder}
                  {i === doc.sections.length - 1 ? (
                    <>
                      {' '}
                      <a href={`mailto:${links.contactEmail}`}>{links.contactEmail}</a>
                    </>
                  ) : null}
                </p>
              </section>
            ))}
          </article>
        </div>
      </div>
    </>
  );
}
