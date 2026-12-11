'use client';

import { Fragment, useRef, useState, type KeyboardEvent } from 'react';

const PAPERS = [
  {
    name: 'Cotton rag', note: '300 gsm, deckle edge',
    src: 'https://images.unsplash.com/photo-1740324974165-d5a075315e43?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aGFuZG1hZGUlMjBwYXBlcnxlbnwxfDJ8fHwxNzkxNDY2OTE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60',
    alt: 'Six swatches of handmade cotton paper in white and pale pink with torn edges', width: 1600, height: 1742,
    text: 'Made from cotton linters at a small mill in Somerset. Soft, strong and forgiving under a wet nib; the deckle is left as it came off the mould.',
    sizes: 'A4, A3 and half imperial', best: 'Fountain pens, watercolour, invitations', price: '£2.40 a sheet'
  },
  {
    name: 'Kraft & recycled', note: '120 gsm, by the sheet or roll',
    src: 'https://images.unsplash.com/photo-1737032958868-42ad072414e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBhcGVyJTIwc3RhY2slMjB0ZXh0dXJlfGVufDF8Mnx8fDE3OTE0NjY4ODh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60',
    alt: 'A close view of brown kraft paper with a soft mottled texture', width: 1600, height: 1600,
    text: 'Unbleached and honest. Takes pencil, brush pen and stamps beautifully, and wraps a parcel well enough to make it worth the post.',
    sizes: 'A3 sheets, 10 m rolls', best: 'Sketching, wrapping, notebook covers', price: '60p a sheet, £9 a roll'
  },
  {
    name: 'Marbled', note: '90 gsm, no two alike',
    src: 'https://images.unsplash.com/photo-1759783644690-ea0f956424e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGJvb2tiaW5kaW5nfGVufDF8MHx8fDE3OTE0NjY5MTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=740&q=60',
    alt: 'Red and pink marbled paper combed into feathered vertical patterns', width: 1600, height: 1067,
    text: 'Every sheet floated by hand on a bath of size in Florence, so no two are the same. Ask to see the drawer: there are usually around thirty.',
    sizes: '50 × 70 cm', best: 'Endpapers, covers, boxes', price: '£9 a sheet'
  },
  {
    name: 'Washi', note: '40 to 70 gsm, long fibre',
    src: 'https://images.unsplash.com/photo-1693592322106-efad975eb8ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGFuZG1hZGUlMjBwYXBlcnxlbnwxfDJ8fHwxNzkxNDY2OTE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60',
    alt: 'Overlapping sheets of blue, gold and plum Japanese paper printed with patterns', width: 1600, height: 1600,
    text: 'Long-fibred Japanese paper, thin enough to see light through and still hard to tear. Some sheets carry gold leaf pressed in at the mill.',
    sizes: '64 × 94 cm', best: 'Bookbinding, lampshades, wrapping', price: 'From £6 a sheet'
  }
];

const KEYS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** paper: the tab list, the photo stack and the detail panels; one paper is selected at a time */
export default function PaperTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = PAPERS.length;

  const select = (index: number, focus = false) => {
    setActive(index);
    if (focus) tabs.current[index]?.focus();
  };
  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = KEYS[event.key];
    if (step !== undefined) { event.preventDefault(); select((index + step + count) % count, true); }
    else if (event.key === 'Home') { event.preventDefault(); select(0, true); }
    else if (event.key === 'End') { event.preventDefault(); select(count - 1, true); }
  };

  return (
    <div className="pa-body">
      <div className="m-surface pa-tabs" role="tablist" aria-label="Papers in the library" data-8b-items=":scope > .pa-tab">
        {PAPERS.map((paper, i) => (
          <Fragment key={paper.name}>
            {i > 0 && " "}
            <button className="pa-tab" type="button" role="tab" id={`pa-tab-${i + 1}`} aria-selected={i === active} aria-controls={`pa-panel-${i + 1}`} tabIndex={i === active ? 0 : -1}
              ref={el => { tabs.current[i] = el; }} onClick={() => select(i)} onKeyDown={event => onKeyDown(event, i)}>
              <span className="m-text-4">{paper.name}</span>
              <span className="m-text-5">{paper.note}</span>
            </button>
          </Fragment>
        ))}
      </div>
      <figure className="pa-frame" data-8b-motion="drift">
        <div className="pa-stack" data-8b-items=":scope > img" data-ready="">
          {PAPERS.map((paper, i) => (
            <Fragment key={paper.name}>
              {i > 0 && " "}
              <img src={paper.src} alt={paper.alt} width={paper.width} height={paper.height} loading="lazy" data-active={i === active ? '' : undefined} />
            </Fragment>
          ))}
        </div>
      </figure>
      <div className="pa-details" data-8b-items=":scope > .pa-detail">
        {PAPERS.map((paper, i) => (
          <div className="pa-detail" role="tabpanel" id={`pa-panel-${i + 1}`} aria-labelledby={`pa-tab-${i + 1}`} hidden={i !== active} key={paper.name}>
            <p className="m-text-6">{paper.text}</p>
            <dl className="pa-specs">
              <div>
                <dt className="m-text-5">Sizes</dt>
                <dd className="m-text">{paper.sizes}</dd>
              </div>
              <div>
                <dt className="m-text-5">Best for</dt>
                <dd className="m-text">{paper.best}</dd>
              </div>
              <div>
                <dt className="m-text-5">Price</dt>
                <dd className="m-text">{paper.price}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
