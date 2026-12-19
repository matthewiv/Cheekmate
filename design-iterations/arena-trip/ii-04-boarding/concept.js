/* II-04 · "Boarding pass"
   Thesis: the trip is a ticket Pip is holding. The top of the board is a die-cut boarding pass (route codes, perforation,
   notches); its barcode IS the progress bar, one bar per thing, inked as it is packed. Categories become luggage tags
   (notched corner, eyelet) and the list rows are the tag's manifest lines. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const api = ARENA.api, nb = document.createElement('div'); nb.className = 'bp';
    const to = api.code(P.dest) || (P.dest || '').slice(0, 3).toUpperCase(), fr = (P.from && api.code(P.from)) || 'HOME';
    const bars = P.mt ? Array.from({length: P.mt}, (_, i) => `<i class="${i < P.md ? 'on' : ''}" style="--w:${[2,1,3,1,2,1,1,3][i % 8]}"></i>`).join('') : '';
    const t = P.t || {}, nights = t.nights != null ? t.nights : '';
    const pass = ARENA.el(`<section class="bp-pass" aria-label="${P.q.getAttribute('aria-label')}">
      <div class="bp-main"><p class="bp-lab">Pipsqueak Air · ${P.when || ''}</p>
        <div class="bp-route"><span><b>${fr}</b><small>${P.from || 'Home'}</small></span>${ARENA.icon('flight', 'bp-plane')}<span><b>${to}</b><small>${P.dest}</small></span></div>
        <dl class="bp-grid"><div><dt>Nights</dt><dd>${nights}</dd></div><div><dt>Left to pack</dt><dd>${P.nLeft}</dd></div><div class="bp-wx"><dt>Forecast</dt><dd></dd></div></dl></div>
      <div class="bp-stub">${P.mt ? `<div class="bp-code" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} packed">${bars}</div>
        <p class="bp-cap"><b>${P.md}/${P.mt}</b> in Pip’s cheeks</p>` : '<p class="bp-cap">Add things to pack</p>'}</div></section>`);
    pass.querySelector('.bp-wx dd').textContent = P.wx ? P.wx.textContent.replace(/,.*/, '') : '—';
    nb.append(pass);
    if (P.remind){ P.remind.classList.add('bp-rem'); nb.append(P.remind); }
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest bp-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.pf) nb.append(P.pf);
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('bp-pack'); nb.append(pk); pk.querySelectorAll(':scope > details.sec').forEach(d => d.classList.add('bp-tag')); }
    if (P.sec.last){ P.sec.last.classList.add('bp-tag'); nb.append(P.sec.last); }
    if (P.vleave) nb.append(P.vleave);
    if (P.sec.get){ P.sec.get.classList.add('bp-tag', 'bp-get'); nb.append(P.sec.get); }
    if (P.wxp) nb.append(P.wxp);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('bp-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
