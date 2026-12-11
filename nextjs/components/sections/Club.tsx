/** club: a panel with three subscription tiers, each with a price, a line, a list and a button (demo: Pocket £12, Desk £24 marked Most chosen, Studio £45) (animation: scene:club) */
export default function Club() {
  return (
    <section id="club" data-8b-section="club" aria-labelledby="club-title">
      <div className="m-surface-2 cl-panel">
        <div className="cl-head">
          <h2 className="m-text-3" id="club-title">The Monthly Quire. <span className="m-tone-2" data-8b-motion="ink" data-8b-split="words">Paper by post.</span></h2>
          <p className="m-text-6 cl-lead">A parcel of paper, ink and one small surprise, posted on the first Friday of every month. Pause or stop it whenever you like.</p>
        </div>
        <ul className="cl-tiers" data-8b-items=":scope > .cl-tier">
          <li className="m-surface-3 cl-tier">
            <div className="cl-top">
              <h3 className="m-text-4">Pocket</h3>
            </div>
            <p className="cl-price">
              <span className="m-text-3">£12</span>
              <span className="m-text-5">a month</span>
            </p>
            <p className="m-text cl-desc">Something small to write in, every month.</p>
            <ul className="cl-list">
              <li className="m-text">An A6 notebook or pad</li>
              <li className="m-text">A pen refill or a pencil</li>
              <li className="m-text">A set of four postcards</li>
            </ul>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Choose Pocket</span>
              <span className="m-btn__arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
            </a>
          </li>
          <li className="m-surface-3 cl-tier cl-tier--lead">
            <div className="cl-top">
              <h3 className="m-text-4">Desk</h3>
              <span className="m-badge">Most chosen</span>
            </div>
            <p className="cl-price">
              <span className="m-text-3">£24</span>
              <span className="m-text-5">a month</span>
            </p>
            <p className="m-text cl-desc">The full parcel, for a desk that gets used.</p>
            <ul className="cl-list">
              <li className="m-text">An A5 notebook</li>
              <li className="m-text">A bottle of ink or a pen</li>
              <li className="m-text">Ten sheets from the paper library</li>
              <li className="m-text">10% off everything in the shop</li>
            </ul>
            {" "}
            <a className="m-btn-4" href="#visit">
              <span className="m-btn-4__label">Choose Desk</span>
              <span className="m-btn-4__arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
            </a>
          </li>
          <li className="m-surface-3 cl-tier">
            <div className="cl-top">
              <h3 className="m-text-4">Studio</h3>
            </div>
            <p className="cl-price">
              <span className="m-text-3">£45</span>
              <span className="m-text-5">a month</span>
            </p>
            <p className="m-text cl-desc">For people who make things out of paper.</p>
            <ul className="cl-list">
              <li className="m-text">Everything in Desk</li>
              <li className="m-text">A letterpress print each season</li>
              <li className="m-text">One Thursday evening a quarter</li>
              <li className="m-text">First pick of new arrivals</li>
            </ul>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Choose Studio</span>
              <span className="m-btn__arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
