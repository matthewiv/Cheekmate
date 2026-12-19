/* II-07 · "Journey line"
   Thesis: packing happens in time, not in categories. A huge countdown numeral anchors the board; beneath it one
   thick route line runs down the screen through stations, like a transit map: NOW (pack these), BUY BY (shop/prep),
   NIGHT BEFORE (pack last), and the destination terminus. A gold marker sits on the line at today. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'jr'; const d = P.days;
    const head = ARENA.el(`<section class="jr-head" aria-label="${P.q.getAttribute('aria-label')}">
      <div class="jr-num"><b>${d > 0 ? d : d === 0 ? '0' : '✓'}</b><span>${d > 0 ? (d === 1 ? 'sleep' : 'sleeps') : d === 0 ? 'today' : 'on the trip'}<small>to ${P.dest}</small></span></div>
      <div class="jr-side"><p>${P.sub}</p></div>
      ${P.mt ? `<div class="jr-bar" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} in Pip’s cheeks"><i style="width:${P.md / P.mt * 100}%"></i></div><p class="jr-cap">${P.md} of ${P.mt} in Pip’s cheeks</p>` : ''}</section>`);
    if (P.wx){ const s = head.querySelector('.jr-side'); const c = document.createElement('p'); c.append(...P.wx.childNodes); s.append(c); }
    nb.append(head);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest jr-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.pf) nb.append(P.pf);
    const line = ARENA.el('<ol class="jr-line" aria-label="Packing timeline"></ol>'); nb.append(line);
    const stop = (cls, when, title, body) => { const li = ARENA.el(`<li class="jr-stop ${cls}"><p class="jr-when">${when}</p><h2 class="jr-t">${title}</h2></li>`); body.forEach(b => b && li.append(b)); line.append(li); return li; };
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('jr-pack'); stop('now', 'Now', P.review ? P.left : P.nLeft ? `Pack ${P.nLeft} things` : P.left, [pk]); }
    if (P.sec.get){ const note = P.sec.get.querySelector('.note'); const by = note ? (note.textContent.match(/Buy by [^·]*/) || [''])[0].trim() : ''; stop('buy', by || 'Before you go', 'Buy or prep', [P.sec.get]); }
    if (P.sec.last) stop('last', 'Night before', 'Pack last', [P.sec.last]);
    stop('end', P.when || '', P.dest, [P.remind, P.vleave, P.wxp]);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('jr-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
