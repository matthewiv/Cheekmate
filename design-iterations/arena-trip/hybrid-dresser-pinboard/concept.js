/* "Dresser x Pinboard": Pip's cage stands on a painted dresser. The upper part of the dresser has a recessed pin panel (the Pinboard's
   mesh, pinned paper trip note, index-card traveller tabs, weather postcard, dashed reminder stamp). Below it, every packing section
   is the same drawer: cream front, brass pull, label plate with badge, name and count, a recessed tray that hangs below when open. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const A = ARENA.api, T = P.t, B = P.B;
    const main = T.items.filter(i => !i.last && i.stage !== 'get');
    /* ---- the pinned trip note (Pinboard treatment) ---- */
    const ty = T.type || 'flight';
    const cf = ty === 'flight' ? A.code(P.from) : '', ct = ty === 'flight' ? A.code(T.name) : '';
    const route = cf && ct && cf !== ct ? `<span class="pb-route" aria-label="${A.esc(cf)} to ${A.esc(ct)}">${A.esc(cf)} <i aria-hidden="true">→</i> ${A.esc(ct)}</span>` : '';
    const holes = P.mt ? Array.from({length: P.mt}, (_, i) => `<i class="${i < P.md ? 'on' : ''}"></i>`).join('') : '';
    const note = ARENA.el(`<section class="pb-hero" aria-label="${A.esc(P.q.getAttribute('aria-label'))}"><span class="pb-pin"></span>
      <p class="pb-kicker">${P.seed ? P.seed.outerHTML : ''}<span>${P.title}</span></p>
      <div class="pb-row"><h2 class="pb-count">${P.review ? P.left : P.nLeft ? `<b>${P.nLeft}</b> to go` : P.left}</h2></div>
      ${P.mt ? `<div class="pb-holes" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} in Pip’s cheeks">${holes}</div>` : ''}
      <p class="pb-cap">${P.mt ? `<b>${P.md} of ${P.mt}</b> in Pip’s cheeks · ` : ''}${P.sub}</p></section>`);
    const cap = note.querySelector('.pb-cap');
    if (P.wx){ const c = ARENA.el('<span class="pb-wx"></span>'); c.append(...P.wx.childNodes); cap.append(c); }
    if (route) cap.insertAdjacentHTML('beforeend', route);
    if (P.remind){ P.remind.classList.add('pb-stamp'); P.remind.setAttribute('aria-label', 'Remind me the night before'); P.remind.lastChild.textContent = 'Remind me'; note.querySelector('.pb-row').append(P.remind); }
    const panel = ARENA.el('<section class="dh-panel" aria-label="Trip notes"><div class="pb"></div></section>'), pb = panel.firstChild;
    pb.append(note);
    /* travellers: index-card tabs with what each person still has to pack */
    if (P.pf){ P.pf.classList.add('pb-tabs');
      P.pf.querySelectorAll('button[data-act=pf]').forEach(b => { const v = b.dataset.v; if (v === 'all') return;
        const mine = main.filter(i => v === 'shared' ? !i.who : i.who === v); if (!mine.length) return;
        const left = mine.filter(i => i.stage !== 'packed').length;
        b.insertAdjacentHTML('beforeend', left ? `<span class="dr-n"><span class="vh">, </span>${left}<span class="vh"> left</span></span>`
          : `<span class="dr-n ok">${ARENA.icon('check')}<span class="vh">, all packed</span></span>`); });
      pb.append(P.pf); }
    if (P.vleave) pb.append(P.vleave);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest pb-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); pb.append(box); }
    if (P.wxp){ P.wxp.classList.add('pb-postcard'); pb.append(P.wxp); }
    P.q.remove(); if (P.hd) P.hd.remove();
    /* ---- the dresser: top edge, pin panel, then the drawers ---- */
    const slab = ARENA.el('<div class="dr-slab" aria-hidden="true"></div>');
    /* ---- one drawer component for every section ---- */
    const badge = (d, name) => { const st = d.querySelector(':scope > summary .st'); if (st && !st.querySelector('.badge')) st.insertAdjacentHTML('afterbegin', `<span class="badge" aria-hidden="true">${ARENA.icon(name)}</span>`); };
    if (P.sec.pack){ const cab = ARENA.unwrap(P.sec.pack); cab.classList.add('dr-cab'); const ad = cab.querySelector(':scope > form.add'); if (ad && cab.querySelector('li.it[data-id]')) cab.append(ad); }
    B.querySelectorAll('details.sec').forEach(d => { d.classList.add('dr-drawer'); const f = d.dataset.fold || '';
      if (f === 'get') { d.classList.add('dr-buy'); badge(d, 'sell'); }
      else if (f === 'last') { d.classList.add('dr-last'); badge(d, 'key'); }
      else if (f === 'packed') { d.classList.add('dr-packed'); badge(d, 'check'); }
      else if (f === 'buynext') { d.classList.add('dr-next'); badge(d, 'history'); }
      else if (f === 'rv-items') { d.classList.add('dr-review'); badge(d, 'luggage'); } });
    B.classList.add('dr-board');
    const plinth = ARENA.el('<div class="dr-plinth" aria-hidden="true"><i></i><i></i></div>');
    const rest = ARENA.rest(P);
    B.append(slab, panel, rest);
    const inst = B.querySelector(':scope > .install'); if (inst) inst.before(plinth); else B.append(plinth);
  }); }
};
