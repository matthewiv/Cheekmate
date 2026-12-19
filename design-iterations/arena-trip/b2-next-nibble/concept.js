/* B2 · Character-first · "Next nibble"  (round 2)
   Pip asks for one thing at a time. The board opens on a "next nibble" card: Pip's cheek meter, the next
   unpacked item (the real row, so packing feeds Pip exactly as today) with a big "Into my cheeks" button,
   and "Not yet" to look at the next one. The full list follows; trip facts move into one slim line. */
const B2 = { skip: new Set() };
document.addEventListener('click', e => { const b = e.target.closest('[data-b2]'); if (!b) return; e.stopPropagation();
  if (b.dataset.b2 === 'skip'){ B2.skip.add(b.dataset.v); ARENA.api.render(); }
  if (b.dataset.b2 === 'all'){ const s = document.querySelector('#app .v-board > .v-lefthd'); if (s) scrollTo({top: s.getBoundingClientRect().top + scrollY - 136, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); } }, true);
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const q = R.querySelector('.v-quest'); if (!q) return;
    const packD = R.querySelector('details.sec[data-fold=pack]');
    const rows = packD ? [...packD.querySelectorAll('li.it[data-id]')] : [];
    if (rows.length && rows.every(r => B2.skip.has(r.dataset.id))) B2.skip.clear();
    const pick = rows.find(r => !B2.skip.has(r.dataset.id));
    const hd = R.querySelector('.v-lefthd'), n = hd ? (hd.querySelector('h2').textContent.match(/^\d+/) || [''])[0] : '';
    const m = q.querySelector('.v-meter'), top = q.querySelector('.v-quest-top'), wx = q.querySelector('.wxl');
    const card = ARENA.el('<section class="b2-next" aria-label="Next nibble"></section>');
    card.append(m);
    if (pick){ const c = pick.cloneNode(true); c.classList.add('b2-row'); c.removeAttribute('id');
      const ring = c.querySelector('.ringb'); ring.classList.add('b2-go'); ring.insertAdjacentHTML('beforeend', '<span class="b2-go-t">Into my cheeks</span>');
      card.insertAdjacentHTML('beforeend', `<h2 class="b2-ask">Next nibble, please</h2>`); const ul = ARENA.el('<ul class="list b2-list"></ul>'); ul.append(c); card.append(ul);
      card.insertAdjacentHTML('beforeend', `<div class="b2-acts"><button type="button" class="b2-skip" data-b2="skip" data-v="${pick.dataset.id}">Not yet</button>${n ? `<button type="button" class="b2-all" data-b2="all">See all ${n}</button>` : ''}</div>`); }
    else card.insertAdjacentHTML('beforeend', `<h2 class="b2-ask">${hd ? hd.querySelector('h2').textContent : ''}</h2>`);
    const line = ARENA.el('<p class="b2-line"></p>'); line.append(top.querySelector('.v-seed'), ARENA.el(`<span><b>${top.querySelector('b').innerHTML}</b> · ${top.querySelector('small').innerHTML}</span>`));
    if (wx){ const w = ARENA.el('<span class="b2-wx"></span>'); w.append(...wx.childNodes); line.append(w); }
    const stubs = [...q.querySelectorAll('.stubrow')].filter(s => s.textContent.trim() || s.querySelector('button'));
    q.replaceWith(card); card.after(line);
    const pack = ARENA.unwrap(packD); if (!pack) return;
    const pf = R.querySelector('.pf'); if (pf) pack.before(pf); if (pf && hd) pf.before(hd);
    pack.classList.add('b2-pack');
    let at = pack; const last = R.querySelector('details.sec[data-fold=last]'); if (last){ last.remove(); at.after(last); at = last; }
    const lv = R.querySelector('.v-outcta'); if (lv){ lv.remove(); at.after(lv); at = lv; }
    for (const e of [R.querySelector('.wxp'), ...stubs, R.querySelector('details.sec[data-fold=get]')]) if (e){ e.classList.add('b2-after'); e.remove(); at.after(e); at = e; }
  }); }
};
