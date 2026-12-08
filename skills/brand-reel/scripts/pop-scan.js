// Pop scan: finds visible things that appear or vanish in a single frame.
// Paste the whole file into the page with the browser javascript tool. It needs:
//   - a global render(t)
//   - a numeric DUR
//   - a stage element #stage, whose direct children are the scene layers (later = on top)
// It steps the timeline at 30 fps.
//
// It reports:
//   OUT: painted, on screen and visible (opacity > .3) one frame, then hidden the next
//        (display none, or opacity about 0). Shrinking to nothing, or moving out of a
//        clip, is not reported.
//   IN:  hidden one frame; the next frame already at more than 60% opacity, at least
//        70% of its size 0.3 s later, and not touching the stage edge (so not sliding in).
//   FAST: on screen, and opacity jumps by more than a third between two frames (for example a pop
//        whose opacity comes from its bouncy scale). Fix it with a separate opacity ramp of at least ~0.25 s.
//        FAST also checks elements inside clips. An IN/OUT hit on the same frame repeats it.
// It ignores:
//   - elements that paint nothing (empty wrappers, rigs, containers)
//   - words inside masked caption lines (.cap), which leave by moving out of their mask
//   - anything inside an ancestor with a clip-path (iris or wipe transitions are intended cuts)
//   - anything covered by a full-stage opaque layer above it
// Visible area is clipped by every ancestor with overflow other than visible
// (a phone screen, a card window).
//
// Known limitation: things revealed by many separate covering pieces (a block or bars
// reveal) can show up as IN hits. Screenshot them to confirm they're hidden behind the pieces.
//
// Every remaining hit is a violation of motion-rules.md rules 1-2. The only exceptions
// are a deliberate full-frame cut transition and a pixel-aligned handoff. Screenshot each
// hit at t-1 frame and t to confirm, and justify any you keep.
(() => {
  const st = document.querySelector('#stage');
  const layers = [...st.children];
  const alpha = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return 0; const a = m[1].split(',').map(Number)[3]; return a === undefined ? 1 : a; };
  const paints = e => {
    if (/^(IMG|svg|VIDEO|CANVAS)$/.test(e.tagName)) return true;
    if ([...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return true;
    const cs = getComputedStyle(e);
    return alpha(cs.backgroundColor) > .05 || cs.backgroundImage !== 'none' || parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== 'none';
  };
  const els = [...st.querySelectorAll('*')].filter(e =>
    !(e instanceof SVGElement && e.tagName !== 'svg') && !e.closest('.cap') && paints(e));
  const layerOf = e => layers.find(l => l.contains(e));
  const opaqueCover = l => { const cs = getComputedStyle(l);
    return cs.display !== 'none' && +cs.opacity >= .99 && cs.clipPath === 'none' && alpha(cs.backgroundColor) >= .99; };
  const name = e => e.tagName + (e.id ? '#' + e.id : '') + '.' + (e.className.baseVal ?? e.className);
  function probe(e, covers) {
    let o = 1, n = e, clipped = false;
    let r = e.getBoundingClientRect(), L = r.left, T = r.top, R = r.right, B = r.bottom;
    while (n && n !== st.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return { hid: true };
      o *= +cs.opacity;
      if (cs.clipPath !== 'none') clipped = true;
      if (n !== e && (cs.overflow !== 'visible' || n === st)) { const q = n.getBoundingClientRect();
        L = Math.max(L, q.left); T = Math.max(T, q.top); R = Math.min(R, q.right); B = Math.min(B, q.bottom); }
      n = n.parentElement;
    }
    if (o < .02) return { hid: true };
    const s = st.getBoundingClientRect(), area = Math.max(0, R - L) * Math.max(0, B - T);
    return { o, clipped, area, full: r.width * r.height,
      on: area > 64 && area > .15 * r.width * r.height,
      edge: L <= s.left + 1 || T <= s.top + 1 || R >= s.right - 1 || B >= s.bottom - 1,
      covered: covers.some((c, k) => c && k > layers.indexOf(layerOf(e))) };
  }
  const N = Math.floor(DUR * 30), frames = [];
  for (let f = 0; f <= N; f++) { render(f / 30); const covers = layers.map(opaqueCover); frames.push(els.map(e => probe(e, covers))); }
  const hits = [];
  for (let f = 1; f <= N; f++) els.forEach((e, i) => {
    const p = frames[f - 1][i], c = frames[f][i], later = frames[Math.min(N, f + 9)][i];
    if (!p.hid && p.o > .3 && p.on && !p.clipped && !p.covered && c.hid) hits.push(`${(f / 30).toFixed(2)}s OUT ${name(e)}`);
    if (p.hid && !c.hid && c.o > .6 && c.on && !c.edge && !c.clipped && !c.covered && !later.hid && c.area >= .7 * later.area)
      hits.push(`${(f / 30).toFixed(2)}s IN  ${name(e)}`);
    // FAST: visible on screen, and its opacity changes by more than a third in one frame (a near-instant fade)
    const po = p.hid ? 0 : p.o, co = c.hid ? 0 : c.o;
    if (Math.abs(co - po) > .34 && (p.on || c.on) && !p.covered && !c.covered && !(p.hid && c.hid))
      hits.push(`${(f / 30).toFixed(2)}s FAST ${name(e)} ${po.toFixed(2)}->${co.toFixed(2)}`);
  });
  return hits.length ? hits.join('\n') : 'clean: no pops';
})();
