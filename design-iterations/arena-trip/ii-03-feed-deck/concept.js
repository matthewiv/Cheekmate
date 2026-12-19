/* II-03 · "Feed Pip"
   Round 2: the people filter borrows II-06's ring medallions.
   Thesis: packing is a game of feeding Pip one thing at a time. A fanned deck of big item cards sits right under the cage;
   the top card is the next thing to pack, with one huge gold "Into Pip's cheeks" button. "Not yet" deals the next card.
   Progress is a pair of cheek pouches that fill (left = to pack, right = buy/prep).
   The full list is still underneath, as a quiet compact index. */
const FD = { i: 0 };
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const nb = document.createElement('div'); nb.className = 'fd';
    let rows = P.toPackRows.filter(li => !li.classList.contains('done')); const fromLast = !rows.length && !P.review && P.sec.last;
    if (fromLast) rows = [...P.sec.last.querySelectorAll('li.it[data-id]')].filter(li => !li.classList.contains('done'));
    const pct = P.mt ? P.md / P.mt : 0, getN = P.sec.get ? P.sec.get.querySelectorAll('li.it[data-id]').length : 0;
    const head = ARENA.el(`<section class="fd-head" aria-label="${P.q.getAttribute('aria-label')}">
      <div class="fd-pouches" role="img" aria-label="${P.md} of ${P.mt} in Pip’s cheeks">
        <span class="fd-pouch" style="--p:${pct}"><b>${P.md}</b><small>of ${P.mt}</small></span></div>
      <div class="fd-tt"><p class="fd-kick">${P.title}</p><h2 class="fd-h">${P.review ? P.left : rows.length ? (fromLast ? 'Last things in' : 'Feed Pip the next thing') : P.left}</h2><p class="fd-sub">${P.sub}${P.wx ? ' · ' + P.wx.textContent : ''}</p></div></section>`);
    nb.append(head);
    if (P.vleave) nb.append(P.vleave);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest fd-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); nb.append(box); }
    if (rows.length){
      const k = FD.i % rows.length, src = rows[k], li = src.cloneNode(true);
      const name = src.querySelector('.nm').firstChild.textContent, sub = src.querySelector('.nm .sub'), badge = src.querySelector('.badge');
      const kit = src.closest('details.sec'); const kitName = fromLast ? 'Pack last' : kit ? kit.querySelector('summary .st').textContent : '';
      const card = ARENA.el(`<div class="fd-deck" data-id="${src.dataset.id}"${src.dataset.ids ? ` data-ids="${src.dataset.ids}"` : ''}>
        <i class="fd-back b2" aria-hidden="true"></i><i class="fd-back b1" aria-hidden="true"></i>
        <article class="fd-card" aria-label="Next: ${name}">
          <p class="fd-cat">${kitName}<span>${k + 1} / ${rows.length}</span></p>
          <div class="fd-ico">${badge ? badge.outerHTML : ''}</div>
          <h3 class="fd-name">${name}</h3><p class="fd-who">${sub ? sub.textContent : 'Shared'}</p>
          <div class="fd-acts"><button type="button" class="fd-skip" data-fd="skip">Not yet</button>
          <button type="button" class="fd-go" data-act="adv"><span class="ring"></span>Into Pip’s cheeks</button></div>
          <button type="button" class="fd-opt" data-act="opt" aria-label="Options for ${name}">${ARENA.icon('more_horiz')}</button>
        </article></div>`);
      nb.append(card);
    }
    if (P.pf){ const by = Object.fromEntries(P.ppl.map(x => [x.name, x])); const all = { d: P.md, n: P.mt };
      P.pf.classList.add('fd-pf');
      P.pf.querySelectorAll('button').forEach(b => { const nm = b.textContent.trim(), x = nm === 'Everyone' ? all : by[nm]; const p = x && x.n ? x.d / x.n : 0;
        const ini = nm === 'Everyone' ? ARENA.icon('group') : nm === 'Shared' ? ARENA.icon('luggage') : `<span class="fd-ini">${nm[0]}</span>`;
        b.innerHTML = `<span class="fd-med" style="--p:${p}">${ini}</span><span class="fd-nm">${nm}</span>`;
        b.setAttribute('aria-label', `${nm}${x ? `, ${x.d} of ${x.n} packed` : ''}`); });
      nb.append(P.pf); }
    if (!P.review) nb.append(ARENA.el(`<h2 class="fd-idx">Everything to pack</h2>`));
    if (P.sec.pack){ const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('fd-pack'); nb.append(pk); }
    if (P.sec.last) nb.append(P.sec.last);
    if (P.sec.get) nb.append(P.sec.get);
    if (P.remind){ const s = ARENA.el('<div class="fd-rem"></div>'); s.append(P.remind); nb.append(s); }
    if (P.wxp) nb.append(P.wxp);
    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('fd-board'); const rest = ARENA.rest(P); P.B.append(nb, rest);
  }); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-fd=skip]'); if (!b) return; FD.i++; ARENA.api.render(); });
