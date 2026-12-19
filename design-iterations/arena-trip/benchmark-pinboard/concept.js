/* II-01 · "Pinboard"
   Thesis: the cage already pins a postcard and a paper calendar to its wire. The whole packing interface becomes that
   world: paper notes pinned to the cage mesh, which continues down the screen behind them.
   - Pip's list: a pinned cream note with the destination, a big count and a punched-seed progress strip (one hole per item)
   - people filter = index-card tabs clipped to the top of the list notes
   - each category is its own pinned note with a strip of tape and ruled lines; packed things get a gold marker stroke
   - Buy or prep is a gold sticky note; weather ideas are a postcard with a stamp */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'pb';
    const holes = P.mt ? Array.from({length: P.mt}, (_, i) => `<i class="${i < P.md ? 'on' : ''}"></i>`).join('') : '';
    const note = ARENA.el(`<section class="pb-hero" aria-label="${P.q.getAttribute('aria-label')}"><span class="pb-pin"></span>
      <p class="pb-kicker">${P.seed ? P.seed.outerHTML : ''}<span>${P.title}</span></p>
      <div class="pb-row"><h2 class="pb-count">${P.review ? P.left : P.nLeft ? `<b>${P.nLeft}</b> to go` : P.left}</h2></div>
      ${P.mt ? `<div class="pb-holes" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} in Pip’s cheeks">${holes}</div>` : ''}
      <p class="pb-cap">${P.mt ? `<b>${P.md} of ${P.mt}</b> in Pip’s cheeks · ` : ''}${P.sub}</p></section>`);
    const cap = note.querySelector('.pb-cap');
    if (P.wx){ const c = ARENA.el('<span class="pb-wx"></span>'); c.append(...P.wx.childNodes); cap.append(c); }
    if (P.remind){ P.remind.classList.add('pb-stamp'); P.remind.setAttribute('aria-label', 'Remind me the night before'); P.remind.lastChild.textContent = 'Remind me'; note.querySelector('.pb-row').append(P.remind); }
    nb.append(note);
    if (P.vleave) nb.append(P.vleave);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest pb-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.pf){ P.pf.classList.add('pb-tabs'); nb.append(P.pf); }
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('pb-pack'); nb.append(pk);
      pk.querySelectorAll(':scope > details.sec').forEach((d, i) => { d.classList.add('pb-note'); d.style.setProperty('--r', (i % 2 ? .7 : -.6) + 'deg'); });
      const add = pk.querySelector(':scope > form.add'); if (add && pk.querySelector('li.it[data-id]')) pk.append(add); }
    for (const k of ['last']) if (P.sec[k]){ P.sec[k].classList.add('pb-note', 'pb-last'); nb.append(P.sec[k]); }
    if (P.sec.get){ P.sec.get.classList.add('pb-sticky'); nb.append(P.sec.get); }
    if (P.wxp){ P.wxp.classList.add('pb-postcard'); nb.append(P.wxp); }
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('pb-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
