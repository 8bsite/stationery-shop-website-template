import type { CSSProperties } from 'react';

/** evenings: three workshop cards with photo, date, title, text, price and a Book a place link (demo: an italic hand, a Coptic notebook, a watercolour field journal) (animation: scene:evenings) */
export default function Evenings() {
  return (
    <section id="evenings" data-8b-section="evenings" aria-labelledby="evenings-title">
      <div className="ev-head">
        <h2 className="m-text-3" id="evenings-title">Thursday evenings <span className="m-tone">at the shop.</span></h2>
        <p className="m-text-6 ev-lead" data-8b-motion="ink" data-8b-split="words">Once a week we push the tables together, put the kettle on and teach one thing properly. Eight places, every material included.</p>
      </div>
      <ul className="ev-cards" data-8b-items=":scope > .ev-card" data-8b-fixed="3">
        <li className="m-surface ev-card" style={{ '--evenings-figure-ev-shot-img-translate-from-2': "-5%" } as CSSProperties}>
          <figure className="ev-shot">
            <img src="https://images.unsplash.com/photo-1597401989360-07ff2c24c8d2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FsbGlncmFwaHklMjB3b3Jrc2hvcHxlbnwxfDB8fHwxNzkxNDY2OTExfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A hand writing tall black letters with a broad nib on brown paper" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="ev-body">
            <p className="m-text-5 ev-when">
              <time dateTime="2026-10-15T18:30">Thursday 15 October, 6.30 pm</time>
            </p>
            <h3 className="m-text-4">An italic hand for beginners</h3>
            <p className="m-text">Broad nibs, guidelines and patient repetition. You leave with a pen and a page you are proud of.</p>
            <div className="ev-foot">
              <p className="m-text">£35, eight places</p>
              <a className="m-link" href="#visit">Book a place</a>
            </div>
          </div>
        </li>
        <li className="m-surface ev-card" style={{ '--evenings-figure-ev-shot-img-translate-from-2': "-7%" } as CSSProperties}>
          <figure className="ev-shot">
            <img src="https://images.unsplash.com/photo-1730998043691-2f47aabf24c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGJvb2tiaW5kaW5nfGVufDF8MHx8fDE3OTE0NjY5MTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A tall stack of hand-stitched booklets with red-edged spines" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="ev-body">
            <p className="m-text-5 ev-when">
              <time dateTime="2026-10-22T18:30">Thursday 22 October, 6.30 pm</time>
            </p>
            <h3 className="m-text-4">Stitch a Coptic notebook</h3>
            <p className="m-text">Fold, punch and sew a lay-flat book with an exposed spine, covered in a paper of your choice.</p>
            <div className="ev-foot">
              <p className="m-text">£48, eight places</p>
              <a className="m-link" href="#visit">Book a place</a>
            </div>
          </div>
        </li>
        <li className="m-surface ev-card" style={{ '--evenings-figure-ev-shot-img-translate-from-2': "-9%" } as CSSProperties}>
          <figure className="ev-shot">
            <img src="https://images.unsplash.com/photo-1605972714437-d15729197593?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d2F0ZXJjb2xvciUyMHBhaW50cyUyMGJydXNoZXN8ZW58MXwxfHx8MTc5MTQ2NjkyMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="A watercolour sketch of red flowers on white paper beside a jar of water" width="1600" height="2400" loading="lazy" />
          </figure>
          <div className="ev-body">
            <p className="m-text-5 ev-when">
              <time dateTime="2026-10-29T18:30">Thursday 29 October, 6.30 pm</time>
            </p>
            <h3 className="m-text-4">A watercolour field journal</h3>
            <p className="m-text">Mix a travel palette, learn three washes and start a sketchbook you will actually carry.</p>
            <div className="ev-foot">
              <p className="m-text">£40, eight places</p>
              <a className="m-link" href="#visit">Book a place</a>
            </div>
          </div>
        </li>
      </ul>
    </section>
  );
}
