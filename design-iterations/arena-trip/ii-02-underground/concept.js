/* II-02 · "Underground"
   Thesis: Pip's cage sits on top of his burrow. Below the bedding line the screen is a cross-section of soil:
   teal strata get darker as you dig. No cards. Each category is a dug-out chamber (organic blob, inset like a hollow),
   strung on one winding tunnel. Progress is the tunnel itself: a seed trail that is gold up to where Pip has packed.
   The bedding edge scallops over the top of the board, so the cage and the list read as one place. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'ug';
    const seeds = P.mt ? Array.from({length: Math.min(P.mt, 40)}, (_, i) => `<i class="${i < Math.round(P.md / P.mt * Math.min(P.mt, 40)) ? 'on' : ''}"></i>`).join('') : '';
    const head = ARENA.el(`<section class="ug-head" aria-label="${P.q.getAttribute('aria-label')}">
      <p class="ug-kick">${ARENA.icon(P.t && P.t.mode === 'road' ? 'directions_car' : 'flight')}<span>${P.title}</span></p>
      <h2 class="ug-big">${P.review ? P.left : P.nLeft ? `${P.nLeft} things left to stash` : P.left}</h2>
      ${P.mt ? `<div class="ug-trail" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} stashed">${seeds}</div>
      <p class="ug-cap"><b>${P.md}</b> of ${P.mt} stashed in Pip’s cheeks</p>` : ''}
      <div class="ug-meta"><span>${ARENA.icon('bedtime')}${P.sub}</span></div></section>`);
    const meta = head.querySelector('.ug-meta');
    if (P.wx){ const c = document.createElement('span'); c.append(...P.wx.childNodes); meta.append(c); }
    if (P.remind) meta.append(P.remind);
    nb.append(head);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest ug-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.pf){ P.pf.classList.add('ug-pf'); nb.append(P.pf); }
    const tunnel = document.createElement('div'); tunnel.className = 'ug-tunnel'; nb.append(tunnel);
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('ug-pack'); tunnel.append(pk);
      pk.querySelectorAll(':scope > details.sec').forEach((d, i) => { d.classList.add('ug-ch'); d.dataset.shape = i % 3; }); }
    if (P.sec.last){ P.sec.last.classList.add('ug-ch', 'ug-deep'); tunnel.append(P.sec.last); }
    if (P.sec.get){ P.sec.get.classList.add('ug-ch', 'ug-pantry'); tunnel.append(P.sec.get); }
    if (P.vleave) nb.append(P.vleave);
    if (P.wxp){ P.wxp.classList.add('ug-wxp'); nb.append(P.wxp); }
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('ug-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
