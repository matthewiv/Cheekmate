/* II-11 · "Itinerary"  (round 2 hybrid of II-04 Boarding pass and II-07 Journey line)
   Thesis: the trip is a journey Pip is already on. A die-cut boarding pass (route codes, perforation, notches) whose
   barcode is the progress bar sits under the cage; from its stub a route line drops down the screen through
   time-based stations: NOW (pack these), BUY BY (shop/prep), NIGHT BEFORE (pack last) and the destination terminus.
   Categories ride the line as luggage tags. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const api = ARENA.api, nb = document.createElement('div'); nb.className = 'it2';
    const to = api.code(P.dest) || (P.dest || '').slice(0, 3).toUpperCase(), fr = (P.from && api.code(P.from)) || 'HOME';
    const bars = P.mt ? Array.from({length: P.mt}, (_, i) => `<i class="${i < P.md ? 'on' : ''}" style="--w:${[2,1,3,1,2,1,1,3][i % 8]}"></i>`).join('') : '';
    const mode = P.t && P.t.mode, ico = mode === 'road' ? 'directions_car' : mode === 'train' ? 'train' : mode === 'camp' ? 'camping' : 'flight';
    const pass = ARENA.el(`<section class="it2-pass" aria-label="${P.q.getAttribute('aria-label')}">
      <div class="it2-main"><div class="it2-route"><span><b>${fr}</b><small>${P.from || 'Home'}</small></span><span class="it2-mid">${ARENA.icon(ico, 'it2-plane')}<small>${P.when || ''}</small></span><span><b>${to}</b><small>${P.dest}</small></span></div>
        <p class="it2-meta"><span>${ARENA.icon('bedtime')}${P.sub}</span></p></div>
      <div class="it2-stub">${P.mt ? `<div class="it2-code" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} packed">${bars}</div>
        <p class="it2-cap"><b>${P.md}/${P.mt}</b><span>in Pip’s cheeks</span></p>` : '<p class="it2-cap">Add things to pack</p>'}</div></section>`);
    if (P.wx){ const c = document.createElement('span'); c.append(...P.wx.childNodes); pass.querySelector('.it2-meta').append(c); }
    nb.append(pass);
    if (P.vleave) nb.append(P.vleave);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest it2-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    const line = ARENA.el('<ol class="it2-line" aria-label="Packing timeline"></ol>'); nb.append(line);
    const stop = (cls, when, title, body) => { const li = ARENA.el(`<li class="it2-stop ${cls}"><h2 class="it2-t"><span class="it2-when">${when}</span>${title}</h2></li>`); body.forEach(b => b && li.append(b)); line.append(li); return li; };
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('it2-pack');
      pk.querySelectorAll(':scope > details.sec').forEach(d => d.classList.add('it2-tag'));
      const add = pk.querySelector(':scope > form.add'); if (add && pk.querySelector('li.it[data-id]')) pk.append(add);
      const s = stop('now', 'Now', P.review ? P.left : P.nLeft ? `Pack ${P.nLeft} things` : P.left, []);
      if (P.pf) s.append(P.pf); s.append(pk); }
    else if (P.pf) nb.insertBefore(P.pf, line);
    if (P.sec.get){ const note = P.sec.get.querySelector('.note'); const by = note ? (note.textContent.match(/Buy by [^·]*/) || [''])[0].trim() : ''; P.sec.get.classList.add('it2-tag', 'it2-get'); stop('buy', by || 'Before you go', 'Buy or prep', [P.sec.get]); }
    if (P.sec.last){ P.sec.last.classList.add('it2-tag'); stop('last', 'Night before', 'Pack last', [P.sec.last, P.remind]); }
    else if (P.remind) line.lastElementChild ? line.lastElementChild.append(P.remind) : nb.append(P.remind);
    stop('end', P.when || '', P.dest, [P.wxp]);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('it2-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
