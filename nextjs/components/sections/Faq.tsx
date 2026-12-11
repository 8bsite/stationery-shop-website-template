/** faq: six questions and answers as native <details> rows with a sticky heading and phone and email links */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-side">
        <h2 className="m-text-3" id="faq-title">Questions <span className="m-tone">at the counter.</span></h2>
        <p className="m-text">Anything else: call <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a> or write to <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quire.example">hello@quire.example</a>.</p>
      </div>
      <div className="fq-list" data-8b-items=":scope > .fq-item">
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Can I try a pen before I buy it?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-answer">Yes. Every pen we sell has a tester at the counter, with a pad of the papers we stock. Bring your own notebook if you want to see how a nib behaves on it.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Do you post outside the UK?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-answer">We post across the UK in two to three working days and to most of Europe in about a week. Bottled ink cannot fly, so it travels by road only.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Can you repair a fountain pen?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-answer">We clean, flush and adjust nibs in the shop, usually while you wait. Older pens that need new sacs or parts go to a restorer we trust in York.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Can I pause the Monthly Quire?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-answer">Pause, skip or stop it by email before the last Monday of the month. Nothing is charged for a month you skip.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">How small can a print run be?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-answer">Fifty cards or sheets is our smallest run. Most wedding orders fall between eighty and two hundred.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
        </details>
        <details className="fq-item">
          <summary>
            <span className="m-text-4">Are the evenings for complete beginners?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq-answer">Yes. Every evening starts from the first stroke, and every material is included in the price.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
        </details>
      </div>
    </section>
  );
}
