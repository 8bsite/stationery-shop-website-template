// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const section = document.getElementById('opening');
    let measured = 0;
    motionKit.measure(() => motionKit.set(section, { '--opening-measured': ++measured }));
  });

  // scene-script:shelves
  motionKit.scene("shelves", () => {
    document.querySelectorAll('#shelves .sh-row').forEach(row => motionKit.track(row, 'top 60%', 'bottom 60%', progress => row.toggleAttribute('data-current', progress > 0 && progress < 1)));
  });

  // scene-script:press
  motionKit.scene("press", () => {
    { const stage = document.querySelector("#press .pr-stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "pr-stage-room"; space.className = "pr-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
    const section = document.getElementById('press'), stage = section.querySelector('.pr-stage'), row = section.querySelector('.pr-row');
    motionKit.measure(() => {
      const travel = Math.max(1, row.scrollWidth - stage.clientWidth), view = stage.clientWidth, origin = row.getBoundingClientRect().left;
      motionKit.set(section, { '--press-travel': `${travel}px` });
      section.querySelectorAll('.pr-step').forEach(step => {
        const box = step.getBoundingClientRect(), start = box.left - origin - view, end = start + box.width / 2 + view / 2;
        const held = at => Math.min(travel, Math.max(0, at)), shift = at => -10 * (1 - Math.min(1, Math.max(0, (at - start) / (end - start))));
        const from = held(start), to = Math.max(from + 1, held(end));
        motionKit.set(step, { '--press-shot-in': `${from}px`, '--press-shot-out': `${to}px`, '--press-shot-from': `${shift(from)}%`, '--press-shot-to': `${shift(to)}%` });
      });
    });
  });

  // scene-script:visit
  motionKit.scene("visit", () => {
    const address = document.getElementById('visit-title'), twin = address.cloneNode(true);
    twin.removeAttribute('id');
    twin.setAttribute('aria-hidden', 'true');
    twin.classList.add('vi-twin');
    address.closest('.vi-mark').prepend(twin);
  });
}
