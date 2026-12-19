/* A2 · Balanced · "Flat board"
   The quest card's chrome goes; the board opens on the task itself:
   - heading "19 things left to pack" + Pip's meter directly under it (the meter is the card now)
   - one quiet trip line: "Orlando · In 4 days · 5 nights · ☂ 71–86°F"
   - people chips, then To pack (its duplicate header hidden), then the rest in today's order
   - weather ideas + Remind me move below To pack */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const q = R.querySelector('.v-quest'), hd = R.querySelector('.v-lefthd'); if (!q || !hd) return;
    const top = q.querySelector('.v-quest-top'), m = q.querySelector('.v-meter'), wx = q.querySelector('.wxl');
    const line = ARENA.el('<p class="a2-line"></p>');
    const b = top.querySelector('b'), sm = top.querySelector('small');
    line.append(top.querySelector('.v-seed'), ARENA.el(`<span>${b.innerHTML} · ${sm.innerHTML}</span>`));
    if (wx){ const w = ARENA.el('<span class="a2-wx"></span>'); w.append(...wx.childNodes); line.append(w); }
    const head = ARENA.el('<section class="a2-head"></section>'); head.setAttribute('aria-label', q.getAttribute('aria-label'));
    head.append(hd, m, line); q.before(head);
    const rest = [...q.querySelectorAll('.stubrow')]; q.remove();
    const pack = R.querySelector('details.sec[data-fold=pack]');
    if (pack){ pack.classList.add('a2-pack'); const pf = R.querySelector('.pf'); if (pf) pack.before(pf);
      let at = pack; const last = R.querySelector('details.sec[data-fold=last]'); if (last){ last.remove(); at.after(last); at = last; }
      const lv = R.querySelector('.v-outcta'); if (lv){ lv.remove(); at.after(lv); at = lv; }
      const notes = ARENA.el('<div class="a2-notes"></div>'); rest.forEach(s => notes.append(s)); const wxp = R.querySelector('.wxp'); if (wxp) notes.prepend(wxp);
      if (notes.children.length){ at.after(notes); at = notes; }
      const get = R.querySelector('details.sec[data-fold=get]'); if (get){ get.remove(); at.after(get); } }
  }); }
};
