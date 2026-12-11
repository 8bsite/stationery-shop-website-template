'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#shelves', label: 'Shelves' },
  { href: '#paper', label: 'Paper library' },
  { href: '#arrivals', label: 'New in' },
  { href: '#press', label: 'Printing' },
  { href: '#club', label: 'The club' },
  { href: '#evenings', label: 'Evenings' }
];

/** navigation: top bar that hides on scroll down, and a full-screen menu on phones */
export default function NavBar() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpenState] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, step = y - last;
      last = y;
      if (!step) return;
      travel = Math.sign(step) === Math.sign(travel) ? travel + step : step;
      if (y < 160) setHidden(false);
      else if (travel > 24) setHidden(true);
      else if (travel < -24) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const setOpen = (value: boolean, refocus = true) => {
    setOpenState(value);
    if (value) {
      window.motionKit?.wheel?.stop();
      // The menu is still hidden until React commits: show it first, then move focus.
      requestAnimationFrame(() => menu.current?.querySelector('a')?.focus());
    } else {
      window.motionKit?.wheel?.start();
      if (refocus) button.current?.focus();
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header id="navigation" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <div className="nav__bar">
        <a className="nav__logo" href="#opening" aria-label="Quire, back to the top">
          <span className="nav__mark" aria-hidden="true" />
          <span className="nav__word">Quire</span>
        </a>
        {" "}
        <nav className="nav__pill" aria-label="Main">
          <ul>
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link-2" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#visit">
          <span className="m-btn__label">Visit the shop</span>
          <span className="m-btn__arrow" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="16" height="16">
              <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </a>
        {" "}
        <button className="m-icon nav__menu" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="menu" ref={button} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M2 5h12M2 11h12" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
      <div className="menu" id="menu" hidden={!open} ref={menu} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false, false); }}>
        <div className="menu__top">
          <span className="menu__word">Quire</span>
          {" "}
          <button className="m-icon menu__close" type="button" aria-label="Close the menu" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        <ul className="menu__links">
          {[...LINKS, { href: '#visit', label: 'Visit' }].map(link => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <p className="m-text menu__foot">27 Ash Row, Edinburgh. Open Tuesday to Sunday.</p>
      </div>
    </header>
  );
}
