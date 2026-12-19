/* B1 · Character-first · "Room dashboard"  (round 2)
   The room already shows the trip (postcard = destination, calendar = nights). B1 lets the room carry the
   summary, so the teal board opens on the packing list:
   - Pip's speech bubble carries his cheek meter under his line ("19 / 38 in my cheeks")
   - the postcard adds "In 4 days"; the forecast is one quiet line under the heading
   - the quest card is removed; a visually hidden summary keeps it for screen readers
   - weather ideas and Remind me move below To pack; Buy or prep follows */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const q = R.querySelector('.v-quest'); if (!q) return;
    const sb = R.querySelector('.scenebar'), bub = sb.querySelector('.v-bubble'), m = q.querySelector('.v-meter');
    if (bub && m && /^\d+ \/ \d+/.test(m.textContent)){ const pct = m.getAttribute('aria-valuenow'), txt = m.querySelector('span').textContent, mm = txt.match(/^(\d+) \/ (\d+)/);
      bub.insertAdjacentHTML('beforeend', `<span class="b1-meter" role="progressbar" aria-label="Packed" aria-valuetext="${txt}" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" style="--v-w:${pct}%"><i></i><span>${mm ? `<b>${mm[1]} / ${mm[2]}</b> in my cheeks` : txt}</span></span>`); }
    const top = q.querySelector('.v-quest-top b'), when = top ? top.textContent.split(' · ').slice(1).join(' · ') : '';
    const pc = sb.querySelector('.v-postcard'); if (pc && when) pc.insertAdjacentHTML('beforeend', `<small class="b1-when">${when}</small>`);
    const wx = q.querySelector('.wxl');
    const sr = ARENA.el(`<p class="vh"></p>`); sr.textContent = `${q.getAttribute('aria-label')}. ${top ? top.textContent : ''}. ${q.querySelector('.v-quest-top small').textContent}.`;
    const stubs = [...q.querySelectorAll('.stubrow')].filter(s => s.textContent.trim() || s.querySelector('button')); q.replaceWith(sr);
    const hd = R.querySelector('.v-lefthd'); if (hd && wx){ wx.classList.add('b1-fc'); hd.after(wx); }
    const trip = stubs.filter(s => s.querySelector('.awayb, .phase, .fcall'));
    if (hd && trip.length){ const box = ARENA.el('<section class="hero v-quest b1-tripbox" aria-label="On the trip"></section>'); trip.forEach(s => { s.querySelectorAll('.remind').forEach(x => x.remove()); box.append(s); stubs.splice(stubs.indexOf(s), 1); }); (wx && wx.parentNode ? wx : hd).after(box); }
    const pack = ARENA.unwrap(R.querySelector('details.sec[data-fold=pack]')); if (!pack) return;
    pack.classList.add('b1-pack');
    const pf = R.querySelector('.pf'); if (pf) pack.before(pf);
    let at = pack; const last = R.querySelector('details.sec[data-fold=last]'); if (last){ last.remove(); at.after(last); at = last; }
    const lv = R.querySelector('.v-outcta'); if (lv){ lv.remove(); at.after(lv); at = lv; }
    const wxp = R.querySelector('.wxp'); if (wxp){ wxp.classList.add('b1-after'); at.after(wxp); at = wxp; }
    stubs.forEach(s => { s.classList.add('b1-stub', 'b1-after'); at.after(s); at = s; });
    const get = R.querySelector('details.sec[data-fold=get]'); if (get){ get.remove(); get.classList.add('b1-after'); at.after(get); }
  }); }
};
