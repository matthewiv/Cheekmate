/* II-09 · "Open suitcase"
   Thesis: the board IS Pip's suitcase, lid open towards the cage. A stitched lining, a handle tab at the top edge,
   and a fill gauge down the side like a luggage strap. Each category is a packing cube: a coloured, zipped pouch
   (zip line + pull) in that category's own colour. Packed things drop into the bottom "zipped" pocket. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'sc';
    const pct = P.mt ? P.md / P.mt : 0;
    const head = ARENA.el(`<section class="sc-head" aria-label="${P.q.getAttribute('aria-label')}"><span class="sc-handle" aria-hidden="true"></span>
      <div class="sc-tt"><p class="sc-kick">${P.title}</p><h2 class="sc-h">${P.review ? P.left : P.nLeft ? `${P.nLeft} to go in the case` : P.left}</h2><p class="sc-sub">${P.sub}</p></div>
      ${P.mt ? `<div class="sc-gauge" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} packed" style="--p:${pct}"><i></i><b>${Math.round(pct * 100)}%</b></div>` : ''}</section>`);
    if (P.wx){ const c = document.createElement('p'); c.className = 'sc-wx'; c.append(...P.wx.childNodes); head.querySelector('.sc-tt').append(c); }
    nb.append(head);
    if (P.remind){ P.remind.classList.add('sc-rem'); nb.append(P.remind); }
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest sc-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.pf) nb.append(P.pf);
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('sc-pack'); nb.append(pk);
      pk.querySelectorAll(':scope > details.sec').forEach(d => { const k = d.querySelector('summary .badge'); d.classList.add('sc-cube'); if (k) d.style.setProperty('--cube', k.style.getPropertyValue('--k')); }); }
    if (P.sec.last){ P.sec.last.classList.add('sc-cube'); nb.append(P.sec.last); }
    if (P.vleave) nb.append(P.vleave);
    if (P.sec.get){ P.sec.get.classList.add('sc-pocket'); nb.append(P.sec.get); }
    if (P.wxp) nb.append(P.wxp);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('sc-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
