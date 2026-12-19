/* A1 · Balanced · "Tight quest"  (round 2)
   Same parts, same look, less height before the list:
   - quest card: weather joins the subtitle; "Remind me" becomes a 44px calendar button on the card
   - heading, then people chips, then To pack (its duplicate "To pack" header dropped: the heading says it)
   - To pack comes first; Pack last, Heading out, weather ideas, then Buy or prep follow
   - Add an item moves to the end of To pack (round 2: at the top it pushed the first row under the tab bar) */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const q = R.querySelector('.v-quest'); if (!q) return;
    const sub = q.querySelector('.v-quest-top small'), wx = q.querySelector('.wxl');
    if (sub && wx){ const s = ARENA.el('<span class="a-wx"></span>'); s.append(...wx.childNodes); sub.after(s); wx.remove(); }
    const rb = q.querySelector('button.remind');
    if (rb){ rb.classList.add('a-remind'); rb.setAttribute('aria-label', 'Remind me the night before'); [...rb.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); }); q.querySelector('.v-quest-top').append(rb); }
    const on = q.querySelector('p.remind.on'); if (on) on.classList.add('a-remind-on');
    q.querySelectorAll('.stubrow').forEach(s => { if (!s.textContent.trim() && !s.querySelector('button')) s.remove(); });
    const pack = ARENA.unwrap(R.querySelector('details.sec[data-fold=pack]')); if (!pack) return;
    pack.classList.add('a-pack');
    const add = pack.querySelector('form.add'); if (add && pack.querySelector('li.it[data-id]')){ const sa = pack.querySelector('p.sa'); sa ? sa.before(add) : pack.append(add); add.classList.add('a-add-end'); }
    const hd = R.querySelector('.v-lefthd'), pf = R.querySelector('.pf');
    if (hd) pack.before(hd); if (pf) pack.before(pf);
    let at = pack; const last = R.querySelector('details.sec[data-fold=last]'); if (last){ last.remove(); at.after(last); at = last; }
    const lv = R.querySelector('.v-outcta'); if (lv){ lv.remove(); at.after(lv); at = lv; }
    for (const s of ['.wxp', 'details.sec[data-fold=get]']){ const e = R.querySelector(s); if (e){ e.remove(); e.classList.add('a-after'); at.after(e); at = e; } }
  }); }
};
