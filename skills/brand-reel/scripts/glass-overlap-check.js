// Glass overlap check (motion rule 21): each corner supergraphic may overlap ONE box only, its own.
// Paste into the page with the browser javascript tool after editing the settings below.
// For every caption group at a time when it is fully on screen, it measures each glass object
// (shrunk by EDGE on every side, because glass renders have transparent margins) and reports:
//   - whether it touches its own box (it should: it sits on that box's corner)
//   - every OTHER visible element it touches (there must be none)
// Convention: in each group the first .glass belongs to the first box, the second .glass to the last box.
(() => {
  // [caption group selector, a time when its glass and boxes are fully on screen]
  const GROUPS = [['#kCap', 6.3], ['#cCap', 11.5], ['#pCap', 23.0], ['#dCap', 28.0]];
  // anything the glass must not touch (other caption boxes are always included)
  const OTHERS = '.capbox,.card,.chip,.lbl,.prod,#typeCard,#phone';
  const EDGE = .18;

  const shrink = (r, k) => ({ l: r.left + r.width * k, t: r.top + r.height * k, r: r.right - r.width * k, b: r.bottom - r.height * k });
  const hit = (a, b) => a.l < b.right && a.r > b.left && a.t < b.bottom && a.b > b.top;
  const visible = e => { for (let n = e; n; n = n.parentElement) { const cs = getComputedStyle(n);
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) return false; } return true; };
  const out = [];
  for (const [sel, t] of GROUPS) {
    (window.setT || window.render)(t);
    const g = document.querySelector(sel); if (!g) { out.push(`${sel}: not found`); continue; }
    const boxes = [...g.querySelectorAll('.capbox')];
    [...g.querySelectorAll('.glass')].forEach((gl, i) => {
      const own = i ? boxes[boxes.length - 1] : boxes[0], a = shrink(gl.getBoundingClientRect(), EDGE);
      const bad = [...document.querySelectorAll(OTHERS)].filter(e => e !== own && !e.contains(gl) && visible(e) && hit(a, e.getBoundingClientRect()));
      out.push(`${sel} glass ${i + 1}: ${hit(a, own.getBoundingClientRect()) ? 'on its own box' : 'NOT on its own box'}` +
        (bad.length ? ` | ALSO TOUCHES: ${bad.map(e => e.id || e.className).join(', ')}` : ' | touches nothing else'));
    });
  }
  return out.join('\n');
})();
