/* II-05 · "Bento"
   Thesis: a glanceable dashboard. Under the cage, a bento grid of chunky tiles in different shapes: a big progress
   ring tile, a countdown tile, a weather tile and a wide "Up next" tile with the real first row (pack it right there).
   Below, categories are a horizontal shelf of square tiles (count + mini fill) that jump to their list. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'bn';
    const pct = P.mt ? P.md / P.mt : 0, d = P.days;
    const grid = ARENA.el(`<section class="bn-grid" aria-label="${P.q.getAttribute('aria-label')}">
      <div class="bn-t bn-ring" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt || 1}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} in Pip’s cheeks" style="--p:${pct}">
        <span><b>${P.mt ? Math.round(pct * 100) + '%' : '0'}</b><small>${P.md} of ${P.mt} packed</small></span></div>
      <div class="bn-t bn-cd"><b>${d > 0 ? d : d === 0 ? 'Today' : 'On'}</b><small>${d > 0 ? (d === 1 ? 'day to go' : 'days to go') : d === 0 ? P.dest : 'the trip'}</small></div>
      <div class="bn-t bn-wx"><small>${P.dest}</small><b></b></div>
      <div class="bn-t bn-next"><p class="bn-lab">Up next</p></div></section>`);
    grid.querySelector('.bn-wx b').textContent = P.wx ? P.wx.textContent.replace(/–/, '–').replace(/,\s*/, '\n') : P.sub;
    const next = grid.querySelector('.bn-next'); const first = P.toPackRows.find(li => !li.classList.contains('done'));
    if (first){ const ul = document.createElement('ul'); ul.className = 'list'; ul.append(first.cloneNode(true)); next.append(ul); first.dataset.bnDup = '1'; }
    else { next.insertAdjacentHTML('beforeend', `<p class="bn-none">${P.left}</p>`); }
    nb.append(grid);
    if (P.remind){ P.remind.classList.add('bn-rem'); nb.append(P.remind); }
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest bn-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.kits.length){ const shelf = ARENA.el('<nav class="bn-shelf" aria-label="Jump to a group"></nav>');
      P.kits.forEach(k => { const n = k.querySelectorAll('li.it[data-id]').length, nm = k.querySelector('summary .st').textContent, bd = k.querySelector('summary .badge');
        shelf.insertAdjacentHTML('beforeend', `<a class="bn-kit" href="#bn-${k.dataset.fold}">${bd ? bd.outerHTML : ''}<b>${nm}</b><small>${n} to pack</small></a>`); k.id = 'bn-' + k.dataset.fold; });
      nb.append(shelf); }
    if (P.pf) nb.append(P.pf);
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('bn-pack'); nb.append(pk); }
    if (P.sec.last) nb.append(P.sec.last);
    if (P.vleave) nb.append(P.vleave);
    if (P.sec.get) nb.append(P.sec.get);
    if (P.wxp) nb.append(P.wxp);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('bn-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
