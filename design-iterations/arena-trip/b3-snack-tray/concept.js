/* B3 · Character-first · "Snack tray"
   A sideways tray of the next six unpacked things sits right under the room, like seeds in Pip's bowl.
   Each tile is the real row (pack = the same feed animation + toast/undo); the tray ends in "See all".
   The quest card stays, tightened (A1's card), below the tray; the rest keeps today's order. */
document.addEventListener('click', e => { const b = e.target.closest('[data-b3=all]'); if (!b) return; e.stopPropagation(); const s = document.querySelector('#app details.sec[data-fold=pack]'); if (s) scrollTo({top: s.getBoundingClientRect().top + scrollY - 140, behavior: 'smooth'}); }, true);
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const q = R.querySelector('.v-quest'); if (!q) return;
    const pack = R.querySelector('details.sec[data-fold=pack]');
    const rows = pack ? [...pack.querySelectorAll('li.it[data-id]')] : [];
    if (rows.length){
      const tray = ARENA.el(`<section class="b3-tray" aria-label="Pip’s snack tray"><div class="b3-hd"><h2>Feed Pip</h2><button type="button" data-b3="all">See all</button></div><ul class="b3-row"></ul></section>`);
      rows.slice(0, 6).forEach(r => { const c = r.cloneNode(true); c.classList.add('b3-tile'); tray.querySelector('ul').append(c); });
      q.before(tray); }
    const sub = q.querySelector('.v-quest-top small'), wx = q.querySelector('.wxl');
    if (sub && wx){ const s = ARENA.el('<span class="a-wx"></span>'); s.append(...wx.childNodes); sub.after(s); wx.remove(); }
    const rb = q.querySelector('button.remind');
    if (rb){ rb.classList.add('a-remind'); rb.setAttribute('aria-label', 'Remind me the night before'); [...rb.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); }); q.querySelector('.v-quest-top').append(rb); }
    q.querySelectorAll('.stubrow').forEach(s => { if (!s.textContent.trim() && !s.querySelector('button')) s.remove(); });
    q.classList.add('b3-quest');
  }); }
};
