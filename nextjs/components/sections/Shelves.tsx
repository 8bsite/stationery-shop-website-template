/** shelves: five shelves as a list beside a sticky plate of photos that wipe to the shelf in view (demo: Paper & card, Pens & ink, Notebooks, Post & sealing, Paint & drawing) (animation: scene:shelves) */
export default function Shelves() {
  return (
    <section id="shelves" data-8b-section="shelves" aria-labelledby="shelves-title">
      <div className="sh-head">
        <h2 className="m-text-3" id="shelves-title">Five shelves, <span className="m-tone" data-8b-motion="ink" data-8b-split="words">chosen by hand.</span></h2>
        <p className="m-text-6 sh-lead">Everything in the shop sits on one of five shelves. We keep each small enough to know by heart, and restock it from makers we have met.</p>
      </div>
      <div className="sh-body">
        <div className="sh-plate" data-8b-items=":scope > .sh-shot" data-8b-fixed="5">
          <figure className="sh-shot">
            <img src="https://images.unsplash.com/photo-1693592772086-e80960b134ed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGFuZG1hZGUlMjBwYXBlcnxlbnwxfDJ8fHwxNzkxNDY2OTE1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A fanned stack of thick white cotton paper with a textured surface" width="1600" height="1600" loading="lazy" />
          </figure>
          <figure className="sh-shot">
            <img src="https://images.unsplash.com/photo-1600025281679-e24ffc0deaab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aW5rJTIwYm90dGxlfGVufDF8MXx8fDE3OTE0NjY4OTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A bottle of black ink beside a pale fountain pen on white cloth" width="1600" height="2400" loading="lazy" />
          </figure>
          <figure className="sh-shot">
            <img src="https://images.unsplash.com/photo-1706314180277-c6f985d48c09?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bm90ZWJvb2tzJTIwc3RhY2t8ZW58MXwxfHx8MTc5MTQ2Njg4OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="Three hand-bound notebooks with orange, black and red covers stacked on a table" width="1600" height="2133" loading="lazy" />
          </figure>
          <figure className="sh-shot">
            <img src="https://images.unsplash.com/photo-1774891937529-7160a03edd61?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZW52ZWxvcGVzJTIwbGV0dGVycyUyMHdheCUyMHNlYWx8ZW58MXwwfHx8MTc5MTQ2NjkwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1120&amp;q=60" alt="White envelopes sealed with red wax on a wooden desk beside a wax warmer" width="1600" height="1067" loading="lazy" />
          </figure>
          <figure className="sh-shot">
            <img src="https://images.unsplash.com/photo-1723763877789-12dbf4a87d59?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d2F0ZXJjb2xvciUyMHBhaW50cyUyMGJydXNoZXN8ZW58MXwxfHx8MTc5MTQ2NjkyMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="Fine paint brushes laid beside a white porcelain palette" width="1600" height="2000" loading="lazy" />
          </figure>
        </div>
        <ol className="sh-list" data-8b-items=":scope > .sh-row" data-8b-fixed="5">
          <li className="sh-row">
            <span className="sh-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <h3 className="m-text-3 sh-title">Paper &amp; card</h3>
            <p className="m-text sh-note">Cotton rag, laid, kraft and Japanese papers by the sheet, card from 120 to 600 gsm and envelopes to match.</p>
          </li>
          <li className="sh-row">
            <span className="sh-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <h3 className="m-text-3 sh-title">Pens &amp; ink</h3>
            <p className="m-text sh-note">Fountain pens to try at the counter, dip pens, fineliners and a wall of forty bottled inks.</p>
          </li>
          <li className="sh-row">
            <span className="sh-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <h3 className="m-text-3 sh-title">Notebooks</h3>
            <p className="m-text sh-note">Hand-bound, stitched and lay-flat books in every ruling: plain, lined, squared and dotted.</p>
          </li>
          <li className="sh-row">
            <span className="sh-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <h3 className="m-text-3 sh-title">Post &amp; sealing</h3>
            <p className="m-text sh-note">Writing sets, envelopes, sealing wax, brass seals and stamps for the letters people keep.</p>
          </li>
          <li className="sh-row">
            <span className="sh-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="94%" />
            <h3 className="m-text-3 sh-title">Paint &amp; drawing</h3>
            <p className="m-text sh-note">Pencils in every grade, watercolour pans, sable brushes and sketchbooks that take a wash.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
