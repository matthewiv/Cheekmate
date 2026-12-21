/* SWAP PREVIEW, Closet side: the approved Closet (Concept B, Open collection) with its category tabs swapped for the dresser.
   Drawers are the Closet's groups; opening one shows its belongings in the Open collection grid. Derived from closet-final/shared/inventory.js; every item action is still the app's own.
   (Original header follows.)
   Closet inventory preview layer (Concept B, Open collection; html.inv-on scopes the styling in inventory.css).
   INV.wrap(closetHTML, api) replaces the Closet screen's markup. It never edits production code:
     - item actions are the app's own data-act buttons inside a [data-cid] element (more, clast, cnight, cperson, cbag, cren, calltypes, bought, rmc, addcloset),
       so the app's click handler does the work and its undo toasts still appear,
     - day packs open the app's own editor (#pkd, data-act pkopen / pknew); this layer only adds a live bag preview to it,
     - the detail panel is the app's own "open item" state (openId), the rename field is the app's own #ren.
   Preview-only state kept here: the chosen category tab, search text, sort order, select mode and the add sheet.
   New capability, flagged for approval: moving belongings to another group (single or in bulk). It writes the existing kit field only. */
(() => {
const q = new URLSearchParams(location.search);
document.documentElement.dataset.wall = q.get('wall') === 'plain' ? 'plain' : 'on';
const st = { open: new Set((q.get('open') || '').split(',').filter(Boolean)), shown: new Set(), last: null, q: q.get('q') || '', sort: 'az', search: !!q.get('q'), sel: q.has('sel') ? new Set() : null, add: q.has('add'), groups: q.has('groups'), moveFor: null };
let lastSheet = '', A = null, tabX = 0, shelfX = 0, wantFocus = null, scrollTab = true, bump = false, keepPin = false, nudged = false, touchedTabs = false;
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const buzz = n => { try { if (navigator.vibrate) navigator.vibrate(n); } catch (e) {} };
let prev = { ids: null, cat: null, open: null, ch: {} };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = () => A.getS();
const items = () => S().closet.items;
const kits = () => Object.keys(A.KITS);
const KITNAME = { 'Theme park': 'Theme park' };
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const MI = (n, c = '') => `<span class="ic ms${c}" aria-hidden="true"><svg class="mi"><use href="#m-${n}"/></svg></span>`;

/* ---------- small drawn glyphs for the special tabs ---------- */
const DRAWN = {
  all: `<svg class="il" viewBox="0 0 64 64" aria-hidden="true"><g class="fit"><g class="obj"><rect class="o" x="10" y="10" width="19" height="19" rx="5" fill="#ee8a6c"/><rect class="o" x="35" y="10" width="19" height="19" rx="5" fill="#8cc6da"/><rect class="o" x="10" y="35" width="19" height="19" rx="5" fill="#9dbb8a"/><rect class="o" x="35" y="35" width="19" height="19" rx="5" fill="#f2b64a"/></g></g></svg>`,
  buy: `<svg class="il" viewBox="0 0 64 64" aria-hidden="true"><g class="fit"><g class="obj"><path class="o" d="M12 22 H52 L48 54 H16 Z" fill="#f2b64a"/><path class="o" d="M23 24 V18 Q23 9 32 9 Q41 9 41 18 V24" fill="none"/><circle class="n" cx="32" cy="38" r="6" fill="#fffdf7"/><path class="l" d="M29 38 H35 M32 35 V41"/></g></g></svg>`,
  more: `<svg class="il" viewBox="0 0 64 64" aria-hidden="true"><g class="fit"><g class="obj"><rect class="o" x="8" y="17" width="48" height="30" rx="15" fill="#fbf5e6"/><circle class="n" cx="21" cy="32" r="4.2" fill="#4a2f1c"/><circle class="n" cx="32" cy="32" r="4.2" fill="#4a2f1c"/><circle class="n" cx="43" cy="32" r="4.2" fill="#4a2f1c"/></g></g></svg>`
};

/* ---------- icons: the app's own flat glyphs (sprite media/icons.svg, chosen by the app's iconFor) ----------
   GLYPHS=false switches to the drawn set in illus.js (kept for reference). Final icons from Higgsfield replace this one place. */
const GLYPHS = true;
const GL = id => `<svg class="il gly" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#m-${id}"/></svg>`;
const GLYPH = GLYPHS ? { all: GL('checkroom'), buy: GL('sell'), more: GL('more_horiz') } : DRAWN;
const itemArt = (name, kit) => { if (!GLYPHS) return ILL.svg(name, kit); const id = A.iconFor(kit, name); return { svg: GL(id), fallback: id === A.iconFor(kit, '') }; };

/* ---------- the day-pack bag: same illustration rules as the belongings ---------- */
const bag = (pk, big) => `<span class="iv-bag${big ? ' big' : ''}" style="--pc:${esc(pk.c)}" aria-hidden="true"><svg viewBox="0 0 80 92" class="il">
  <ellipse class="gs" cx="40" cy="88" rx="30" ry="3.8" filter="url(#iv-soft)"/><ellipse class="gc" cx="40" cy="87" rx="19" ry="1.9" filter="url(#iv-soft2)"/><g class="obj">
  <path class="o" d="M29 17 Q29 5 40 5 Q51 5 51 17" fill="none"/>
  <path class="o" d="M7 34 Q7 16 25 16 H55 Q73 16 73 34 V76 Q73 86 63 86 H17 Q7 86 7 76 Z" style="fill:var(--pc)"/>
  <path class="s" d="M60 18 Q73 20 73 34 V76 Q73 86 63 86 H58 Q66 60 60 18 Z"/>
  <path class="o" d="M17 56 Q17 51 22 51 H58 Q63 51 63 56 V74 Q63 80 57 80 H23 Q17 80 17 74 Z" style="fill:color-mix(in srgb,var(--pc) 70%,#fff)"/>
  <path class="l" d="M22 60 H58" stroke-dasharray="2.4 2.4"/>
  <path class="o" d="M7 36 Q7 18 25 18 H55 Q73 18 73 36 V44 Q40 54 7 44 Z" style="fill:color-mix(in srgb,var(--pc) 82%,#3b1d0a)"/>
  <path class="l" d="M12 41 Q40 50 68 41" stroke-dasharray="2.4 2.4" style="stroke:#fff;opacity:.5"/>
  <path class="h" d="M13 52 V70"/></g></svg>${pkIconHTML(pk)}</span>`;
function pkIconHTML(pk){ return `<span class="iv-patch">${MI(pk.icon)}</span>`; }

/* ---------- data helpers ---------- */
function counts(){ const by = {}; items().forEach(i => { by[i.kit] = (by[i.kit] || 0) + 1; }); return by; }
function shownGroups(){ const by = counts(), g = []; kits().forEach(k => { if (by[k] || st.shown.has(k) || st.open.has(k)) g.push(k); }); return g; }
/* the belongings of one drawer (search and sort apply inside it); 'buy' is the To-buy drawer, the same filter the tab used */
function listFor(k){
  let a = items().filter(i => k === 'buy' ? i.buy : i.kit === k);
  const qq = st.q.trim().toLowerCase(); if (qq) a = a.filter(i => i.name.toLowerCase().includes(qq));
  const ko = kits();
  if (st.sort === 'az') a.sort((x, y) => x.name.localeCompare(y.name));
  else if (st.sort === 'used') a.sort((x, y) => (y.used || 0) - (x.used || 0) || x.name.localeCompare(y.name));
  else a.sort((x, y) => ko.indexOf(x.kit) - ko.indexOf(y.kit) || x.name.localeCompare(y.name));
  return a;
}
const drawerKeys = () => { const d = []; if (items().some(i => i.buy)) d.push('buy'); return d.concat(shownGroups()); };
const isOpen = k => st.q.trim() ? listFor(k).length > 0 : st.open.has(k);
/* every visible belonging, drawers that are open (or all when none is open): what "choose all" acts on */
const scope = () => { const ks = drawerKeys().filter(k => isOpen(k)); const seen = new Set(); return (ks.length ? ks : drawerKeys()).flatMap(listFor).filter(i => !seen.has(i.id) && seen.add(i.id)); };
/* long names: keep the meaning, drop the trailing clause on the tile (the full name stays in the label for screen readers and in the item panel) */
const shortName = n => { if (n.length <= 26) return n; const m = n.match(/^(.{10,}?)(?: with | for |, | \(| - )/i); if (m) n = m[1]; if (n.length <= 28) return n;
  const w = n.split(/\s+/); if (w.length < 4) return n; const tail = w.slice(-2).join(' '); let head = ''; for (const x of w.slice(0, -2)){ if ((head + x).length + tail.length > 28) break; head += x + ' '; }
  return head ? head.trimEnd() + '… ' + tail : tail; };
const SORTS = { az: 'A to Z', used: 'Most used' };
const tabLabel = k => k === 'buy' ? 'To buy' : (KITNAME[k] || k);
/* category icons: one object that reads as the group at tab size (a custom belonging with no drawing still falls back to ILL.kit) */
const CATART = { Clothes:'tshirt', Toiletries:'toothbrush', Tech:'headphones', Documents:'passport', Health:'firstaid', Sport:'ball', Kids:'bear', Beach:'bucket',
  Outdoors:'tent', Car:'car', Work:'briefcase', Cruise:'ship', 'Theme park':'balloon', Pets:'bone', Other:'parcel' };
const catArt = k => GLYPHS ? GL(A.KMS[k] || A.KMS.Other) : CATART[k] ? ILL.draw(CATART[k]) : ILL.kit(k);
const tabArt = k => k === 'buy' ? GLYPH.buy : catArt(k);
function chipsFor(i){ const c = [];
  if (i.last) c.push(['last', 'Pack last', 'iv-clock']);
  if (i.perNight) c.push(['night', 'One per night', 'bedtime']);
  return c; }

/* ---------- pieces ---------- */
function cubbyHTML(){
  const ps = A.packs();
  return `<section class="iv-cubby" aria-labelledby="iv-packs-h">
    <div class="iv-cubby-h"><h2 id="iv-packs-h">Day packs</h2><span class="iv-n">${ps.length}</span></div>
    <div class="iv-frame"><div class="iv-shelf" role="list">
      ${ps.map(pk => `<div class="iv-cell" role="listitem"><button class="iv-pack" data-act="pkopen" data-v="${esc(pk.id)}" style="--pc:${esc(pk.c)}" aria-label="${esc(pk.name)} pack, ${plural(pk.items.length, 'thing')}. Customise">
        ${bag(pk)}<span class="iv-tag"><b>${esc(pk.name)}</b><small>${plural(pk.items.length, 'thing')}</small></span></button></div>`).join('')}
      <div class="iv-cell" role="listitem"><button class="iv-pack new" data-act="pknew" aria-label="New pack"><span class="iv-bag ghost" aria-hidden="true">${MI('add')}</span><span class="iv-tag"><b>New pack</b></span></button></div>
    </div></div></section>`;
}
const tabColour = k => k === 'buy' ? '#d98a1c' : (A.KITS[k] || '#7b8496');
function tileHTML(i){
  const il = itemArt(i.name, i.kit), sel = st.sel, on = sel && sel.has(i.id), ch = chipsFor(i);
  const desc = [A.KITS[i.kit] ? i.kit : '', i.buy ? 'to buy' : '', ...ch.map(c => c[1].toLowerCase())].filter(Boolean).join(', ');
  return `<li style="--k:${A.KITS[i.kit] || '#7b8496'}" class="iv-cell2${on ? ' on' : ''}${il.fallback ? ' fb' : ''}${!sel && A.getOpen() === i.id ? ' opened' : ''}" data-cid="${esc(i.id)}">
    <button class="iv-item" title="${esc(i.name)}" ${sel ? `data-inv="pick" aria-pressed="${on}"` : 'data-act="more" aria-haspopup="dialog"'} aria-label="${esc(i.name)}${desc ? ', ' + esc(desc) : ''}">
      <span class="iv-art">${il.svg}${il.fallback ? '<span class="iv-fbtag" aria-hidden="true"></span>' : ''}</span>
      <span class="iv-nm">${esc(shortName(i.name))}</span>
      ${ch.length ? `<span class="iv-chips" aria-hidden="true">${ch.slice(0, 2).map(c => `<i class="iv-chip ${c[0]}" title="${c[1]}">${MI(c[2])}</i>`).join('')}</span>` : ''}
      ${i.buy ? '<span class="iv-buy" aria-hidden="true">To buy</span>' : ''}
      ${sel ? `<span class="iv-check" aria-hidden="true">${MI('check')}</span>` : ''}
    </button></li>`;
}
/* ---------- the dresser ---------- */
const drawerKey = k => 'iv-drawer-' + k.replace(/\s/g, '-');
const emptyHTML = k => `<li class="iv-empty">${st.q.trim() ? `<h3>Nothing here matches “${esc(st.q.trim())}”</h3>` : `<h3>Nothing in ${esc(tabLabel(k))} yet</h3><p>Add the things you always bring and I’ll suggest them for every trip.</p><button class="iv-pri" data-inv="add" data-v="${esc(k)}">${MI('add')}Add a belonging</button>`}</li>`;
function drawerHTML(k){
  const a = listFor(k), n = a.length, op = isOpen(k), tot = k === 'buy' ? items().filter(i => i.buy).length : (counts()[k] || 0);
  return `<details class="sec dr-drawer iv-drawer${k === 'buy' ? ' dr-buy' : ''}" data-fold="${esc(drawerKey(k))}" data-g="${esc(k)}" style="--k:${tabColour(k)}"${op ? ' open' : ''}>
    <summary><h2 class="st"><span class="badge" aria-hidden="true">${tabArt(k)}</span>${esc(tabLabel(k))}</h2><span class="cnt">${st.q.trim() ? n : tot}</span><span class="dr-pull" aria-hidden="true"><i></i><i></i><b></b></span></summary>
    <ul class="iv-grid" id="${esc(drawerKey(k))}-grid" aria-label="${esc(tabLabel(k))}">${n ? a.map(tileHTML).join('') : emptyHTML(k)}
      ${st.sel || k === 'buy' || st.q.trim() ? '' : `<li class="iv-cell2 iv-addcell"><button class="iv-item" data-inv="add" data-v="${esc(k)}" aria-label="Add to ${esc(tabLabel(k))}"><span class="iv-art">${MI('add')}</span><span class="iv-nm">Add</span></button></li>`}</ul>
  </details>`;
}
function drawersHTML(){
  const ks = drawerKeys();
  if (st.q.trim() && !ks.some(k => listFor(k).length)) return `<div class="iv-nomatch"><h3>No belongings match “${esc(st.q.trim())}”</h3><p>Try another word.</p></div>`;
  return ks.filter(k => !st.q.trim() || listFor(k).length).map(drawerHTML).join('');
}
function toolsHTML(){
  const sel = st.sel, total = items().length;
  const tools = sel ? `<button class="iv-txt" data-inv="selall">${scope().length && scope().every(i => sel.has(i.id)) ? 'Clear' : 'All'}</button><button class="iv-txt strong" data-inv="seldone">Done</button>`
    : `<button class="iv-ib" data-inv="search" aria-label="Search belongings" aria-expanded="${st.search}">${MI('search')}</button>
       <button class="iv-ib" data-inv="sel" aria-label="Choose several">${MI('iv-select')}</button>
       <button class="iv-ib" data-inv="sort" aria-label="Sort: ${SORTS[st.sort]}. Change" title="Sort: ${SORTS[st.sort]}">${MI('iv-sort')}</button>
       <button class="iv-ib" data-inv="groups" aria-haspopup="dialog" aria-label="All groups" title="All groups">${MI('more_horiz')}</button>
       <button class="iv-ib iv-plus" data-inv="add" aria-label="Add a belonging">${MI('add')}</button>`;
  return `<div class="cl-bar"><h2 class="cl-title" id="iv-bel-h" tabindex="-1">${sel ? (sel.size ? sel.size + ' chosen' : 'Choose') : 'Belongings'}<span class="cl-n">${total}</span></h2><div class="iv-tools">${tools}</div></div>
    ${st.search && !sel ? `<div class="iv-search">${MI('search')}<input type="search" id="inv-q" value="${esc(st.q)}" placeholder="Search belongings" aria-label="Search belongings" autocomplete="off">${st.q ? `<button class="iv-ib sm" data-inv="qx" aria-label="Clear search">${MI('close')}</button>` : ''}</div>` : ''}`;
}
function dresserHTML(){
  return `<section class="sw-closet dr-board dr-v-d dr-craft" aria-labelledby="iv-bel-h">
    <div class="dr-top" aria-hidden="true"><i></i></div>
    <div class="dh-frame"><div class="dh-back"><div class="cl-tools">${toolsHTML()}</div></div></div>
    <div class="arena-rest" id="iv-drawers">${drawersHTML()}</div>
    <div class="dr-plinth" aria-hidden="true"><b></b><i></i><i></i></div><div class="dr-floor" aria-hidden="true"></div>
  </section>`;
}
function detailHTML(){
  const id = A.getRen() || A.getOpen(), i = id && items().find(x => x.id === id);
  if (!i || st.sel) return '';
  const il = itemArt(i.name, i.kit), ren = A.getRen() === i.id, T = A.TYPES;
  const facts = [i.trips ? `Used on ${i.used || 0} of ${plural(i.trips, 'trip')}` : 'Not packed on a trip yet',
    (i.noT || []).length ? 'Skipped on ' + i.noT.map(x => (T[x] ? T[x].n : x).toLowerCase()).join(', ') : ''].filter(Boolean);
  const tog = (act, on, icon, label, sub) => `<button class="iv-tog" data-act="${act}" aria-pressed="${!!on}">${MI(icon)}<span><b>${label}</b><small>${sub}</small></span><i class="iv-sw" aria-hidden="true"></i></button>`;
  return `<div class="iv-scrim" data-act="more" aria-hidden="true"></div>
  <section class="iv-detail" role="dialog" aria-modal="true" aria-labelledby="iv-d-name" data-cid="${esc(i.id)}">
    <div class="iv-grab" aria-hidden="true"></div>
    <button class="iv-x" data-act="more" aria-label="Close">${MI('close')}</button>
    <div class="iv-dhead">
      <div class="iv-dart${il.fallback ? ' fb' : ''}" style="--k:${A.KITS[i.kit] || '#7b8496'}">${il.svg}</div>
      <div class="iv-dtxt">
        ${ren ? `<input class="ren iv-ren" id="ren" value="${esc(i.name)}" maxlength="40" aria-label="New name">` : `<h2 id="iv-d-name" tabindex="-1">${esc(i.name)}</h2>`}
        <div class="iv-dmeta"><button class="iv-kit" data-inv="move" style="--k:${A.KITS[i.kit] || '#7b8496'}" aria-label="Group: ${esc(i.kit)}. Move to another group"><span class="iv-kart">${catArt(i.kit)}</span>${esc(i.kit)}${MI('expand_more')}</button>
          ${i.buy ? '<span class="iv-buy">To buy</span>' : ''}</div>
        <p class="iv-facts">${facts.map(esc).join(' · ')}</p>
      </div>
    </div>
    ${i.buy ? `<button class="iv-pri wide" data-act="bought">${MI('check')}Bought it</button>` : ''}
    <h3 class="iv-sub">When I pack it</h3>
    <div class="iv-togs">
      ${tog('clast', i.last, 'iv-clock', 'Pack last', 'On the way-out list')}
      ${tog('cnight', i.perNight, 'bedtime', 'One per night', 'More for longer trips')}
      ${tog('cperson', A.isPersonal(i), 'iv-person', 'One per person', 'Everyone gets their own')}
      ${tog('cbag', i.bag, 'work', 'Lives in your bag', 'Already packed, just check')}
    </div>
    <div class="iv-acts">
      <button class="iv-act" data-act="cren">${MI('edit')}Rename</button>
      ${(i.noT || []).length || i.types || (i.noW || []).length ? `<button class="iv-act" data-act="calltypes">${MI('restart_alt')}Suggest for every trip</button>` : ''}
      <button class="iv-act danger" data-act="rmc">${MI('delete')}Delete</button>
    </div>
  </section>`;
}
function addHTML(){
  if (!st.add) return '';
  const k = A.KITS[st.last] ? st.last : 'Clothes';
  return `<div class="iv-scrim" data-inv="addx" aria-hidden="true"></div>
  <section class="iv-detail iv-addsheet" role="dialog" aria-modal="true" aria-labelledby="iv-add-h">
    <div class="iv-grab" aria-hidden="true"></div><button class="iv-x" data-inv="addx" aria-label="Close">${MI('close')}</button>
    <h2 id="iv-add-h" tabindex="-1">Add a belonging</h2>
    <p class="iv-facts">Anything you own can go in. If I don’t have an icon for it yet, it gets its group’s icon.</p>
    <form class="add iv-addf" data-act="addcloset"><input type="text" id="c-name" pattern=".*[^ ].*" placeholder="What is it?" maxlength="40" required aria-label="Belonging name" autocomplete="off">${A.kitSelect('c-kit', k)}<button class="addgo" type="submit" aria-label="Add">${MI('add')}</button></form>
    <div class="iv-addprev" aria-live="polite"></div>
  </section>`;
}
function groupsHTML(){
  if (!st.groups && !st.moveFor) return '';
  const by = counts(), mv = st.moveFor, cur = mv && mv.length === 1 ? (items().find(i => i.id === mv[0]) || {}).kit : null;
  return `<div class="iv-scrim" data-inv="gx" aria-hidden="true"></div>
  <section class="iv-detail iv-groups" role="dialog" aria-modal="true" aria-labelledby="iv-g-h">
    <div class="iv-grab" aria-hidden="true"></div><button class="iv-x" data-inv="gx" aria-label="Close">${MI('close')}</button>
    <h2 id="iv-g-h" tabindex="-1">${mv ? 'Move ' + (mv.length === 1 ? 'to' : plural(mv.length, 'belonging') + ' to') : 'All groups'}</h2>
    <p class="iv-facts">${mv ? 'Pick the group it belongs in.' : 'Groups with nothing in them stay out of the tabs until you add something.'}</p>
    <ul class="iv-glist">${kits().map(k => `<li><button data-inv="${mv ? 'moveto' : 'cat'}" data-v="${esc(k)}" ${k === cur ? 'aria-current="true"' : ''} style="--k:${A.KITS[k]}"><span class="iv-gart">${catArt(k)}</span><b>${esc(k)}</b><small>${by[k] ? by[k] : 'Empty'}</small></button></li>`).join('')}</ul>
  </section>`;
}
function selbarHTML(){
  if (!st.sel) return '';
  const n = st.sel.size;
  return `<div class="iv-selbar" role="toolbar" aria-label="With the chosen belongings">
    <button class="iv-act" data-inv="bulkmove" ${n ? '' : 'disabled'}>${MI('iv-move')}Move</button>
    <button class="iv-act danger" data-inv="bulkdel" ${n ? '' : 'disabled'}>${MI('delete')}Delete${n ? ' ' + n : ''}</button></div>`;
}

/* ---------- the screen ---------- */
function screen(){
  /* the app closes the item when it starts a rename; bring the same item's panel back once the rename is saved or cancelled */
  const ren = A.getRen(); if (ren) st.renFor = ren; else if (st.renFor){ if (!A.getOpen() && items().some(i => i.id === st.renFor)) A.setOpen(st.renFor); st.renFor = null; wantFocus = wantFocus || '#iv-d-name'; }
  return `<div class="inv${st.sel ? ' selecting' : ''}">
    <div class="iv-top"><div class="iv-head"><h1>Closet</h1><p>Everything I know how to pack.</p></div>
    ${cubbyHTML()}</div>
    ${dresserHTML()}
    ${detailHTML()}${addHTML()}${groupsHTML()}${selbarHTML()}
  </div>`;
}

/* ---------- events (preview state only; item changes go through the app) ---------- */
function rer(){ A.render(); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-inv]'); if (!b || !A || document.body.dataset.view !== 'closet') return;
  const a = b.dataset.inv, v = b.dataset.v;
  if (a === 'cat'){ buzz(5); st.shown.add(v); st.open.add(v); st.last = v; st.groups = false; A.setOpen(null); wantFocus = '[data-g="' + CSS.escape(v) + '"] > summary'; rer(); setTimeout(() => { const d = document.querySelector('[data-g="' + CSS.escape(v) + '"]'); if (d) d.scrollIntoView({ block: 'center', behavior: RM.matches ? 'auto' : 'smooth' }); }, 60); return; }
  if (a === 'search'){ st.search = !st.search; if (!st.search) st.q = ''; wantFocus = st.search ? '#inv-q' : '[data-inv=search]'; rer(); return; }
  if (a === 'qx'){ st.q = ''; st.search = false; wantFocus = '[data-inv=search]'; rer(); return; }
  if (a === 'sort'){ const o = Object.keys(SORTS); st.sort = o[(o.indexOf(st.sort) + 1) % o.length]; wantFocus = '[data-inv=sort]'; rer(); return; }
  if (a === 'sel'){ st.sel = new Set(); A.setOpen(null); wantFocus = '#iv-bel-h'; rer(); return; }
  if (a === 'seldone'){ st.sel = null; wantFocus = '[data-inv=sel]'; rer(); return; }
  if (a === 'selall'){ const l = scope(); if (l.every(i => st.sel.has(i.id))) st.sel.clear(); else l.forEach(i => st.sel.add(i.id)); rer(); return; }
  if (a === 'pick'){ buzz(6); const id = b.closest('[data-cid]').dataset.cid; st.sel.has(id) ? st.sel.delete(id) : st.sel.add(id); wantFocus = `[data-cid="${CSS.escape(id)}"] .iv-item`; rer(); return; }
  if (a === 'add'){ if (v && A.KITS[v]) st.last = v; st.add = true; A.setOpen(null); wantFocus = '#c-name'; rer(); return; }
  if (a === 'addx'){ st.add = false; wantFocus = '[data-inv=add]'; rer(); return; }
  if (a === 'groups'){ st.groups = true; wantFocus = '#iv-g-h'; rer(); return; }
  if (a === 'gx'){ const back = st.moveFor && st.moveFor.length === 1 && !st.sel; st.groups = false; st.moveFor = null; wantFocus = back ? '#iv-d-name' : '[data-inv=groups]'; rer(); return; }
  if (a === 'move'){ const id = b.closest('[data-cid]').dataset.cid; st.moveFor = [id]; wantFocus = '#iv-g-h'; rer(); return; }
  if (a === 'bulkmove'){ if (!st.sel.size) return; st.moveFor = [...st.sel]; wantFocus = '#iv-g-h'; rer(); return; }
  if (a === 'moveto'){ const ids = st.moveFor || [], was = ids.map(id => { const i = items().find(x => x.id === id); return i && [i, i.kit]; }).filter(Boolean);
    was.forEach(([i]) => { i.kit = v; }); A.put('closet'); const one = ids.length === 1 && !st.sel; st.moveFor = null; if (st.sel) st.sel.clear();
    wantFocus = one ? '#iv-d-name' : '#iv-bel-h'; rer();
    A.toast(one ? 'Moved to ' + v : plural(was.length, 'belonging') + ' moved to ' + v, () => { was.forEach(([i, k]) => { i.kit = k; }); A.put('closet'); rer(); }); return; }
  if (a === 'bulkdel'){ const ids = [...st.sel]; if (!ids.length) return; const all = items(), gone = all.map((x, ix) => [x, ix]).filter(([x]) => ids.includes(x.id));
    S().closet.items = all.filter(x => !ids.includes(x.id)); A.put('closet'); st.sel.clear(); wantFocus = '#iv-bel-h'; rer();
    A.toast(plural(gone.length, 'belonging') + ' deleted', () => { const arr = S().closet.items; gone.forEach(([x, ix]) => arr.splice(Math.min(ix, arr.length), 0, x)); A.put('closet'); rer(); }); return; }
}, true);
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.iv-detail .iv-tog')){ bump = true; buzz(8); } }, true);
document.addEventListener('input', e => {
  if (e.target.id === 'inv-q'){ st.q = e.target.value; refreshList(); }
  if (e.target.id === 'c-name') addPreview();
});
/* typing in the search field redraws only the band (count) and the grid, so the field keeps focus */
function refreshList(){ const w = document.getElementById('iv-drawers'); if (!w) return; w.innerHTML = drawersHTML(); fit(); }
document.addEventListener('change', e => { if (e.target.id === 'c-kit') addPreview(); });
function addPreview(){ const p = document.querySelector('.iv-addprev'), n = document.getElementById('c-name'), k = document.getElementById('c-kit'); if (!p || !n) return;
  const v = n.value.trim(); if (!v){ p.innerHTML = ''; return; }
  const il = itemArt(v, k ? k.value : 'Other');
  p.innerHTML = `<span class="iv-art" style="--k:${A.KITS[k ? k.value : 'Other'] || '#7b8496'}">${il.svg}</span><span>${il.fallback ? `No icon of its own for “${esc(v)}” yet, so it uses the ${esc(k.value)} icon.` : `It will look like this.`}</span>`; fit(); }
document.addEventListener('keydown', e => {
  if (!A || document.body.dataset.view !== 'closet') return;
  if (e.key === 'Escape' && e.target.id !== 'ren'){
    if (st.moveFor || st.groups){ e.preventDefault(); document.querySelector('[data-inv=gx]').click(); return; }
    if (st.add){ e.preventDefault(); st.add = false; wantFocus = '[data-inv=add]'; rer(); return; }
    if (A.getOpen()){ e.preventDefault(); const id = A.getOpen(); A.setOpen(null); wantFocus = `[data-cid="${CSS.escape(id)}"] .iv-item`; rer(); return; }
    if (st.sel){ e.preventDefault(); st.sel = null; rer(); return; }
  }
});
document.addEventListener('scroll', e => { const t = e.target; if (t.classList && t.classList.contains('iv-shelf')) shelfX = t.scrollLeft; }, true);

/* every drawing is measured once and normalised by ILL.fit (scale and baseline, see illus.js) */
const fit = () => ILL.fit();

/* ---------- game-style feedback, all temporary: nothing here adds a permanent container ----------
   a new belonging drops in, a returned one too, a closed item settles, a changed chip pops, a new group's list drops in with a short stagger. */
const flash = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(() => el.classList.remove(c), 800); };
function feedback(app){
  const cells = [...app.querySelectorAll('.iv-grid .iv-cell2[data-cid]')], ids = cells.map(c => c.dataset.cid), ch = {}, open = A.getOpen();
  cells.forEach(c => { ch[c.dataset.cid] = [...c.querySelectorAll('.iv-chip')].map(x => x.classList[1]).join(); });
  const modal = st.add || st.groups || st.moveFor;   /* a sheet covers the grid: wait, and play the change when it closes */
  if (!modal && !RM.matches && prev.ids){
    cells.forEach(c => { const id = c.dataset.cid;
      if (!prev.ids.includes(id)) flash(c, 'arrive');
      else if (prev.open === id && open !== id && !st.sel) flash(c, 'settle');
      const was = prev.ch[id]; if (was !== undefined && ch[id] !== was) c.querySelectorAll('.iv-chip').forEach(x => { if (!was.split(',').includes(x.classList[1])) flash(x, 'pop'); }); });
    if (bump){ const d = app.querySelector('.iv-dart'); if (d) flash(d, 'bump'); }
  }
  if (!modal){ bump = false; prev = { ids, open, ch }; }
}
/* after every render of the Closet (a microtask, so before paint): keep scroll positions and move focus */
function after(){
  const app = document.getElementById('app'); if (!app) return; if (!app.querySelector('.inv')){ prev.ids = null; return; }
  fit(); feedback(app);
  const shelf = app.querySelector('.iv-shelf');
  if (shelf) shelf.scrollLeft = shelfX;
  const sh = app.querySelector('.iv-detail'), sig = sh ? sh.className.replace(' iv-enter', '') + (sh.dataset.cid || '') : '';
  document.documentElement.classList.toggle('iv-modal', !!sh);
  if (sh && sig !== lastSheet){ sh.classList.add('iv-enter'); const sc = sh.previousElementSibling; if (sc && sc.classList.contains('iv-scrim') && !lastSheet) sc.classList.add('iv-enter'); }
  lastSheet = sig;
  const f = wantFocus || (app.querySelector('.iv-detail') && !app.querySelector('.iv-detail').contains(document.activeElement) ? '.iv-detail h2, .iv-detail #ren' : null);
  wantFocus = null;
  if (f){ const el = app.querySelector(f); if (el && document.activeElement !== el) el.focus({ preventScroll: true }); }
  if (app.querySelector('#c-name')) addPreview();
}
function observe(){ const app = document.getElementById('app'); if (!app) return; new MutationObserver(after).observe(app, { childList: true }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observe); else observe();

/* the day-pack editor (#pkd, the app's own sheet): add a live preview of the bag, tinted as you pick */
function pkPreview(){ const d = document.getElementById('pkd'); if (!d || !A) return; const w = d.querySelector('.pkw'); if (!w || w.querySelector('.iv-pkprev')) return;
  const nm = d.querySelector('#pk-name'), ic = d.querySelector('[data-pk=icon][aria-checked=true]'), c = getComputedStyle(d).getPropertyValue('--pc').trim() || d.style.getPropertyValue('--pc');
  const pk = { c, icon: ic ? ic.dataset.v : 'backpack', name: nm ? nm.value : '' };
  const n = d.querySelectorAll('.pkl li:not(.empty)').length;
  const div = document.createElement('div'); div.className = 'iv-pkprev'; div.setAttribute('aria-hidden', 'true');
  div.innerHTML = `<div class="iv-pkstage">${bag(pk, true)}</div><div class="iv-pkcount"><b>${n}</b><small>${n === 1 ? 'thing' : 'things'} inside</small></div>`;
  w.prepend(div);
  const lab = (t, before) => { if (!before || before.previousElementSibling && before.previousElementSibling.classList.contains('iv-pklab')) return; const p = document.createElement('p'); p.className = 'lab iv-pklab'; p.textContent = t; before.before(p); };
  lab('Patch', d.querySelector('.pkic')); lab('Canvas colour', d.querySelector('.pkcol'));
}
function watchPk(){ const d = document.getElementById('pkd'); if (!d) return; new MutationObserver(pkPreview).observe(d, { childList: true }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchPk); else watchPk();


/* five glyphs the app's sprite does not have, drawn on the same 24 grid (outline, 2px) */
(function(){ const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0"><defs>
  <symbol id="m-iv-sort" viewBox="0 0 24 24"><path d="M8 4v15M4.5 15.5 8 19l3.5-3.5M16 20V5M12.5 8.5 16 5l3.5 3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="m-iv-select" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8 12.3 2.7 2.7L16.2 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="m-iv-person" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 20c.6-3.8 3.4-6 7-6s6.4 2.2 7 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
  <symbol id="m-iv-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="m-iv-move" viewBox="0 0 24 24"><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.5 13.5h5M12.5 11l2.5 2.5-2.5 2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  </defs></svg>`;
  const add = () => document.body.appendChild(d); if (document.body) add(); else document.addEventListener('DOMContentLoaded', add); })();

/* ---- drawers: the approved dresser motion (DRM) and Foley (FOLEY) are handed in by the preview's hook; the open set is kept so a re-render leaves drawers as they were ---- */
document.addEventListener('click', e => {
  const sm = e.target.closest && e.target.closest('.sw-closet details.sec.dr-drawer > summary'); if (!sm || !A) return;
  e.preventDefault(); const d = sm.parentElement; if (A.DRM) A.DRM.toggle(d); else d.open = !d.open;
  if (!st.sel) st.last = d.dataset.g; if (A.getOpen()) A.setOpen(null);
}, true);
document.addEventListener('toggle', e => { const d = e.target; if (!d.matches || !d.matches('.sw-closet details.dr-drawer')) return;
  if (st.q.trim()) return; const k = d.dataset.g; if (d.open) st.open.add(k); else st.open.delete(k); }, true);
window.INV = {
  st,
  wrap(orig, api){ A = api; const f = function(){ return screen(); }; f.orig = orig; return f; },
  /* for screenshots and checks: open a drawer, open an item by name, open a pack by name */
  openDrawer(k){ st.open.add(k); st.shown.add(k); rer(); },
  openByName(n){ const i = items().find(x => x.name === n); if (i){ st.open.add(i.kit); A.setOpen(i.id); rer(); } },
  openPack(n){ const p = A.packs().find(x => x.name === n); if (p) A.openPk(p.id); },
  set(o){ Object.assign(st, o); rer(); }
};
})();
