/** makers: a grid of ten maker tiles with name, city and craft (demo: Hollin Bindery, Orba, Merrow & Lane, Studio Kesh, Tidewell Mill and five more) */
export default function Makers() {
  return (
    <section id="makers" data-8b-section="makers" aria-labelledby="makers-title">
      <div className="mk-head">
        <h2 className="m-text-3" id="makers-title">Ten of our thirty-one makers, <span className="m-tone">most of them small.</span></h2>
        <p className="m-text">We buy direct, in small batches, from people who make one thing well.</p>
      </div>
      <ul className="mk-grid" data-8b-items=":scope > .mk-tile">
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Hollin Bindery</p>
          <p className="m-text-5 mk-place">Sheffield, notebooks</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Orba</p>
          <p className="m-text-5 mk-place">Lisbon, pencils</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Merrow &amp; Lane</p>
          <p className="m-text-5 mk-place">Bath, sealing wax</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Studio Kesh</p>
          <p className="m-text-5 mk-place">Porto, watercolour</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Tidewell Mill</p>
          <p className="m-text-5 mk-place">Somerset, cotton paper</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Fenwick Inks</p>
          <p className="m-text-5 mk-place">Glasgow, bottled ink</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Okabe Shiki</p>
          <p className="m-text-5 mk-place">Kyoto, washi</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Atelier Brune</p>
          <p className="m-text-5 mk-place">Lyon, marbled paper</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Hartshorn</p>
          <p className="m-text-5 mk-place">York, fountain pens</p>
        </li>
        <li className="mk-tile">
          <p className="m-text-4" data-8b-motion="ink" data-8b-split="words">Saltmarsh Press</p>
          <p className="m-text-5 mk-place">Leith, greeting cards</p>
        </li>
      </ul>
    </section>
  );
}
