/* C3 · Utility-first · "Pull-up list"  (round 2)
   The board is a list sheet. Its handle uses the existing scroll-collapse: one tap folds the room into its
   compact bar (Pip + meter stay) and the list fills the screen; tap again to open the room.
   Header: "19 things left to pack", Pip's meter, then one trip row ("Orlando · In 4 days · 71–86°F") that opens
   a Trip sheet with the full quest card, weather ideas and Remind me. People chips dock under the compact room.
   Add an item moves to the end of To pack; Pack last, Heading out, Buy or prep follow. */
const C3 = {};
const c3rm = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
document.addEventListener('click', e => {
  const b = e.target.closest('[data-c3]'); if (!b) return; e.stopPropagation();
  if (b.dataset.c3 === 'pull'){ const k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--v-k')) || 0; scrollTo({top: k > .9 ? 0 : 260, behavior: c3rm()}); }
  if (b.dataset.c3 === 'trip'){ const d = document.getElementById('c3-sheet'); d.querySelector('.c3-in').innerHTML = C3.sheet || ''; d.showModal(); }
  if (b.dataset.c3 === 'close') document.getElementById('c3-sheet').close();
}, true);
addEventListener('DOMContentLoaded', () => { document.body.insertAdjacentHTML('beforeend', `<dialog id="c3-sheet" class="c3-sheet" aria-labelledby="c3-h"><div class="c3-bar"><h2 id="c3-h">Trip</h2><button type="button" data-c3="close">Done</button></div><div class="c3-in"></div></dialog>`); });
{ let q = 0; const sync = () => { q = 0; const k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--v-k')) || 0; const g = document.querySelector('#app .c3-grab'); if (g){ g.setAttribute('aria-label', k > .9 ? 'Show Pip’s room' : 'Show more of the list'); g.classList.toggle('up', k > .9); } };
  addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(sync); }, {passive: true}); C3.sync = sync; }
ARENA.concept = {
  after(){ const d = document.getElementById('c3-sheet'); if (d && d.open) d.querySelector('.c3-in').innerHTML = C3.sheet || ''; C3.sync && C3.sync(); },
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const q = R.querySelector('.v-quest'); if (!q) return;
    const hd = R.querySelector('.v-lefthd'), m = q.querySelector('.v-meter').cloneNode(true);
    const top = q.querySelector('.v-quest-top'), wx = q.querySelector('.wxl');
    const head = ARENA.el(`<section class="c3-head" aria-label="Packing list"><button type="button" class="c3-grab" data-c3="pull" aria-label="Show more of the list"><i></i></button></section>`);
    if (hd) head.append(hd); head.append(m);
    const trip = ARENA.el(`<button type="button" class="c3-trip" data-c3="trip" aria-haspopup="dialog"></button>`);
    trip.innerHTML = `${top.querySelector('.v-seed').outerHTML}<span class="c3-t"><b>${top.querySelector('b').innerHTML}</b>${wx ? `<span class="c3-wx">${wx.innerHTML}</span>` : ''}</span><span class="c3-more">${R.querySelector('.wxp') ? `<span class="c3-n">${R.querySelectorAll('.wxp [data-act=wxadd]:not([data-v="*"])').length} ideas</span>` : ''}Trip<span class="ic ms" aria-hidden="true"><svg class="mi"><use href="#m-chevron_right"/></svg></span></span>`;
    trip.setAttribute('aria-label', `Trip details: ${top.querySelector('b').textContent}, ${top.querySelector('small').textContent}${wx ? ', ' + wx.textContent : ''}${R.querySelector('.wxp') ? ', weather ideas' : ''}`);
    head.append(trip);
    { const box = ARENA.el('<section class="hero v-quest c3-tripbox" aria-label="On the trip"></section>'); q.querySelectorAll('.stubrow').forEach(st => { if (st.querySelector('.awayb, .phase, .fcall')){ const c = st.cloneNode(true); c.querySelectorAll('.remind').forEach(x => x.remove()); box.append(c); } }); if (box.children.length) head.append(box); }
    const wxp = R.querySelector('.wxp'); const sheet = ARENA.el('<div></div>'); sheet.append(q); if (wxp) sheet.append(wxp); C3.sheet = sheet.innerHTML;
    R.querySelector('.v-board').prepend(head);
    const pack = ARENA.unwrap(R.querySelector('details.sec[data-fold=pack]')); if (!pack) return;
    pack.classList.add('c3-pack'); const pf = R.querySelector('.pf'); if (pf){ pf.classList.add('c3-pf'); pack.before(pf); }
    const add = pack.querySelector('form.add'); if (add && pack.querySelector('li.it[data-id]')){ const sa = pack.querySelector('p.sa'); sa ? sa.before(add) : pack.append(add); add.classList.add('c3-add'); }
    let at = pack; const last = R.querySelector('details.sec[data-fold=last]'); if (last){ last.remove(); at.after(last); at = last; }
    const lv = R.querySelector('.v-outcta'); if (lv){ lv.remove(); at.after(lv); at = lv; }
    const get = R.querySelector('details.sec[data-fold=get]'); if (get){ get.remove(); get.classList.add('c3-after'); at.after(get); }
  }); }
};
