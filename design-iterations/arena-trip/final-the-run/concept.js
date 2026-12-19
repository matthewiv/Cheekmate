/* "The Run": the board is the rest of Pip's habitat. A clear hamster tube drops out of the cage floor, runs down
   the left edge of the screen, and every part of the packing list is a module docked onto it. Wherever the tube
   passes a module it holds that module's progress as a column of seeds, so the tube is the list's progress spine. */
(function(){
  const prev = {};                                  /* last fill drawn per gauge, so a re-render can settle from it */
  const SOCK = { get: 'sell', last: 'key', packed: 'check', buynext: 'history', 'rv-items': 'history', pack: 'luggage' };
  const f3 = (d, n) => n ? +(d / n).toFixed(3) : 0;
  const gauge = (el, key, f) => { el.dataset.g = key; el.dataset.f = f; el.style.setProperty('--f', key in prev ? prev[key] : f); };
  const sock = (name, extra = '') => ARENA.el(`<span class="pr-sock ${extra}" aria-hidden="true"><svg class="mi"><use href="#m-${name}"/></svg></span>`);

  ARENA.concept = {
    tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
      const P = ARENA.split(R); if (!P.B || !P.q) return;
      const A = ARENA.api, t = P.t, pf = A.getPf();
      const fw = i => pf === 'all' || (pf === 'shared' ? !i.who : i.who === pf);
      const LI = t.items.filter(i => i.last && i.stage !== 'get'), lt = LI.length, ld = LI.filter(i => i.stage === 'packed').length;
      const gone = P.days < 0 || !!t.outAt, rvw = P.review;

      /* ---- 1. the station (hero) ---- */
      const st = ARENA.el(`<section class="pr-st" aria-label="${A.esc(P.q.getAttribute('aria-label'))}">
        <p class="pr-kick"></p><div class="pr-head"><h2 class="pr-count"></h2></div>
        <div class="pr-tube"></div><p class="pr-cap"></p><div class="pr-meta"></div><div class="pr-acts"></div></section>`);
      const kick = st.querySelector('.pr-kick'); if (P.seed){ P.seed.className = 'pr-tic'; kick.append(P.seed); } kick.append(ARENA.el(`<span>${A.esc(P.title)}</span>`));
      const cnt = st.querySelector('.pr-count'), left = lt - ld;
      cnt.innerHTML = rvw ? `<b>${t.items.filter(i => i.stage === 'packed').length}</b> came along`
        : P.nLeft ? `<b>${P.nLeft}</b> left to pack`
        : left && P.mt ? `<b>${left}</b> to pack last`
        : A.esc(P.left);
      if (!P.nLeft && !(left && P.mt) || rvw) cnt.classList.toggle('pr-quiet', !rvw);
      const tube = st.querySelector('.pr-tube');
      if (P.mt || lt){
        /* refinement: the station tube is one chamber per category (width = how many things it holds), so the same
           categories that dock onto the spine below are readable here, and each fills as that category is packed */
        const order = [], byk = {}; t.items.filter(i => !i.last && i.stage !== 'get').forEach(i => { if (!byk[i.kit]){ byk[i.kit] = { kn: i.kit, n: 0, d: 0 }; order.push(byk[i.kit]); } byk[i.kit].n++; if (i.stage === 'packed') byk[i.kit].d++; });
        const kitInfo = order.map(k => { const m = A.ic(k.kn, '').match(/href="([^"]+)"/); return Object.assign(k, { ic: m ? { getAttribute: () => m[1] } : null }); });
        const ticks = ARENA.el('<div class="pr-ticks" aria-hidden="true"></div>');
        if (kitInfo.length && !rvw){
          kitInfo.forEach((k, ix) => { const c = ARENA.el(`<span class="pr-seg"><i></i></span>`); c.style.flexGrow = k.n; gauge(c, 'st:' + k.kn, f3(k.d, k.n)); if (k.d === k.n) c.classList.add('pr-full');
            if (ix) tube.append(ARENA.el('<span class="pr-joint pr-joint-s"></span>')); tube.append(c);
            const tk = ARENA.el(`<span class="${k.d === k.n ? 'pr-full' : ''}">${k.ic ? `<svg class="mi"><use href="${k.ic.getAttribute('href')}"/></svg>` : ''}</span>`); tk.style.flexGrow = k.n; ticks.append(tk); });
        } else { const main = ARENA.el(`<span class="pr-seg"><i></i></span>`); main.style.flexGrow = P.mt || 1; gauge(main, 'main', rvw ? 1 : f3(P.md, P.mt)); tube.append(main); }
        if (lt && !rvw){ const l = ARENA.el(`<span class="pr-seg pr-seg-last"><i></i></span>`); l.style.flexGrow = lt; gauge(l, 'last', f3(ld, lt)); tube.append(ARENA.el('<span class="pr-joint"></span>'), l);
          if (ticks.children.length){ const tk = ARENA.el(`<span class="pr-tick-last"><svg class="mi"><use href="#m-key"/></svg></span>`); tk.style.flexGrow = lt; ticks.append(tk); } }
        if (ticks.children.length) tube.after(ticks);
        Object.assign(tube, {}); tube.setAttribute('role', 'progressbar'); tube.setAttribute('aria-label', 'Packed');
        tube.setAttribute('aria-valuemin', 0); tube.setAttribute('aria-valuemax', P.mt); tube.setAttribute('aria-valuenow', rvw ? P.mt : P.md);
        tube.setAttribute('aria-valuetext', rvw ? 'Trip complete' : `${P.md} of ${P.mt} in Pip’s cheeks${left ? `, ${left} more to pack last` : ''}`);
      } else { tube.classList.add('pr-tube-empty'); tube.setAttribute('role', 'progressbar'); tube.setAttribute('aria-label', 'Packed');
        tube.setAttribute('aria-valuemin', 0); tube.setAttribute('aria-valuemax', 100); tube.setAttribute('aria-valuenow', 0); tube.setAttribute('aria-valuetext', 'Nothing on the list yet'); }
      st.querySelector('.pr-cap').innerHTML = P.mt ? `<span><b>${rvw ? P.mt : P.md} / ${P.mt}</b> in Pip’s cheeks</span>${lt && !rvw ? `<span class="pr-cap-l">+ ${left} on the way out</span>` : ''}`
        : `<span>${P.meter ? A.esc(P.meter.textContent) : ''}</span>`;
      const meta = st.querySelector('.pr-meta'); meta.append(ARENA.el(`<span>${A.esc(P.sub)}</span>`)); if (P.wx){ P.wx.className = 'pr-wx'; meta.append(P.wx); }
      const acts = st.querySelector('.pr-acts');
      if (P.remind){ if (P.remind.matches('button')){ P.remind.setAttribute('aria-label', 'Remind me the night before'); P.remind.lastChild.textContent = 'Remind me'; st.querySelector('.pr-head').append(P.remind); } else acts.append(P.remind); }
      if (P.vleave) acts.append(P.vleave);
      P.q.querySelectorAll('.ppl').forEach(x => x.remove());
      P.stubs.forEach(s => { if (s.querySelector('button, .phase')) [...s.children].forEach(c => acts.append(c)); });
      if (!acts.children.length) acts.remove();
      if (P.pf){ P.pf.classList.add('pr-track'); P.pf.classList.remove('fadeR');
        /* same measure as the tube (main list: not pack-last, not buy-or-prep), so the numbers add up */
        const MI = t.items.filter(i => !i.last && i.stage !== 'get'), of = fn => { const a = MI.filter(fn); return [a.filter(i => i.stage === 'packed').length, a.length]; };
        P.pf.querySelectorAll('button').forEach(b => { const v = b.dataset.v, c = of(v === 'all' ? () => true : v === 'shared' ? i => !i.who : i => i.who === v); if (!c[1]) return;
          b.setAttribute('aria-label', `${b.textContent.trim()}, ${c[0]} of ${c[1]} packed`); b.append(ARENA.el(`<small aria-hidden="true">${c[0]}/${c[1]}</small>`)); });
        st.append(P.pf); }
      P.q.remove(); if (P.hd) P.hd.remove();

      /* ---- 2. the run: every remaining board block, in the app's own order, docked to the tube ---- */
      if (P.sec.pack && !gone){ const pk = ARENA.unwrap(P.sec.pack);
        const loose = [...pk.children].filter(c => c.matches('ul.list'));
        loose.forEach(ul => { const n = ul.querySelectorAll('li.it[data-id]').length;
          const m = ARENA.el(`<div class="pr-loose" data-fold="pack"><div class="pr-h"><h2>To pack</h2>${n ? `<span>${n} left</span>` : ''}</div></div>`); ul.replaceWith(m); m.append(ul); });
        pk.replaceWith(...pk.childNodes); }
      const run = ARENA.el('<div class="pr-run"></div>');
      if (P.add && P.add.parentNode && !gone) P.B.prepend(P.add);          /* the intake port opens the run */
      [...P.B.children].forEach(n => {
        if (n.nodeType !== 1) return;
        n.classList.add('pr-mod'); run.append(n);
        const fold = n.dataset.fold || '', kit = fold.startsWith('trip-kit-') ? fold.slice(9) : null;
        if (n.matches('form.add')){ n.classList.add('pr-intake'); return; }   /* its own Add button becomes the socket */
        if (n.matches('.wxp')){ n.classList.add('pr-inlet'); const i = n.querySelector('p .ic'); n.prepend(sock(i ? i.querySelector('use').getAttribute('href').slice(3) : 'umbrella')); if (i) i.remove(); return; }
        if (n.matches('.v-outcta, button.pri, .pri.go')){ n.classList.add('pr-exit'); return; }
        if (kit){ n.classList.add('pr-tray', 'pr-kit');
          const all = t.items.filter(i => i.kit === kit && !i.last && i.stage !== 'get' && fw(i)), dn = all.filter(i => i.stage === 'packed').length;
          gauge(n, 'kit:' + kit + ':' + pf, f3(dn, all.length));
          const s = n.querySelector('summary'), b = s.querySelector('.st .badge');
          if (b){ b.className = 'pr-sock pr-sock-kit'; s.prepend(b); }
          const c = s.querySelector('.cnt'); if (c) c.replaceWith(ARENA.el(`<span class="pr-of">${dn} of ${all.length}</span>`));
          s.after(ARENA.el('<span class="pr-mini" aria-hidden="true"><i></i></span>'));
          return; }
        if (n.matches('.pr-loose')){ n.classList.add('pr-tray', 'pr-kit'); const all = t.items.filter(i => !i.last && i.stage !== 'get' && fw(i));
          gauge(n, 'loose:' + pf, f3(all.filter(i => i.stage === 'packed').length, all.length)); n.prepend(sock('luggage')); n.querySelector('.pr-h').after(ARENA.el('<span class="pr-mini" aria-hidden="true"><i></i></span>')); return; }
        if (n.matches('details.sec')){ const k = SOCK[fold] || 'check'; n.querySelector('summary').prepend(sock(k));
          n.classList.add(fold === 'get' ? 'pr-buy' : fold === 'last' ? 'pr-lastmod' : fold === 'packed' ? 'pr-done' : fold === 'buynext' ? 'pr-wish' : 'pr-tray');
          if (fold === 'get' || fold === 'last' || fold === 'pack' || fold === 'rv-items') n.classList.add('pr-tray');
          if (fold === 'last'){ gauge(n, 'lastmod', f3(ld, lt)); n.querySelector('summary').after(ARENA.el('<span class="pr-mini" aria-hidden="true"><i></i></span>')); }
          if (fold === 'packed') n.style.setProperty('--f', 1);
          return; }
        n.classList.add('pr-plain'); n.prepend(ARENA.el('<span class="pr-dot" aria-hidden="true"></span>'));
      });
      P.B.classList.add('pr-board'); P.B.append(st, run);
    }); },
    /* the fills settle from the last drawn level to the new one after every render */
    after(app){ const els = app.querySelectorAll('.pr-board [data-g]'); if (!els.length) return;
      requestAnimationFrame(() => requestAnimationFrame(() => els.forEach(e => { e.style.setProperty('--f', e.dataset.f); prev[e.dataset.g] = e.dataset.f; }))); }
  };
})();
