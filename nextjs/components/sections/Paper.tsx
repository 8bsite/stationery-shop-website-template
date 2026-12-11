import PaperTabs from '@/components/ui/PaperTabs';

/** paper: a panel with four paper tabs (demo: Cotton rag, Kraft & recycled, Marbled, Washi), a stack of four photos and a detail panel with sizes, best for and price */
export default function Paper() {
  return (
    <section id="paper" data-8b-section="paper" aria-labelledby="paper-title">
      <div className="m-surface-2 pa-panel">
        <div className="pa-head">
          <h2 className="m-text-3" id="paper-title">The paper library. <span className="m-tone-2" data-8b-motion="ink" data-8b-split="words">Touch before you buy.</span></h2>
          <p className="m-text-6 pa-lead">Forty papers live in flat drawers behind the counter. Ask for a drawer and we lay the sheets out for you, with a pen to try them.</p>
        </div>
        <PaperTabs />
      </div>
    </section>
  );
}
