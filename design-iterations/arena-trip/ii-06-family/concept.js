/* II-06 · "Family rings"
   Thesis: a family packs together, so the screen is organised around the people. Big avatar medallions with a
   progress ring each (Everyone, Matt, Danielle, Ava, Shared) ARE the filter; tap one to see only their things.
   The selected person's medallion grows and the list below is titled with their name. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'fm';
    const line = ARENA.el(`<section class="fm-head" aria-label="${P.q.getAttribute('aria-label')}"><p class="fm-kick">${P.title} · ${P.sub}</p>
      <h2 class="fm-h">${P.review ? P.left : P.nLeft ? `${P.nLeft} things left, together` : P.left}</h2></section>`);
    nb.append(line);
    if (P.pf){ const by = Object.fromEntries(P.ppl.map(x => [x.name, x])); const all = { d: P.md, n: P.mt };
      P.pf.classList.add('fm-pf');
      P.pf.querySelectorAll('button').forEach(b => { const nm = b.textContent.trim(), x = nm === 'Everyone' ? all : by[nm]; const p = x && x.n ? x.d / x.n : 0;
        const ini = nm === 'Everyone' ? ARENA.icon('group') : nm === 'Shared' ? ARENA.icon('luggage') : `<span class="fm-ini">${nm[0]}</span>`;
        b.innerHTML = `<span class="fm-med" style="--p:${p}">${ini}</span><span class="fm-nm">${nm}</span><span class="fm-n">${x ? x.d + '/' + x.n : ''}</span>`;
        b.setAttribute('aria-label', `${nm}${x ? `, ${x.d} of ${x.n} packed` : ''}`); });
      nb.append(P.pf); }
    const meta = ARENA.el('<div class="fm-meta"></div>'); if (P.wx){ const c = document.createElement('span'); c.append(...P.wx.childNodes); meta.append(c); } if (P.remind) meta.append(P.remind); nb.append(meta);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest fm-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('fm-pack'); nb.append(pk); }
    if (P.sec.last) nb.append(P.sec.last);
    if (P.vleave) nb.append(P.vleave);
    if (P.sec.get) nb.append(P.sec.get);
    if (P.wxp) nb.append(P.wxp);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('fm-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
