/* C1 · Utility-first · "Segments"
   One list at a time. A segmented control (To pack · Last · Buy · Packed, with counts) replaces four stacked
   section headers and docks under the compact room when you scroll, so the list's controls never leave.
   The quest card becomes a two-line status strip (Pip's meter + one trip line); weather ideas and Remind me
   go to the end of the To pack segment. Rows are a little denser (56px, targets stay 44px+). */
const C1 = { seg: 'pack' };
document.addEventListener('click', e => { const b = e.target.closest('[data-c1]'); if (!b) return; e.stopPropagation(); C1.seg = b.dataset.c1; ARENA.api.render();
  const bar = document.querySelector('#app .c1-seg'); if (bar && bar.getBoundingClientRect().top < 120) scrollTo(0, 260); }, true);
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const q = R.querySelector('.v-quest'); if (!q) return;
    const board = R.querySelector('.v-board');
    const segs = [['pack','To pack'],['last','Last'],['get','Buy'],['packed','Packed']].map(([k,l]) => { const s = R.querySelector(`details.sec[data-fold=${k}]`); if (!s) return null; const c = s.querySelector(':scope > summary .cnt'); return [k, l, c ? c.textContent.trim() : '', s]; }).filter(Boolean);
    if (!segs.find(s => s[0] === C1.seg)) C1.seg = segs[0] ? segs[0][0] : 'pack';
    const top = q.querySelector('.v-quest-top'), m = q.querySelector('.v-meter'), wx = q.querySelector('.wxl');
    const strip = ARENA.el(`<section class="c1-strip" aria-label="${q.getAttribute('aria-label')}"></section>`);
    const r1 = ARENA.el('<div class="c1-r1"></div>'); r1.append(m); const rb = q.querySelector('button.remind'); if (rb){ rb.classList.add('c1-remind'); [...rb.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); }); rb.setAttribute('aria-label', 'Remind me the night before'); r1.append(rb); }
    const line = ARENA.el('<p class="c1-line"></p>'); line.append(top.querySelector('.v-seed'), ARENA.el(`<span><b>${top.querySelector('b').innerHTML}</b> · ${top.querySelector('small').innerHTML}</span>`)); if (wx){ const w = ARENA.el('<span class="c1-wx"></span>'); w.append(...wx.childNodes); line.append(w); }
    strip.append(r1, line); const stubs = [...q.querySelectorAll('.stubrow')].filter(s => s.textContent.trim() || s.querySelector('button')); q.replaceWith(strip);
    R.querySelector('.v-lefthd') && R.querySelector('.v-lefthd').remove();
    const bar = ARENA.el(`<div class="c1-seg" role="tablist" aria-label="Packing list"></div>`);
    segs.forEach(([k,l,c,s]) => { bar.insertAdjacentHTML('beforeend', `<button type="button" role="tab" data-c1="${k}" aria-selected="${k === C1.seg}">${l}${c ? `<span>${c}</span>` : ''}</button>`); s.classList.add('c1-s'); if (k === C1.seg){ s.setAttribute('open', ''); s.classList.add('c1-on'); } });
    const pf = R.querySelector('.pf'); strip.after(bar); if (pf) bar.after(pf);
    const pack = R.querySelector('details.sec[data-fold=pack]');
    const notes = [R.querySelector('.wxp'), ...stubs].filter(Boolean);
    if (pack){ const add = pack.querySelector('form.add'); notes.forEach(n => { n.classList.add('c1-note'); pack.append(n); }); }
    board.dataset.seg = C1.seg;
  }); }
};
