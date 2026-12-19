const DR_VARIANT = 'a';
/* Dresser x Pinboard, art-direction base (shared by variations A, B and C; DR_VARIANT is prepended per variation).
   Structure, top to bottom: the dresser's top surface (the cage stands on it), the pin compartment (frame + backing + pinned paper),
   a divider rail, one drawer component for every packing section, skirt + feet, floor.
   Functionality is the app's own: this only re-arranges its parts and adds presentation elements. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const A = ARENA.api, T = P.t, B = P.B;
    const main = T.items.filter(i => !i.last && i.stage !== 'get');
    const pin = (cls = '') => `<span class="pb-pin ${cls}" aria-hidden="true"><i></i></span>`;
    /* ---- trip metadata, without repeating what the cage props already say (destination, nights) ---- */
    const ty = T.type || 'flight', parts = P.sub.split(' · ');
    const cf = ty === 'flight' ? A.code(P.from) : '', ct = ty === 'flight' ? A.code(T.name) : '';
    const route = cf && ct && cf !== ct ? `<span class="pb-route" aria-label="${A.esc(cf)} to ${A.esc(ct)}">${A.esc(cf)} <i aria-hidden="true">→</i> ${A.esc(ct)}</span>`
      : parts[1] ? `<span class="pb-route">${A.esc(parts[1])}</span>` : '';
    const when = P.when || P.title;
    const holes = P.mt ? Array.from({length: P.mt}, (_, i) => `<i class="${i < P.md ? 'on' : ''}"></i>`).join('') : '';
    const note = ARENA.el(`<section class="pb-hero" aria-label="${A.esc(P.q.getAttribute('aria-label'))}">${pin()}
      <p class="pb-kicker">${P.seed ? P.seed.outerHTML : ''}<span>${A.esc(when)}</span>${route}</p>
      <div class="pb-row"><h2 class="pb-count">${P.review ? P.left : P.nLeft ? `<b>${P.nLeft}</b> to go` : P.left}</h2></div>
      ${P.mt ? `<div class="pb-holes" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} in Pip’s cheeks">${holes}</div>` : ''}
      <p class="pb-cap">${P.mt ? `<span><b>${P.md} of ${P.mt}</b> in Pip’s cheeks</span>` : ''}</p></section>`);
    const cap = note.querySelector('.pb-cap');
    const wxl = P.wx ? ARENA.el('<span class="pb-wx"></span>') : null; if (wxl) wxl.append(...P.wx.childNodes);
    if (wxl && !P.wxp) cap.append(wxl);                                   /* no weather note: keep the forecast on the trip note */
    if (!cap.children.length) cap.remove();
    if (P.remind){ P.remind.classList.add('pb-stamp'); P.remind.setAttribute('aria-label', 'Remind me the night before'); P.remind.lastChild.textContent = 'Remind me'; note.querySelector('.pb-row').append(P.remind); }
    const back = ARENA.el('<div class="dh-back"><div class="pb"></div></div>'), pb = back.firstChild;
    pb.append(note);
    /* travellers: tabs with what each person still has to pack */
    if (P.pf){ P.pf.classList.add('pb-tabs');
      P.pf.querySelectorAll('button[data-act=pf]').forEach(b => { const v = b.dataset.v; if (v === 'all') return;
        const mine = main.filter(i => v === 'shared' ? !i.who : i.who === v); if (!mine.length) return;
        const left = mine.filter(i => i.stage !== 'packed').length;
        b.insertAdjacentHTML('beforeend', left ? `<span class="dr-n"><span class="vh">, </span>${left}<span class="vh"> left</span></span>`
          : `<span class="dr-n ok">${ARENA.icon('check')}<span class="vh">, all packed</span></span>`); });
      pb.append(P.pf); }
    if (P.vleave) pb.append(P.vleave);
    if (P.tripActs.length){ const box = ARENA.el('<section class="hero v-quest pb-trip" aria-label="On the trip"></section>'); P.tripActs.forEach(s => box.append(s)); pb.append(box); }
    /* weather: one compact pinned note (title + Not now on one line, ideas on one scrolling line, Add all first) */
    if (P.wxp){ const w = P.wxp; w.classList.add('pb-wxnote'); w.insertAdjacentHTML('afterbegin', pin('pb-pin-s'));
      const ttl = w.querySelector(':scope > p'), no = w.querySelector('[data-act=wxno]'), all = w.querySelector('[data-v="*"]'), box = w.querySelector('.wxb');
      if (ttl){ if (wxl) ttl.append(wxl); if (no) ttl.append(no); }
      if (box && all) box.prepend(all);
      pb.append(w); }
    P.q.remove(); if (P.hd) P.hd.remove();
    /* ---- the dresser ---- */
    const top = ARENA.el('<div class="dr-top" aria-hidden="true"><i></i></div>');
    const frame = ARENA.el('<section class="dh-frame" aria-label="Trip notes"></section>'); frame.append(back);
    const rail = ARENA.el('<div class="dr-rail" aria-hidden="true"></div>');
    /* ---- one drawer component for every section ---- */
    const badge = (d, name) => { const st = d.querySelector(':scope > summary .st'); if (st && !st.querySelector('.badge')) st.insertAdjacentHTML('afterbegin', `<span class="badge" aria-hidden="true">${ARENA.icon(name)}</span>`); };
    if (P.sec.pack){ const cab = ARENA.unwrap(P.sec.pack); cab.classList.add('dr-cab'); const ad = cab.querySelector(':scope > form.add'); if (ad && cab.querySelector('li.it[data-id]')) cab.append(ad); }
    B.querySelectorAll('details.sec').forEach(d => { d.classList.add('dr-drawer'); const f = d.dataset.fold || '';
      if (f === 'get') { d.classList.add('dr-buy'); badge(d, 'sell'); }
      else if (f === 'last') { d.classList.add('dr-last'); badge(d, 'key'); }
      else if (f === 'packed') { d.classList.add('dr-packed'); badge(d, 'check'); }
      else if (f === 'buynext') { d.classList.add('dr-next'); badge(d, 'history'); }
      else if (f === 'rv-items') { d.classList.add('dr-review'); badge(d, 'luggage'); }
      const s = d.querySelector(':scope > summary'); if (s && !s.querySelector('.dr-pull')) s.insertAdjacentHTML('beforeend', '<span class="dr-pull" aria-hidden="true"><i></i><i></i><b></b></span>'); });
    B.classList.add('dr-board', 'dr-v-' + DR_VARIANT);
    const feet = ARENA.el('<div class="dr-plinth" aria-hidden="true"><b></b><i></i><i></i></div>');
    const floor = ARENA.el('<div class="dr-floor" aria-hidden="true"></div>');
    const rest = ARENA.rest(P);
    B.append(top, frame, rail, rest, feet, floor);
    /* ---- drawer motion: opening is the browser's own (the tray drops in via CSS); closing plays a short tray-in animation first ---- */
    if (!window.__drMotion){ window.__drMotion = 1;
      document.addEventListener('click', e => {
        const s = e.target.closest && e.target.closest('details.sec.dr-drawer > summary'); if (!s) return;
        const d = s.parentElement; if (!d.open || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        e.preventDefault(); if (d.classList.contains('dr-closing')) return;
        d.classList.add('dr-closing');
        setTimeout(() => { d.classList.remove('dr-closing'); d.open = false; }, 170);
      }, true); }
  }); }
};
