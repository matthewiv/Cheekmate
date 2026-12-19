/* II-10 · "Pip talks you through it"
   Thesis: Pip's speech bubble does not stop at the cage. The board continues the conversation: Pip "asks" for each
   thing in a chat bubble with a tail pointing up at him, and you answer with a big reply chip (Packed it).
   Category names become little time-stamp dividers; progress is a typing-dots trail of seeds; the screen reads top-down
   like a friendly chat with the mascot instead of a form. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'pc';
    const head = ARENA.el(`<section class="pc-head" aria-label="${P.q.getAttribute('aria-label')}">
      <p class="pc-stamp">${P.title} · ${P.sub}</p>
      <p class="pc-msg pc-pip">${P.review ? P.left : P.nLeft ? `${P.nLeft} things to go. Hand them over and I’ll stash them!` : P.left}</p>
      ${P.mt ? `<div class="pc-prog" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} in Pip’s cheeks"><i style="width:${P.md / P.mt * 100}%"></i><b>${P.md}/${P.mt} in cheeks</b></div>` : ''}</section>`);
    nb.append(head);
    const meta = ARENA.el('<div class="pc-meta"></div>'); if (P.wx){ const c = document.createElement('span'); c.className = 'pc-msg pc-pip pc-small'; c.append(...P.wx.childNodes); meta.append(c); } if (P.remind) meta.append(P.remind); nb.append(meta);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest pc-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (P.pf) nb.append(P.pf);
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('pc-pack'); nb.append(pk);
      pk.querySelectorAll('li.it[data-id]').forEach(li => { const rb = li.querySelector('.ringb'); if (rb && !li.classList.contains('done')) rb.insertAdjacentHTML('beforeend', '<span class="pc-reply">Packed</span>'); }); }
    if (P.sec.last) nb.append(P.sec.last);
    if (P.vleave) nb.append(P.vleave);
    if (P.sec.get) nb.append(P.sec.get);
    if (P.wxp) nb.append(P.wxp);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('pc-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
