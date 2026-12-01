import { CaretDown } from '@phosphor-icons/react';
import { useId, useState } from 'react';

import './Accordion.css';

type Item = { q: string; a: string };

/**
 * Accessible accordion: each question is a button with aria-expanded that
 * controls a labelled region. Height animates with the grid-template-rows
 * 0fr → 1fr technique, and is instant under reduced motion.
 */
export function Accordion({ items }: { items: Item[] }) {
  const base = useId().replace(/:/g, '');
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="acc">
      {items.map((it, i) => {
        const isOpen = open === i;
        const btn = `${base}-b${i}`;
        const panel = `${base}-p${i}`;
        return (
          <div key={it.q} className={`acc__item${isOpen ? ' is-open' : ''}`}>
            <h3 className="acc__h">
              <button
                id={btn}
                type="button"
                className="acc__btn"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{it.q}</span>
                <CaretDown size={20} weight="bold" className="acc__caret" aria-hidden="true" />
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={btn} className="acc__panel">
              <div className="acc__inner">
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
