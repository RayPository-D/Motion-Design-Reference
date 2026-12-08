// Coverage check (motion rule 12): proves a showcase surface fills the whole frame on every frame.
// Paste into the page with the browser javascript tool after editing the three settings below.
// It puts an invisible box over the surface's full grid area (inside the transformed rig, so it
// follows every tilt, scale and fly), then samples points along all four frame edges every frame.
// Gaps between tiles don't count as empty; only points outside the whole grid do.
(() => {
  const RIG = '#wallRig';                 // the transformed element that holds the tiles
  const FROM = 15.0, TO = 20.45;          // the time range when the surface must be full
  // The grid's bounds in the rig's own coordinates (left, top, width, height).
  // For a grid of COLS x ROWS tiles, centred on column CC / row CR, with pitch PX/PY and tile TW x TH:
  //   left = -CC*PX - TW/2, top = -CR*PY - TH/2, width = (COLS-1)*PX + TW, height = (ROWS-1)*PY + TH
  const BOX = { left: -6 * 324 - 150, top: -9 * 399 - 187.5, width: 12 * 324 + 300, height: 20 * 399 + 375 };

  const rig = document.querySelector(RIG), g = document.createElement('div');
  Object.assign(g.style, { position: 'absolute', left: BOX.left + 'px', top: BOX.top + 'px', width: BOX.width + 'px', height: BOX.height + 'px' });
  rig.prepend(g);
  const st = document.querySelector('#stage'), r = st.getBoundingClientRect(), k = r.width / 1080;
  const pts = [];
  for (let x = 5; x <= 1075; x += 107) pts.push([x, 5], [x, 1915]);
  for (let y = 5; y <= 1915; y += 191) pts.push([5, y], [1075, y]);
  const bad = [];
  for (let f = Math.ceil(FROM * 30); f <= Math.floor(TO * 30); f++) {
    const t = f / 30; render(t);
    const miss = pts.filter(([x, y]) => !document.elementsFromPoint(r.left + x * k, r.top + y * k).includes(g));
    if (miss.length) bad.push(t.toFixed(2) + 's empty at ' + miss.slice(0, 4).map(p => p.join(',')).join(' '));
  }
  g.remove();
  return bad.length ? bad.slice(0, 12).join('\n') + `\n(${bad.length} frames with empty edges)` : 'full: the surface covers the frame on every frame';
})();
