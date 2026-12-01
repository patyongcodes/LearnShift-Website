/**
 * The formal page system used by every page except Home: one section
 * pattern (overline, headline, one-sentence summary, content), a strict
 * 12-column grid, hairline dividers, restrained Bungee, consistent CTAs.
 */
import { Check, LockSimple } from '@phosphor-icons/react';
import { useEffect, useState, type ReactNode } from 'react';

import { useLenis } from '../../motion/useSmoothScroll';
import { Reveal } from '../../motion/Reveal';
import { Paty } from '../Paty/Paty';
import './PageKit.css';

/* ---------------- Page hero ---------------- */

export function PageHero({
  overline,
  title,
  summary,
  actions,
  aside,
}: {
  overline: string;
  title: string;
  summary: string;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className={`ph${aside ? ' ph--aside' : ''}`}>
      <div className="container g12 ph__grid">
        {/* Rendered immediately (no reveal): the headline is the page's largest
            paint, and hiding it behind a fade would delay LCP. */}
        <div className="ph__copy">
          <p className="t-overline ph__overline">{overline}</p>
          <h1 className="ph__title">{title}</h1>
          <p className="ph__summary">{summary}</p>
          {actions ? <div className="ph__actions">{actions}</div> : null}
        </div>
        {aside ? (
          <Reveal index={1} className="ph__aside">
            {aside}
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}

/* ---------------- Sticky sub-navigation ---------------- */

export type SubNavItem = { id: string; label: string };

/** Sticky in-page navigation for long pages. Tracks the section in view. */
export function SubNav({ items, label }: { items: SubNavItem[]; label: string }) {
  const lenis = useLenis();
  const [active, setActive] = useState(items[0]?.id ?? '');

  // Active = the last section whose top has passed ~35% of the viewport; the
  // first section when above them all. One rAF-throttled passive listener.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let current = items[0]?.id ?? '';
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = it.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  const go = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -128 });
    else el.scrollIntoView({ block: 'start' });
    el.focus({ preventScroll: true });
  };

  return (
    <nav className="subnav" aria-label={label}>
      <div className="container">
        <ul role="list" className="subnav__list">
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className="subnav__link"
                aria-current={active === i.id ? 'location' : undefined}
                onClick={(e) => go(e, i.id)}
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/* ---------------- Section block ---------------- */

export function Block({
  id,
  overline,
  title,
  summary,
  children,
  band,
}: {
  id: string;
  overline: string;
  title: string;
  summary?: string;
  children?: ReactNode;
  /** A quiet tinted band for emphasis sections. */
  band?: boolean;
}) {
  return (
    <section id={id} tabIndex={-1} className={`blk${band ? ' blk--band' : ''}`} aria-labelledby={`${id}-h`}>
      <div className="container">
        <Reveal className="blk__head">
          <p className="t-overline blk__overline">{overline}</p>
          <h2 id={`${id}-h`} className="blk__title">
            {title}
          </h2>
          {summary ? <p className="blk__summary">{summary}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/* ---------------- Content patterns ---------------- */

export type Feature = { icon: ReactNode; title: string; body: string };

/** Features on the 12-column grid (3 or 2 per row), separated by hairlines. */
export function FeatureGrid({ items, cols = 3 }: { items: Feature[]; cols?: 2 | 3 }) {
  return (
    <ul role="list" className={`fg fg--${cols}`}>
      {items.map((f, i) => (
        <Reveal as="li" index={i} key={f.title} className="fg__item">
          <span className="fg__icon" aria-hidden="true">
            {f.icon}
          </span>
          <h3 className="fg__title">{f.title}</h3>
          <p className="fg__body">{f.body}</p>
        </Reveal>
      ))}
    </ul>
  );
}

/** Text beside media (screenshot or phone), on a 12-column split. */
export function Split({ media, children, reverse }: { media: ReactNode; children: ReactNode; reverse?: boolean }) {
  return (
    <div className={`g12 split${reverse ? ' split--rev' : ''}`}>
      <Reveal className="split__text">{children}</Reveal>
      <Reveal index={1} className="split__media">
        {media}
      </Reveal>
    </div>
  );
}

export function SplitPoint({ title, body }: { title: string; body: string }) {
  return (
    <div className="split__point">
      <h3 className="fg__title">{title}</h3>
      <p className="fg__body">{body}</p>
    </div>
  );
}

/** Two lists side by side: what a role can see and what it never sees. */
export function SeeNever({
  seeTitle,
  neverTitle,
  see,
  never,
}: {
  seeTitle: string;
  neverTitle: string;
  see: string[];
  never: string[];
}) {
  return (
    <div className="g12 sn">
      <Reveal className="sn__col">
        <h3 className="sn__h">{seeTitle}</h3>
        <ul role="list" className="sn__list">
          {see.map((s) => (
            <li key={s}>
              <span className="sn__mark sn__mark--ok" aria-hidden="true">
                <Check size={13} weight="bold" />
              </span>
              {s}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal index={1} className="sn__col">
        <h3 className="sn__h">{neverTitle}</h3>
        <ul role="list" className="sn__list">
          {never.map((s) => (
            <li key={s}>
              <span className="sn__mark sn__mark--no" aria-hidden="true">
                <LockSimple size={13} weight="bold" />
              </span>
              {s}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

/** A plain checked list for trust and safety points. */
export function CheckList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul role="list" className="cl">
      {items.map((it, i) => (
        <Reveal as="li" index={i} key={it.title} className="cl__item">
          <span className="sn__mark sn__mark--ok" aria-hidden="true">
            <Check size={13} weight="bold" />
          </span>
          <div>
            <h3 className="fg__title">{it.title}</h3>
            <p className="fg__body">{it.body}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/** Closing call to action. Paty appears only as a small brand mark. */
export function CtaBand({ title, summary, actions }: { title: string; summary: string; actions: ReactNode }) {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="container">
        <Reveal className="cta__panel">
          <div className="cta__text">
            <Paty size={50} pose="still" className="cta__mark" />
            <h2 id="cta-h" className="blk__title">
              {title}
            </h2>
            <p className="blk__summary">{summary}</p>
          </div>
          <div className="cta__actions">{actions}</div>
        </Reveal>
      </div>
    </section>
  );
}

/** A labelled note for plans and targets, so nothing reads as a result. */
export function Note({ children }: { children: ReactNode }) {
  return <p className="note">{children}</p>;
}

/** Sets the document title for a page. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
