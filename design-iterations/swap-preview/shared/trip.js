/* SWAP PREVIEW, Trip side: the dresser's drawers become the Closet's icon-only category tabs joined to a coloured category band.
   SWAP.trip(rest, api) is called by the preview's copy of the dresserTrip block (build.py replaces only the "dresser" half of it; the Pinboard code is production's own).
   It receives the app's own rendered sections (Buy or prep, To pack with its kit groups, Pack last, Packed, Buy for next time, or the review lists), makes one tab for each,
   and shows the chosen one. Rows, forms and buttons are the app's own nodes, so packing, quantities, options, Add an item and the shopping list work exactly as before.
   Nothing is stored: the chosen tab is kept for the session only. Styles: swap.css (the tab and band rules are the Closet's, from closet-final/shared/inventory.css). */
(() => {
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const state = { tab: null, trip: null };
const RM = matchMedia('(prefers-reduced-motion: reduce)');
let api = null;
const GL = id => `<svg class="il gly" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#m-${id}"/></svg>`;
const COL = { get: '#d98a1c', pack: 'var(--bw-teal)', last: '#c4573b', packed: '#4f9a6a', buynext: '#7b8496', 'rv-items': 'var(--bw-teal)' };
const ICON = { get: 'sell', pack: 'luggage', last: 'key', packed: 'check', buynext: 'history', 'rv-items': 'luggage' };
const tabId = k => 'sw-tab-' + k.replace(/[^\w-]/g, '-');

function trip(rest, a){
  api = a; const DZ = a.DZ;
  const secs = [...rest.querySelectorAll(':scope > details.sec[data-fold]')]; if (!secs.length) return null;
  const by = f => secs.find(s => s.dataset.fold === f);
  const count = d => { const c = d && d.querySelector(':scope > summary .cnt'); const n = c ? parseInt(c.textContent, 10) : NaN; return isNaN(n) ? 0 : n; };
  const title = d => { const s = d.querySelector(':scope > summary .st'); return s ? s.textContent.trim() : ''; };
  const tabs = [];
  secs.forEach(d => { const f = d.dataset.fold;
    if (f === 'pack'){
      const kits = [...d.querySelectorAll('details.sec[data-fold^=trip-kit-]')];
      tabs.push({ key: 'pack', label: title(d), icon: ICON.pack, col: COL.pack, n: count(d) || kits.reduce((t, k) => t + count(k), 0), sec: d, kits });
      kits.forEach(k => { const name = k.dataset.fold.slice('trip-kit-'.length);
        tabs.push({ key: 'kit:' + name, label: name, icon: a.KMS[name] || a.KMS.Other, col: a.KITS[name] || '#7b8496', n: count(k), sec: k, kit: true, parent: d }); });
    } else tabs.push({ key: f, label: title(d), icon: ICON[f] || 'luggage', col: COL[f] || '#7b8496', n: count(d), sec: d }); });
  /* the chosen tab survives re-renders (checking a thing off) but not a different trip, and falls back when its section has gone (last item packed) */
  const tid = a.tripId(); if (state.trip !== tid){ state.trip = tid; state.tab = null; }
  let cur = tabs.find(t => t.key === state.tab) || tabs.find(t => t.key === 'pack') || tabs[0]; state.tab = cur.key;
  /* panel content: the app's own nodes, the section header dropped (the band says it) and kit groups flattened to labelled lists (they are tabs now) */
  const panel = document.createElement('div'); panel.className = 'sw-panel dr-drawer'; panel.id = 'sw-panel'; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', tabId(cur.key));
  const sec = cur.sec, add = (cur.kit ? cur.parent : sec).querySelector(':scope > form.add');
  if (cur.kit){ [...sec.children].forEach(c => { if (c.nodeName !== 'SUMMARY') panel.append(c); }); }
  else [...sec.children].forEach(c => { if (c.nodeName === 'SUMMARY') return;
    if (c.matches && c.matches('details.sec[data-fold^=trip-kit-]')){ const h = DZ.el(`<h3 class="sw-kith">${(c.querySelector(':scope > summary .st') || {}).innerHTML || ''}<span class="cnt">${count(c) || ''}</span></h3>`); panel.append(h);
      [...c.children].forEach(x => { if (x.nodeName !== 'SUMMARY') panel.append(x); }); }
    else panel.append(c); });
  /* Add an item sits last in the list it adds to, as in the drawers */
  if (add && (cur.key === 'pack' || cur.kit) && panel.querySelector('li.it[data-id]')) panel.append(add);
  /* ---- tabs + band (markup and classes are the Closet's) ---- */
  const tab = t => { const on = t.key === cur.key;
    return `<button role="tab" class="iv-tab${t.key === 'get' ? ' buy' : ''}" id="${esc(tabId(t.key))}" data-sw="tab" data-v="${esc(t.key)}" aria-selected="${on}" aria-controls="sw-panel" tabindex="${on ? 0 : -1}" aria-label="${esc(t.label)}${t.n ? ', ' + t.n : ''}" title="${esc(t.label)}" style="--k:${t.col}">
      <span class="iv-tart">${GL(t.icon)}</span></button>`; };
  const nav = DZ.el(`<div class="iv-pin inv sw-nav"><div class="iv-tabs-wrap"><div class="iv-tabs"><div class="iv-tlist" role="tablist" aria-label="Packing lists">${tabs.map(tab).join('')}</div></div>
      <span class="iv-fade l" aria-hidden="true"></span><span class="iv-fade r" aria-hidden="true"></span></div>
    <div class="iv-cathead" style="--k:${cur.col}"><h2 class="iv-catname" id="sw-cat-h">${esc(cur.label)}</h2>${cur.n ? `<span class="iv-catn">${cur.n}<span class="iv-vh"> ${/^(pack|get|last|kit:)/.test(cur.key) ? 'to go' : cur.n === 1 ? 'item' : 'items'}</span></span>` : ''}</div></div>`);
  const wrap = DZ.el(`<section class="sw-trip dr-board dr-v-d dr-craft" aria-label="Packing"><div class="iv-surface sw-surface" style="--kk:${cur.col}"></div></section>`);
  const surf = wrap.firstChild; surf.append(nav, panel);
  /* whatever the app rendered that is not a section (quick-turnaround note, install card) stays where it was, under the lists */
  /* whatever the app rendered that is not a section stays on the side of the lists where it was: above (quick-turnaround note, kid-list button) or below (install card) */
  const kids = [...rest.children], first = kids.findIndex(c => c.matches('details.sec[data-fold]'));
  const mk = list => { if (!list.length) return null; const box = document.createElement('div'); box.className = 'sw-rest'; list.forEach(c => box.append(c)); return box; };
  const above = mk(kids.filter((c, i) => i < first && !c.matches('details.sec[data-fold]'))), below = mk(kids.filter((c, i) => i > first && !c.matches('details.sec[data-fold]')));
  if (above) wrap.prepend(above); if (below) wrap.append(below);
  return wrap;
}

/* ---- events and after-render care (preview state only) ---- */
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-sw=tab]'); if (!b || !api) return;
  const y = scrollY, pinned = pinIsStuck(); state.tab = b.dataset.v; api.render();
  const n = document.getElementById(tabId(state.tab)); if (n) n.focus({ preventScroll: true });
  if (!pinned) scrollTo(0, y);
  try { if (navigator.vibrate) navigator.vibrate(5); } catch (x) {}
}, true);
document.addEventListener('keydown', e => {
  const t = e.target.closest && e.target.closest('.sw-nav [role=tab]'); if (!t || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
  e.preventDefault(); const all = [...document.querySelectorAll('.sw-nav [role=tab]')], ix = all.indexOf(t);
  const nx = e.key === 'Home' ? all[0] : e.key === 'End' ? all[all.length - 1] : all[(ix + (e.key === 'ArrowRight' ? 1 : -1) + all.length) % all.length]; nx.click();
});
let tabX = 0;
document.addEventListener('scroll', e => { const t = e.target; if (t.classList && t.classList.contains('iv-tabs') && t.closest('.sw-nav')){ tabX = t.scrollLeft; edge(t); } }, true);
function edge(t){ const w = t.parentNode; w.classList.toggle('at-l', t.scrollLeft < 4); w.classList.toggle('at-r', t.scrollLeft + t.clientWidth > t.scrollWidth - 4); }
let pinTop = 60;
function pinIsStuck(){ const p = document.querySelector('.sw-nav'); return !!p && p.classList.contains('stuck'); }
function stuck(){ const p = document.querySelector('.sw-nav'); if (!p) return; const r = p.getBoundingClientRect(), sf = p.parentNode.getBoundingClientRect();
  p.classList.toggle('stuck', r.top <= pinTop + 0.5 && sf.top < pinTop - 1 && sf.bottom > pinTop + p.offsetHeight + 40); }
let raf = 0; addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; stuck(); }); }, { passive: true });
function after(){
  const nav = document.querySelector('.sw-nav'); if (!nav) return;
  const hd = document.querySelector('header.top'); pinTop = Math.max(0, Math.round(hd ? hd.getBoundingClientRect().height : 60) - 2); nav.style.setProperty('--iv-pin-top', pinTop + 'px');
  const tabs = nav.querySelector('.iv-tabs'); if (tabs){ tabs.scrollLeft = tabX;
    const on = tabs.querySelector('[aria-selected=true]'); if (on){ const l = on.offsetLeft - tabs.offsetLeft, r = l + on.offsetWidth;
      if (l < tabs.scrollLeft + 16) tabs.scrollLeft = Math.max(0, l - 24); else if (r > tabs.scrollLeft + tabs.clientWidth - 16) tabs.scrollLeft = r - tabs.clientWidth + 40; tabX = tabs.scrollLeft; }
    edge(tabs); }
  stuck();
}
const obs = () => { const app = document.getElementById('app'); if (app) new MutationObserver(after).observe(app, { childList: true }); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', obs); else obs();
window.SWAP = { trip, state };
})();
