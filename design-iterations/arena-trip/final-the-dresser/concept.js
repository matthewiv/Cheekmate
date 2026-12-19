/* "The Dresser": Pip's cage stands on a painted family dresser. Each packing category is a drawer you empty into his cheeks. */
ARENA.concept = {
  tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const A = ARENA.api, T = P.t, B = P.B;
    /* ---- data for the gauge and the name tapes (same rule as the meter: main list = not pack-last, not buy/prep) ---- */
    const main = T.items.filter(i => !i.last && i.stage !== 'get');
    const kits = [], by = new Map();
    for (const i of main){ if (!by.has(i.kit)){ const g = {k: i.kit, n: 0, d: 0}; by.set(i.kit, g); kits.push(g); } const g = by.get(i.kit); g.n++; if (i.stage === 'packed') g.d++; }
    const lastI = T.items.filter(i => i.last && i.stage !== 'get'), lt = lastI.length, ld = lastI.filter(i => i.stage === 'packed').length;
    const md = main.filter(i => i.stage === 'packed').length, mt = main.length;
    /* ---- kicker: when · route or nights · mode ---- */
    const ty = T.type || 'flight', parts = P.sub.split(' · ');
    const cf = ty === 'flight' ? A.code(P.from) : '', ct = ty === 'flight' ? A.code(T.name) : '';
    const kick = cf && ct && cf !== ct ? `${P.when} · ${cf} → ${ct} · ${parts[0]}` : `${P.when} · ${P.sub}`;
    const head = P.review ? `<h2 class="dr-count dr-txt">${A.esc(P.when)}</h2>`
      : P.nLeft ? `<h2 class="dr-count"><b>${P.nLeft}</b> <span>left to pack</span></h2>` : `<h2 class="dr-count dr-txt">${A.esc(P.left)}</h2>`;
    const bins = mt ? kits.map(g => `<i class="${g.d === g.n ? 'full' : ''}" style="--f:${(g.d / g.n).toFixed(3)}"></i>`).join('')
      + (lt ? `<i class="last${ld === lt ? ' full' : ''}" style="--f:${(ld / lt).toFixed(3)}"></i>` : '') : '';
    const cols = mt ? kits.map(g => `minmax(18px, ${g.n}fr)`).join(' ') + (lt ? ` minmax(18px, ${Math.max(lt, 1)}fr)` : '') : '1fr';
    const vt = mt ? `${md} of ${mt} in Pip’s cheeks${lt ? `, ${lt - ld} to pack last` : ''}` : 'Nothing on the list yet';
    const gauge = `<div class="dr-gauge${lt && mt ? ' has-last' : ''}${mt ? '' : ' none'}" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${mt || 1}" aria-valuenow="${mt ? md : 0}" aria-valuetext="${vt}" style="grid-template-columns:${cols}">${mt ? bins : '<span>Add things to fill Pip’s cheeks</span>'}</div>`;
    const rail = ARENA.el(`<section class="hero dr-rail" aria-label="${A.esc(P.q.getAttribute("aria-label"))}">
      <p class="dr-kick">${P.seed ? P.seed.outerHTML : ''}<span>${A.esc(kick)}</span></p>
      <div class="dr-head">${head}${P.later && !P.review ? `<small class="dr-later">${A.esc(P.later)}</small>` : ''}</div>
      ${gauge}
      <p class="dr-cap">${mt ? `<span><b>${md} of ${mt}</b> in Pip’s cheeks</span>` : ''}</p></section>`);
    const cap = rail.querySelector('.dr-cap');
    if (P.wx){ const w = ARENA.el('<span class="dr-wx"></span>'); w.append(...P.wx.childNodes); cap.append(w); }
    if (!cap.children.length) cap.remove();
    /* ---- trip actions, in this order: Home?/Packing-Review, Day bag + Checkout sweep, Leaving today, Heading out, Remind ---- */
    const acts = ARENA.el('<div class="dr-acts"></div>');
    for (const s of ['.fcall.otw', '.phase', '.awayb', '.strip']){ const n = P.q.querySelector(s); if (n) acts.append(n); }
    if (acts.querySelector('.awayb')) acts.querySelectorAll('.awayb button').forEach(b => b.classList.add('dr-small'));
    if (P.vleave) acts.append(P.vleave);
    const rem = P.q.querySelector('.remind'); if (rem) acts.append(rem);
    const ppl = P.q.querySelector('.ppl'); if (ppl) acts.append(ppl);           /* hidden today, kept */
    if (acts.children.length) rail.append(acts);
    P.q.replaceWith(rail); if (P.hd) P.hd.remove();
    rail.before(ARENA.el('<div class="dr-slab" aria-hidden="true"></div>'));
    /* ---- name tapes ---- */
    if (P.pf){ P.pf.classList.add('dr-tapes');
      P.pf.querySelectorAll('button[data-act=pf]').forEach(b => { const v = b.dataset.v; if (v === 'all') return;
        const mine = main.filter(i => v === 'shared' ? !i.who : i.who === v); if (!mine.length) return;
        const left = mine.filter(i => i.stage !== 'packed').length;
        b.insertAdjacentHTML('beforeend', left ? `<span class="dr-n"><span class="vh">, </span>${left}<span class="vh"> left</span></span>`
          : `<span class="dr-n ok">${ARENA.icon('check')}<span class="vh">, all packed</span></span>`); }); }
    if (P.wxp) P.wxp.classList.add('dr-cubby');
    /* ---- drawers ---- */
    /* completed: the cabinet needs no "To pack" header of its own, its drawers say what is inside */
    if (P.sec.pack){ const cab = ARENA.unwrap(P.sec.pack); cab.classList.add('dr-cab'); const ad = cab.querySelector(':scope > form.add'); if (ad && cab.querySelector('li.it[data-id]')) cab.append(ad); }
    B.querySelectorAll('details.sec').forEach(d => d.classList.add('dr-drawer'));
    if (P.sec.get) P.sec.get.classList.add('dr-buy');
    if (P.sec.last){ P.sec.last.classList.add('dr-last'); const st = P.sec.last.querySelector(':scope > summary .st'); if (st) st.insertAdjacentHTML('afterbegin', `<span class="badge" aria-hidden="true">${ARENA.icon('key')}</span>`); }
    if (P.sec.packed) P.sec.packed.classList.add('dr-packed');
    B.classList.add('dr-board');
    const plinth = ARENA.el('<div class="dr-plinth" aria-hidden="true"><i></i><i></i></div>');
    const inst = B.querySelector(':scope > .install'); if (inst) inst.before(plinth); else B.append(plinth);
  }); }
};
