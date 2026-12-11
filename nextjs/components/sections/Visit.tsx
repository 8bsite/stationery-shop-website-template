import type { CSSProperties } from 'react';
import VisitForm from '@/components/ui/VisitForm';

/** visit: the address as a large two-line heading, a photo, opening hours, address, phone and email, and a message form (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="vi-mark">
        <h2 className="m-text-3 vi-address" id="visit-title">
          <span className="vi-line" style={{ '--len': "11" } as CSSProperties}>27 Ash Row,</span>
          <span className="vi-line" style={{ '--len': "10" } as CSSProperties}>Edinburgh.</span>
        </h2>
      </div>
      <div className="vi-body">
        <div className="vi-info">
          <figure className="vi-shot" data-8b-motion="drift">
            <img src="https://images.unsplash.com/photo-1785482465334-cb980df4980c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJvb2tiaW5kaW5nfGVufDF8MHx8fDE3OTE0NjY5MTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60" alt="The back room of a busy paper workshop, with a woman working at a long desk among presses and stacked books" width="1600" height="900" loading="lazy" />
          </figure>
          <dl className="vi-facts">
            <div>
              <dt className="m-text-5">Opening hours</dt>
              <dd className="m-text">
                <span>Tuesday to Saturday, 10 to 6</span>
                <span>Sunday, 11 to 4</span>
                <span>Closed on Mondays</span>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Find us</dt>
              <dd className="m-text">
                <span>27 Ash Row, Edinburgh EH7 0AA</span>
                <span>Five minutes from the top of Leith Walk</span>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Call</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-5">Write</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quire.example">hello@quire.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <VisitForm />
      </div>
    </section>
  );
}
