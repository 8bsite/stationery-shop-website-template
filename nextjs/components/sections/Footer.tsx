import type { CSSProperties } from 'react';

/** footer: panel with a large wordmark, a tagline, three link columns (Shop, Services, Visit) and the copyright line with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="m-surface-2 ft-panel">
        <p className="m-text-3 ft-word" style={{ '--len': "5" } as CSSProperties}>Quire</p>
        <div className="ft-cols">
          <div className="ft-col">
            <span className="ft-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <p className="m-text-6 ft-tag">Stationers on Ash Row, Edinburgh, since 2014.</p>
          </div>
          <div className="ft-col">
            <span className="ft-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <p className="m-text-5 ft-label">Shop</p>
            <ul>
              <li>
                <a className="m-link" href="#shelves">The shelves</a>
              </li>
              <li>
                <a className="m-link" href="#paper">Paper library</a>
              </li>
              <li>
                <a className="m-link" href="#arrivals">New in</a>
              </li>
              <li>
                <a className="m-link" href="#makers">Our makers</a>
              </li>
            </ul>
          </div>
          <div className="ft-col">
            <span className="ft-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <p className="m-text-5 ft-label">Services</p>
            <ul>
              <li>
                <a className="m-link" href="#press">Letterpress printing</a>
              </li>
              <li>
                <a className="m-link" href="#club">The Monthly Quire</a>
              </li>
              <li>
                <a className="m-link" href="#evenings">Thursday evenings</a>
              </li>
              <li>
                <a className="m-link" href="#faq">Questions</a>
              </li>
            </ul>
          </div>
          <div className="ft-col">
            <span className="ft-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <p className="m-text-5 ft-label">Visit</p>
            <ul>
              <li>
                <a className="m-link" href="#visit">27 Ash Row, EH7 0AA</a>
              </li>
              <li>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quire.example">hello@quire.example</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ft-base">
          <p className="m-text-5">© 2026 Quire Stationers Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <a className="m-link" href="#opening">Back to the top</a>
        </div>
      </div>
    </footer>
  );
}
