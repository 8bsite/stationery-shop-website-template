/** press: a pinned horizontal row: an intro with a button, then four steps with photos (demo: choose stock and set type, proof, print by hand, wrap and collect) (animation: scene:press) */
export default function Press() {
  return (
    <section id="press" data-8b-section="press" aria-labelledby="press-title">
      <div className="pr-stage">
        <div className="pr-row">
          <div className="pr-intro">
            <h2 className="m-text-3" id="press-title">Printed to order, <span className="m-tone" data-8b-motion="ink" data-8b-split="words">in the back room.</span></h2>
            <p className="m-text-6">Letterpress cards, invitations and notepaper on a 1960s platen press. Small runs from fifty sheets, in four steps.</p>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Start a print order</span>
              <span className="m-btn__arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
            </a>
          </div>
          <ol className="pr-track" data-8b-items=":scope > .pr-step">
            <li className="pr-step">
              <figure className="pr-shot">
                <img src="https://images.unsplash.com/photo-1699662585308-fcb113a0a4ba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bGV0dGVycHJlc3MlMjBwcmludGluZ3xlbnwxfDB8fHwxNzkxNDY2OTA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Mirrored metal type spelling a word, locked up and ready for the press" width="1600" height="1067" loading="lazy" />
              </figure>
              <div className="pr-copy">
                <p className="m-text-5 pr-num">Step 1</p>
                <div>
                  <h3 className="m-text-4">Choose a stock, set the type</h3>
                  <p className="m-text">Pick a board from the paper library. We set your words in metal or wood type, or make a plate from your own drawing.</p>
                </div>
              </div>
            </li>
            <li className="pr-step">
              <figure className="pr-shot">
                <img src="https://images.unsplash.com/photo-1650341083170-dd771d4c1a35?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGV0dGVycHJlc3MlMjBwcmludGluZ3xlbnwxfDB8fHwxNzkxNDY2OTA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Rows of wooden letters set in the bed of a printing press" width="1600" height="1071" loading="lazy" />
              </figure>
              <div className="pr-copy">
                <p className="m-text-5 pr-num">Step 2</p>
                <div>
                  <h3 className="m-text-4">Proof and adjust</h3>
                  <p className="m-text">A proof reaches you within three working days. We change spacing, colour and position until it is right.</p>
                </div>
              </div>
            </li>
            <li className="pr-step">
              <figure className="pr-shot">
                <img src="https://images.unsplash.com/photo-1650341083304-7a151bc64f7a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bGV0dGVycHJlc3MlMjBwcmludGluZ3xlbnwxfDB8fHwxNzkxNDY2OTA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Large wooden type inked and locked into the bed of a press" width="1600" height="1071" loading="lazy" />
              </figure>
              <div className="pr-copy">
                <p className="m-text-5 pr-num">Step 3</p>
                <div>
                  <h3 className="m-text-4">Print by hand</h3>
                  <p className="m-text">Every sheet is fed into the press by hand, one colour at a time. Expect a soft, deep bite into the paper.</p>
                </div>
              </div>
            </li>
            <li className="pr-step">
              <figure className="pr-shot">
                <img src="https://images.unsplash.com/photo-1766512442064-0ffc39ce866f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8a3JhZnQlMjBwYXBlciUyMHBhcmNlbHxlbnwxfDB8fHwxNzkxNDY2OTIwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Kraft boxes tied with red and white twine and a handwritten tag" width="1600" height="1067" loading="lazy" />
              </figure>
              <div className="pr-copy">
                <p className="m-text-5 pr-num">Step 4</p>
                <div>
                  <h3 className="m-text-4">Wrap and collect</h3>
                  <p className="m-text">Wrapped in tissue and kraft, ready to collect on Ash Row, or posted anywhere in the UK.</p>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
