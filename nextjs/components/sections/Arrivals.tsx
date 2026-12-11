/** arrivals: a sticky heading and button beside four new-arrival cards with photo, name, price, maker and date (demo: notebook £24, pencil set £14, seal kit £32, watercolour tin £38) (animation: scene:arrivals) */
export default function Arrivals() {
  return (
    <section id="arrivals" data-8b-section="arrivals" aria-labelledby="arrivals-title">
      <div className="ar-grid">
        <div className="ar-side">
          <h2 className="m-text-3" id="arrivals-title">New on <span className="m-tone" data-8b-motion="ink" data-8b-split="words">the shelves.</span></h2>
          <p className="m-text ar-note">Four things that came in over the last fortnight. Runs are small: when they are gone, we wait for the maker's next batch.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Ask us to hold one</span>
            <span className="m-btn__arrow" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="16" height="16">
                <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
          </a>
        </div>
        <ul className="ar-list" data-8b-items=":scope > .ar-card">
          <li className="ar-card">
            <figure className="ar-shot">
              <img src="https://images.unsplash.com/photo-1709158997589-c547225f86f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Ym9va2JpbmRpbmd8ZW58MXwwfHx8MTc5MTQ2NjkxM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=880&amp;q=60" alt="The corner of a black cloth-bound notebook with a leather bookmark between the pages" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="ar-meta">
              <h3 className="m-text-4">Linen-bound A5 notebook</h3>
              <p className="m-text-4 ar-price">£24</p>
              <p className="m-text-5 ar-maker">Hollin Bindery, Sheffield</p>
              <p className="m-text-5 ar-date">
                <time dateTime="2026-10-06">In since 6 October</time>
              </p>
            </div>
          </li>
          <li className="ar-card">
            <figure className="ar-shot">
              <img src="https://images.unsplash.com/photo-1664260820887-c71c216fc995?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGVuY2lscyUyMGRlc2t8ZW58MXwwfHx8MTc5MTQ2NjkwNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=880&amp;q=60" alt="A sharpened black pencil lying across an ochre notebook" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="ar-meta">
              <h3 className="m-text-4">Graphite set, six grades</h3>
              <p className="m-text-4 ar-price">£14</p>
              <p className="m-text-5 ar-maker">Orba, Lisbon</p>
              <p className="m-text-5 ar-date">
                <time dateTime="2026-10-03">In since 3 October</time>
              </p>
            </div>
          </li>
          <li className="ar-card">
            <figure className="ar-shot">
              <img src="https://images.unsplash.com/photo-1774891937498-6020acda63f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZW52ZWxvcGVzJTIwbGV0dGVycyUyMHdheCUyMHNlYWx8ZW58MXwwfHx8MTc5MTQ2NjkwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=880&amp;q=60" alt="Three white envelopes closed with red wax seals on a dark wooden table" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="ar-meta">
              <h3 className="m-text-4">Wax and brass seal kit</h3>
              <p className="m-text-4 ar-price">£32</p>
              <p className="m-text-5 ar-maker">Merrow &amp; Lane, Bath</p>
              <p className="m-text-5 ar-date">
                <time dateTime="2026-10-01">In since 1 October</time>
              </p>
            </div>
          </li>
          <li className="ar-card">
            <figure className="ar-shot">
              <img src="https://images.unsplash.com/photo-1654105731580-19fc989c7132?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2F0ZXJjb2xvciUyMHBhaW50cyUyMGJydXNoZXN8ZW58MXwxfHx8MTc5MTQ2NjkyMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="An open tin of watercolour pans with a brush and a jar of water" width="1600" height="2133" loading="lazy" />
            </figure>
            <div className="ar-meta">
              <h3 className="m-text-4">Travel watercolour tin</h3>
              <p className="m-text-4 ar-price">£38</p>
              <p className="m-text-5 ar-maker">Studio Kesh, Porto</p>
              <p className="m-text-5 ar-date">
                <time dateTime="2026-09-29">In since 29 September</time>
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
