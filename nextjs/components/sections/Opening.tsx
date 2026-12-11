/** opening: one statement as the h1, a short story paragraph with two links, and a wide photo of a wall of pens and pencils (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-second">
        <h1 className="m-text-3 op-statement" id="opening-title">We stock what we would write with ourselves, and you can try all of it before it goes in the bag.</h1>
        <div className="op-story">
          <p className="m-text-6">Quire began in 2014 as one shelf of Italian notebooks inside a bookshop on Leith Walk. Today it fills a whole shopfront on Ash Row: cotton papers, pencils from three continents, a wall of inks and a counter where every nib can be tested. Nothing goes on a shelf until one of us has filled a page with it.</p>
          <div className="op-story__links">
            <a className="m-btn-4" href="#shelves">
              <span className="m-btn-4__label">See the shelves</span>
              <span className="m-btn-4__arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
            </a>
            {" "}
            <a className="m-link" href="#evenings">Thursday evenings at the shop</a>
          </div>
        </div>
        <figure className="op-shot" data-8b-motion="drift">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1704742689831-98f4eeb7d50a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3RhdGlvbmVyeSUyMHNob3AlMjBzaGVsdmVzfGVufDF8MHx8fDE3OTE0NjY4ODZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="A long wall of shelves filled with jars of coloured pens and pencils" width="1600" height="1067" />
        </figure>
      </div>
    </section>
  );
}
