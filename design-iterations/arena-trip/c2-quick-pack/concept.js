/* C2 · Utility-first · "Quick pack"
   Lowest friction: tap anywhere on a row to pack it (••• still opens options), one flat list with slim
   category labels instead of collapsible group headers, and a one-line status header (Pip's meter + count).
   Everything else about the trip lives in a closed "Trip details" disclosure (weather, ideas, reminder).
   Buy or prep and Pack last keep their sections after To pack. */
ARENA.concept = {
  itemRow: orig => function(i, hint, cls){ let h = orig(i, hint, cls);
    if (i.stage === 'pack') h = h.replace('data-act="opt" aria-label="', 'data-act="adv" data-c2="1" aria-label="Pack ').replace(/\. Options"/, '"');
    return h; },
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const q = R.querySelector('.v-quest'); if (!q) return;
    const pack = R.querySelector('details.sec[data-fold=pack]');
    /* group rows (shared items for several people) are built by groupRow, not itemRow */
    R.querySelectorAll('details.sec[data-fold=pack] li.it[data-ids] > button.main[data-act=opt], details.sec[data-fold^=trip-kit] li.it[data-ids] > button.main[data-act=opt]').forEach(b => { b.dataset.act = 'adv'; b.setAttribute('aria-label', 'Pack ' + b.getAttribute('aria-label').replace(/\. Options$/, '')); });
    const hd = R.querySelector('.v-lefthd'), m = q.querySelector('.v-meter');
    const head = ARENA.el(`<section class="c2-head" aria-label="${q.getAttribute('aria-label')}"></section>`);
    if (hd) head.append(hd); head.append(m);
    const det = ARENA.el('<details class="c2-trip"><summary><span class="c2-sum"></span></summary><div class="c2-body"></div></details>');
    const top = q.querySelector('.v-quest-top'); det.querySelector('.c2-sum').innerHTML = `${top.querySelector('.v-seed').outerHTML}<span>${top.querySelector('b').innerHTML}</span>`;
    const body = det.querySelector('.c2-body'); body.append(ARENA.el(`<p class="c2-meta">${top.querySelector('small').innerHTML}</p>`));
    [...q.children].filter(c => !c.classList.contains('v-quest-top')).forEach(c => body.append(c));
    const wxp = R.querySelector('.wxp'); if (wxp) body.append(wxp);
    q.replaceWith(head); head.after(det);
    if (!pack) return;
    pack.classList.add('c2-pack');
    const pf = R.querySelector('.pf'); if (pf) pack.before(pf);
    pack.querySelectorAll('details.sec[data-fold^=trip-kit]').forEach(k => { k.setAttribute('open', ''); k.classList.add('c2-kit'); });
    let at = pack; const last = R.querySelector('details.sec[data-fold=last]'); if (last){ last.remove(); at.after(last); at = last; }
    const lv = R.querySelector('.v-outcta'); if (lv){ lv.remove(); at.after(lv); at = lv; }
    const get = R.querySelector('details.sec[data-fold=get]'); if (get){ get.remove(); at.after(get); }
    const add = pack.querySelector('form.add'); if (add){ add.classList.add('c2-add'); }
  }); }
};
