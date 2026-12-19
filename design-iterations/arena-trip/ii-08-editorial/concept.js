/* II-08 · "Editorial"
   Thesis: a calm, magazine-like page. The board turns cream and full-bleed; the only colour is ink, teal and one gold
   accent. A huge numeral and a sentence lead; categories are small-caps section heads with numbered entries and
   hairline rules; the check is a crisp circle. Generous left margin with a vertical running head. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'ed';
    const head = ARENA.el(`<header class="ed-head" aria-label="${P.q.getAttribute('aria-label')}">
      <p class="ed-kick">${P.title}</p>
      <h2 class="ed-h"><b>${P.review ? '' : P.nLeft || ''}</b><span>${P.review ? P.left : P.nLeft ? 'things still to pack for ' + P.dest + '.' : P.left}</span></h2>
      ${P.mt ? `<div class="ed-rule" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} packed"><i style="width:${P.md / P.mt * 100}%"></i></div>` : ''}
      <p class="ed-dek">${P.md ? `${P.md} already in Pip’s cheeks. ` : ''}${P.sub}.</p></header>`);
    if (P.wx){ head.querySelector('.ed-dek').append(' ' + P.wx.textContent + '.'); }
    nb.append(head);
    const tools = ARENA.el('<div class="ed-tools"></div>'); if (P.pf) tools.append(P.pf); nb.append(tools);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest ed-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('ed-pack'); nb.append(pk);
      let n = 0; pk.querySelectorAll('li.it[data-id]').forEach(li => { li.style.setProperty('--n', `"${String(++n).padStart(2, '0')}"`); }); }
    if (P.sec.last) nb.append(P.sec.last);
    if (P.vleave) nb.append(P.vleave);
    if (P.sec.get) nb.append(P.sec.get);
    if (P.remind){ const r = ARENA.el('<div class="ed-rem"></div>'); r.append(P.remind); nb.append(r); }
    if (P.wxp) nb.append(P.wxp);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('ed-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
