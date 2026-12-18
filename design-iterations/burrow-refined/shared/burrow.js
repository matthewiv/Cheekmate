/* Refined Burrow: UI templates shared by the three variations.
   Gameplay and data come from ../../shared/core.js (unchanged mechanics); Pip's animation from pip-stage.js.
   Each variation page sets window.VARIANT and its own CSS overrides; nothing else differs. */
(() => {
'use strict';
const V = Object.assign({ bubble: true, props: 'build', demo: 3, quest: true, mini: 'aria-hidden', bigFeed: false, react: 'milestones', summary: true }, window.VARIANT);
const PS = window.PipStage;
const UI = { view: null, menu: null, open: {}, demo: [], demoStep: null, sayT: 0 };

/* ---------- room: scene + props + Pip, collapses on scroll on the Trip screen ---------- */
function room(H, o = {}) {
  return `<div class="room ${o.cls || ''}"${o.hidden ? ' aria-hidden="true"' : ''}>
    <div class="scene" aria-hidden="true" style="background-image:${PS.bg('room.back')}"><div class="scene-front" style="background-image:${PS.bg('room.front')}"></div>${o.props || ''}</div>
    ${o.top || ''}${o.say != null ? `<p class="bubble" id="pip-say">${H.esc(o.say)}</p>` : ''}
    <div class="pip">${o.pip || ''}</div>${o.extra || ''}</div>`;
}
/* environmental props build up as onboarding answers come in (placeholder slots for final art) */
function props(H, upto, fresh) {
  if (V.props === 'none') return '';
  const t = H.S.trip, k = n => `prop${n === fresh ? ' is-new' : ''}`, out = [];
  if (upto >= 1) out.push(`<div class="${k(1)} postcard" data-asset="prop.postcard"><span class="pin"></span>${H.icon(H.TYPES[t.type].icon)}<b class="pc-dest">${H.esc(t.dest || 'Somewhere')}</b></div>`);
  if (upto >= 2) out.push(`<div class="${k(2)} cal" data-asset="prop.calendar"><i></i><b>${t.nights}</b><small>${t.nights === 1 ? 'night' : 'nights'}</small></div>`);
  if (upto >= 3 && V.props === 'build') out.push(`<div class="${k(3)} tag" data-asset="prop.luggage-tag"><span class="pin"></span>${H.icon(H.TYPES[t.type].icon)}<b>${H.TYPES[t.type].n}</b></div>`);
  if (upto >= 4 && V.props === 'build') out.push(`<div class="${k(4)} bunting" data-asset="prop.bunting">${H.people().map(p => `<i>${H.esc((p.name || '?')[0])}</i>`).join('')}</div>`);
  return out.join('');
}
const live = (H, o = {}) => PS.html('pip.live', { cls: 'ps-idle', rig: H.rig(o) });

/* ---------- onboarding ---------- */
const POSE = { where: 'pip.where', when: 'pip.when', type: 'pip.type', who: 'pip.who' };
function onb(H) {
  const o = H.onbStep(), S = H.S, n = o.n;
  if (o.k === 'hello') return `<main class="onb s-hello">${room(H, { pip: PS.html('pip.hello', { cls: 'bob' }) })}
    <section class="panel"><h1>${o.h}<span>${o.h2}</span></h1>
    <p class="lede">I keep your packing list in my cheeks. Everything you pack goes in, and they get rounder.</p>
    <div class="acts"><button type="button" class="btn press" data-act="next">Let’s pack</button></div></section></main>`;
  const steps = `<div class="steps" role="img" aria-label="Step ${n} of ${o.of}">${Array.from({ length: o.of }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
  const label = o.k === 'list' ? 'Start packing' : o.k === 'who' && !S.trip.people.length ? 'Just me' : 'Continue';
  const isList = o.k === 'list';
  if (isList && UI.demoStep !== S.items.length) { UI.demo = []; UI.demoStep = S.items.length; }
  const pip = isList ? live(H, { cheek: 1 + .14 * UI.demo.length, label: 'Pip' }) : PS.html(POSE[o.k], { cls: 'bob' });
  const say = isList ? (UI.demo.length ? 'Mmf! That’s how it works.' : 'Go on, feed me one.') : null;
  return `<main class="onb s-${o.k}">${room(H, { hidden: !isList, pip, say, props: props(H, isList ? 4 : n - 1, n - 1) })}
    <section class="panel">${steps}<h1 tabindex="-1">${H.esc(o.h)}${o.h2 ? ` <span>${o.h2}</span>` : ''}</h1>
    ${isList ? demo(H) : ''}<div class="body">${isList && !V.summary ? '' : H.fields()}</div>
    <div class="acts"><button type="button" class="iconbtn back press" data-act="back" aria-label="Back">${H.icon('arrow_back')}</button><button type="button" class="btn press" data-act="next"${o.canNext ? '' : ' disabled'}>${label}</button></div></section></main>`;
}
/* the cheek lesson: feed Pip a few real items from the new list */
function demo(H) {
  const seen = new Set(), picks = H.S.items.filter(i => !i.last && !seen.has(i.g) && seen.add(i.g)).slice(0, V.demo);
  return `<div class="demo"><p class="demo-h"><b>How it works:</b> pack something and it goes in my cheeks. Try it.</p>
    <div class="demo-row">${picks.map((i, n) => `<button type="button" class="seedchip press" data-act="demo" data-v="${n}" aria-pressed="${UI.demo.includes(n)}">${H.icon(H.itemIcon(i))}<span>${H.esc(i.name)}</span></button>`).join('')}</div></div>`;
}

/* ---------- trip ---------- */
function trip(H) {
  const st = H.stats(), d = H.dates(), sx = H.sections(), S = H.S, T = H.TYPES[S.trip.type];
  const meter = (cls) => `<div class="meter ${cls}" role="progressbar" aria-label="Packed" aria-valuenow="${st.pct}" aria-valuemin="0" aria-valuemax="100" style="--w:${st.pct}%"><i></i><span>${st.done} / ${st.total} in Pip’s cheeks</span></div>`;
  const top = `<div class="roomtop"><button type="button" class="tsw" data-act="tripmenu" aria-haspopup="dialog" aria-label="Trips. Current trip: ${H.esc(S.trip.dest)}">${H.esc(S.trip.dest)}${H.icon('expand_more')}</button>
    <button type="button" class="iconbtn" data-act="settings" aria-haspopup="dialog" aria-label="Settings">${H.icon('settings')}</button></div>`;
  const mini = `<div class="mini"${V.mini === 'aria-hidden' ? ' aria-hidden="true"' : ''}>${meter('m-mini')}<small class="mini-st">${H.esc(H.status(st))}</small></div>`;
  const pip = `<button type="button" class="pip-btn" data-act="poke" aria-label="Pip, cheeks ${st.pct}% full. Say hi">${live(H)}</button><p class="say-mini" aria-hidden="true"></p>`;
  const group = (title, meta, items, cls = '') => `<section class="grp ${cls}"><h3 class="gh"><span>${title}</span>${meta ? `<small>${meta}</small>` : ''}</h3><ul class="rows">${items.map(i => H.row(i)).join('')}</ul></section>`;
  const drawer = (id, title, items) => items.length ? `<details class="drawer" data-d="${id}"${UI.open[id] ? ' open' : ''}><summary>${H.icon('expand_more')}${title} <span>${items.length}</span></summary><ul class="rows">${items.map(i => H.row(i)).join('')}</ul></details>` : '';
  return `<main class="trip"><h1 class="sr">${H.esc(S.trip.dest)} trip</h1>
    ${room(H, { cls: 'collapsible', top, say: V.bubble ? H.status(st) : null, pip, extra: mini, props: V.props === 'build' ? props(H, 2) : '' })}
    <section class="board">
      ${V.quest ? `<div class="quest"><div class="quest-top"><span class="seed">${H.icon(T.icon)}</span><span><b>${H.esc(S.trip.dest)} · ${d.when}</b><small>${S.trip.nights} nights · ${T.n}</small></span></div>${meter('')}</div>` : ''}
      <div class="lefthd"><h2>${st.left ? `${st.left} ${st.left === 1 ? 'thing' : 'things'} left to pack` : 'Main list done'}</h2>${st.lastTotal ? `<small>+ ${st.lastTotal - st.lastDone} on the way out</small>` : ''}</div>
      ${H.filters()}
      ${sx.groups.map(g => group(g.g, `${g.items.length} left`, g.items)).join('')}
      ${sx.groups.length ? '' : `<p class="donecard">${H.icon('check')}Everything on the main list is in my cheeks.</p>`}
      ${st.lastTotal ? `${sx.last.length ? group('Pack last', `${sx.last.length} to grab`, sx.last, 'last') : ''}<button type="button" class="btn press outcta" data-act="out">${H.icon('luggage')}Heading out</button>` : ''}
      ${sx.get.length ? group('Buy or prep', '', sx.get) : ''}
      ${drawer('packed', 'In Pip’s cheeks', sx.packed)}${drawer('skipped', 'Skipped', sx.skipped)}
    </section></main>${tabs(H)}${menu(H)}`;
}
function tabs(H) { return `<nav class="tabs" aria-label="Sections">${H.tabs().map(t => `<button type="button" class="tab" data-act="tab" data-v="${t.id}"${t.active ? ' aria-current="page"' : ''}>${H.icon(t.icon)}<span>${t.label}</span></button>`).join('')}</nav>`; }

/* trip switcher (single home for New trip) and settings: bottom sheets */
function menu(H) {
  if (!UI.menu) return '';
  const S = H.S, d = H.dates(), trip = UI.menu === 'trip';
  const body = trip
    ? `<button type="button" class="cur" data-act="closemenu" aria-current="true">${H.icon(H.TYPES[S.trip.type].icon)}<span><b>${H.esc(S.trip.dest)}</b><small>${d.when} · ${S.trip.nights} nights</small></span>${H.icon('check')}</button>
       <button type="button" data-act="goto" data-v="where">${H.icon('add')}New trip</button>`
    : `<button type="button" data-act="goto" data-v="who">${H.icon('group')}Who’s coming</button>
       <button type="button" data-act="goto" data-v="when">${H.icon('event')}Dates and nights</button>
       <button type="button" data-act="goto" data-v="hello">${H.icon('restart_alt')}Start over</button>`;
  return `<div class="pq-scrim" data-act="closemenu"></div><div class="pq-sheet" role="dialog" aria-modal="true" aria-labelledby="mh"><h2 id="mh" class="sheet-t">${trip ? 'Your trips' : 'Settings'}</h2>${body}<button type="button" class="pq-sheet-cancel" data-act="closemenu">Close</button></div>`;
}

/* ---------- heading out ---------- */
function out(H) {
  const st = H.stats(), last = H.S.items.filter(i => i.last && i.st !== 'skip');
  return `<div class="out" role="dialog" aria-modal="true" aria-labelledby="out-h"><div class="out-in">
    <div class="out-top"><button type="button" class="iconbtn" data-act="outclose" aria-label="Close">${H.icon('close')}</button></div>
    <div class="out-stage">${PS.html(st.all ? 'pip.out-full' : 'pip.out', { cls: 'out-pip' })}</div>
    <h1 id="out-h">${st.all ? 'All packed' : 'Heading out'}</h1>
    <p class="out-say">${st.all ? 'Cheeks full. Let’s go.' : `Grab these on the way out · ${st.lastDone} of ${st.lastTotal}`}</p>
    <ul class="rows">${last.map(i => H.row(i)).join('')}</ul>
    <button type="button" class="btn press" data-act="outclose">${st.all ? 'Lock up' : 'Back to the list'}</button></div></div>`;
}

/* ---------- secondary tabs ---------- */
function closet(H) {
  return `<main class="plain"><header class="ph"><h1>Closet</h1><p>Everything I know how to pack.</p></header>
    <ul class="cl">${H.closetData().map(c => `<li><h2>${H.icon(c.icon)}${c.g}<small>${c.items.length}</small></h2><p>${H.esc(c.items.join(' · '))}</p></li>`).join('')}</ul></main>${tabs(H)}`;
}
function history(H) {
  return `<main class="plain"><header class="ph"><h1>Past trips</h1></header><div class="empty">${PS.html('pip.explorer', { cls: 'emp' })}<h2>No trips yet</h2><p>When you lock up after a trip, I’ll keep it here.</p></div></main>${tabs(H)}`;
}

/* ---------- behaviour ---------- */
const POKE = st => st.done === 0 ? ['Feed me something.', 'I’m peckish.', 'Empty cheeks. Sad.'] : st.left === 0 ? ['Stuffed.', 'Not one more seed.'] : [`${st.left} to go. I’ve got room.`, `Cheeks at ${st.pct}%.`, 'Nom. More please.'];
function sayMini(text) {
  const el = document.querySelector('.say-mini'); if (!el) return;
  el.textContent = text; el.classList.add('on'); clearTimeout(UI.sayT); UI.sayT = setTimeout(() => el.classList.remove('on'), 1800);
}
const acts = {
  poke() { const H = window.PQ, st = H.stats(), line = H.pick(POKE(st)); PS.react('poke'); if (k() > .5 || !V.bubble) sayMini(line); else PS.say(document.getElementById('pip-say'), line); },
  demo(e, el) {
    const H = window.PQ, n = +el.dataset.v; if (UI.demo.includes(n)) return;
    UI.demo.push(n); el.setAttribute('aria-pressed', 'true');
    PS.feed({ from: el.getBoundingClientRect(), icon: el.querySelector('.mi').outerHTML, cheek: 1 + .14 * UI.demo.length, big: V.bigFeed });
    PS.say(document.getElementById('pip-say'), UI.demo.length === 1 ? 'Mmf! That’s how it works.' : UI.demo.length < V.demo ? 'Rounder already.' : 'See? Full cheeks, full suitcase.');
  },
  tripmenu() { UI.menu = 'trip'; window.PQ.render(); },
  settings() { UI.menu = 'settings'; window.PQ.render(); },
  closemenu() { UI.menu = null; window.PQ.render(); document.querySelector('[data-act=tripmenu]')?.focus(); },
  goto(e, el) { UI.menu = null; location.hash = '#' + el.dataset.v; }
};
function onPack(from, item, before, after) {
  const H = window.PQ;
  PS.feed({ from, icon: H.icon(H.itemIcon(item)), big: V.bigFeed }).then(() => {
    const groupDone = H.S.items.filter(x => x.g === item.g && !x.last && x.st !== 'skip' && x.st !== 'get').every(x => x.st === 'packed');
    if (after.all) PS.react('pip.cheer');
    else if (V.react !== 'final' && after.left === 0 && before.left > 0) PS.react('pip.cheer');
    else if (V.react === 'all' && (groupDone || (after.p >= .5 && before.p < .5))) PS.react('pip.hop');
  });
}

/* collapsing room: k = 0 (full) .. 1 (compact); purely visual, set from scroll position */
let range = 0;
const k = () => range ? Math.min(1, Math.max(0, scrollY / range)) : 0;
function sync() {
  const cs = getComputedStyle(document.documentElement);
  range = (parseFloat(cs.getPropertyValue('--rmax')) || 0) - (parseFloat(cs.getPropertyValue('--rmin')) || 0);
  document.documentElement.style.setProperty('--k', k().toFixed(3));
  document.documentElement.classList.toggle('is-compact', k() > .5);
}
let raf = 0;
addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; sync(); }); }, { passive: true });
addEventListener('resize', sync);
addEventListener('keydown', e => { if (e.key === 'Escape' && UI.menu) acts.closemenu(); });
document.addEventListener('toggle', e => { const d = e.target.closest?.('details[data-d]'); if (d) UI.open[d.dataset.d] = d.open; }, true);
document.addEventListener('input', e => { if (e.target.matches('[data-bind=dest]')) { const b = document.querySelector('.pc-dest'); if (b) b.textContent = e.target.value.trim() || 'Somewhere'; } });
addEventListener('hashchange', () => { UI.menu = null; PS.reset(); });

function after(H) {
  if (UI.view !== H.S.view) { UI.view = H.S.view; PS.reset(); }
  sync(); PS.mount(document);
  if (UI.menu) document.querySelector('.pq-sheet button')?.focus({ preventScroll: true });
  document.documentElement.dataset.variant = V.id;
}

window.DIR = { onb, trip, out, closet, history, after, onPack, acts };
})();
