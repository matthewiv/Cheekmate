/* Pipsqueak design prototypes: shared engine.
   Every direction uses this file for data, Pip's progression and the packing mechanics,
   and supplies only its own templates (window.DIR) and stylesheet. Vanilla JS, no build. */
(() => {
'use strict';
const A = window.PQ_ASSETS || '../assets/';
const RM = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- data (mirrors the app's TRIP_TYPES and STARTER lists) ---------- */
const TYPES = {
  flight: { n: 'Flight', icon: 'flight', kits: [] },
  road:   { n: 'Road trip', icon: 'directions_car', kits: ['Car'] },
  camp:   { n: 'Camping', icon: 'camping', kits: ['Outdoors'] },
  train:  { n: 'Train', icon: 'train', kits: [] },
  cruise: { n: 'Cruise', icon: 'directions_boat', kits: ['Cruise', 'Beach'] }
};
// [name, packLast, perPerson, onlyForTypes]
const STARTER = {
  Clothes: [['T-shirts',0,1],['Underwear',0,1],['Socks',0,1],['Pants or jeans',0,1],['Sleepwear',0,1],['Jacket',0,0,['flight','road','camp','train']],['Shoes',0,1]],
  Toiletries: [['Liquids bag',0,0,['flight']],['Toothbrush',1,1],['Toothpaste'],['Deodorant',1],['Shampoo'],['Hairbrush',1]],
  Tech: [['Phone charger',1],['Earbuds'],['Power bank']],
  Documents: [['ID or passport',1,0,['flight','train','cruise']],["Driver's license",1,0,['road','camp']],['Wallet',1],['Keys',1],['Boarding pass',1,0,['flight']]],
  Health: [['Medications',1],['Glasses or contacts'],['Pain reliever']],
  Kids: [['Wipes'],['Snacks'],['Comfort toy',1],['Spare outfit'],['Sippy cup']],
  Beach: [['Swimsuit',0,1],['Sunscreen'],['Sunglasses'],['Flip-flops',0,1]],
  Outdoors: [['Tent'],['Sleeping bag',0,1],['Headlamp',1],['Bug spray'],['First aid kit']],
  Cruise: [['Formal night outfit',0,1],['Lanyard',1],['Motion sickness tablets'],['Day bag']],
  Car: [['Phone mount'],['Car charger',1],['Road snacks'],['Travel pillow']]
};
const GROUP_ICON = { Clothes:'apparel', Toiletries:'soap', Tech:'power', Documents:'id_card', Health:'medication', Kids:'child_care', Beach:'beach_access', Outdoors:'camping', Cruise:'directions_boat', Car:'directions_car' };
const ITEM_ICON = { 'T-shirts':'apparel','Underwear':'checkroom','Socks':'footprint','Pants or jeans':'checkroom','Sleepwear':'bedtime','Jacket':'dry_cleaning','Shoes':'steps',
  'Liquids bag':'water_drop','Toothbrush':'dentistry','Toothpaste':'dentistry','Deodorant':'self_care','Shampoo':'shower','Hairbrush':'face',
  'Phone charger':'power','Earbuds':'headphones','Power bank':'battery_charging_full','ID or passport':'id_card',"Driver's license":'badge','Wallet':'wallet','Keys':'key','Boarding pass':'confirmation_number',
  'Medications':'medication','Glasses or contacts':'eyeglasses','Pain reliever':'pill','Wipes':'clean_hands','Snacks':'cookie','Comfort toy':'toys','Spare outfit':'apparel','Sippy cup':'water_bottle',
  'Swimsuit':'pool','Sunscreen':'wb_sunny','Sunglasses':'light_mode','Flip-flops':'footprint','Tent':'camping','Sleeping bag':'bed','Headlamp':'flashlight_on','Bug spray':'pest_control','First aid kit':'medical_services',
  'Lanyard':'badge','Day bag':'backpack','Phone mount':'smartphone','Car charger':'electrical_services','Road snacks':'cookie','Travel pillow':'bed' };

/* Pip's lines, taken from the app (PIPL) plus the status line under Pip */
const LINES = {
  half: ['Halfway. Cheeks getting round.', 'Half in. Plenty of room.', 'Halfway. Keep them coming.'],
  three: ['Three to go.', 'Nearly full.', 'Just a few more nibbles.'],
  full: ['Not one more seed.', 'Stuffed. Every last thing.', 'Full to the whiskers.', 'All in. Zip it up.'],
  out: ['Cheeks full. Let’s go.', 'Got everything. Door’s that way.', 'All in. Lock up behind you.'],
  grp: ['{G}, done.', 'That’s the {g}.', '{G} in. Nom.', '{G}: stuffed.']
};
const pick = a => a[Math.floor(Math.random() * a.length)];

/* the layered Pip rig from the app: every part is a full 640×741 layer with its own pivot */
const PARTS = [['tuft',42.42,9.53],['earL',19.7,19.11],['earR',64.55,15.97],['arm',69.58,58.9],['base'],['cheekL',18.18,42.93],['cheekR',73.33,36.13],['paw',35.3,71.3],['nose'],['mouth'],['browL'],['browR'],['eyeL'],['eyeR']];

/* ---------- state ---------- */
const today = new Date(); today.setHours(0, 0, 0, 0);
const addDays = n => { const d = new Date(today); d.setDate(d.getDate() + n); return d; };
const fmtDay = d => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const nextSat = () => { const n = (6 - today.getDay() + 7) % 7 || 7; return n; };

const S = {
  view: 'onb', step: 0, out: false, sheet: null, toast: null, just: null, filter: 'all', deck: null,
  trip: { dest: '', leave: 'tomorrow', nights: 3, type: 'flight', me: 'Matt', people: [] },
  items: []
};
let uid = 0;
const P = () => [{ id: 'me', name: S.trip.me || 'You', kid: false }, ...S.trip.people];

function buildItems() {
  const t = S.trip, ppl = P(), kids = ppl.some(p => p.kid);
  const groups = ['Clothes', 'Toiletries', 'Tech', 'Documents', 'Health', ...(kids ? ['Kids'] : []), ...TYPES[t.type].kits];
  const out = [];
  for (const g of groups) for (const [name, last, per, only] of STARTER[g]) {
    if (only && !only.includes(t.type)) continue;
    const who = g === 'Kids' ? ppl.filter(p => p.kid).map(p => p.id) : per ? ppl.map(p => p.id) : [];
    const qty = g === 'Clothes' && per && name !== 'Shoes' && name !== 'Sleepwear' ? Math.min(t.nights + 1, 7) : 1;
    out.push({ id: 'i' + (uid++), name, g, who, qty, last: !!last, st: 'pack' });
  }
  return out;
}

/* ---------- derived ---------- */
const countable = () => S.items.filter(i => !i.last && i.st !== 'skip' && i.st !== 'get');
function stats() {
  const c = countable(), done = c.filter(i => i.st === 'packed').length, total = c.length;
  const lastAll = S.items.filter(i => i.last && i.st !== 'skip'), lastDone = lastAll.filter(i => i.st === 'packed').length;
  const p = total ? done / total : 0;
  return { done, total, left: total - done, p, pct: Math.round(p * 100), lastTotal: lastAll.length, lastDone,
    all: total > 0 && done === total && lastDone === lastAll.length, cheek: 1 + 0.42 * p };
}
const forWho = i => S.filter === 'all' || i.who.length === 0 || i.who.includes(S.filter);
function sections() {
  const vis = S.items.filter(forWho), gs = [];
  for (const i of vis) if (i.st === 'pack' && !i.last) { let sec = gs.find(x => x.g === i.g); if (!sec) gs.push(sec = { g: i.g, icon: GROUP_ICON[i.g], items: [] }); sec.items.push(i); }
  return {
    groups: gs,
    last: vis.filter(i => i.last && i.st === 'pack'),
    packed: vis.filter(i => i.st === 'packed' && !i.last),
    get: vis.filter(i => i.st === 'get'),
    skipped: vis.filter(i => i.st === 'skip')
  };
}
function groupStats() {
  const m = new Map();
  for (const i of countable()) { const g = m.get(i.g) || { g: i.g, icon: GROUP_ICON[i.g], done: 0, total: 0, next: [] }; g.total++; if (i.st === 'packed') g.done++; else if (g.next.length < 3) g.next.push(i.name); m.set(i.g, g); }
  return [...m.values()];
}
function personStats() {
  return P().map(p => { const mine = countable().filter(i => i.who.includes(p.id)); const d = mine.filter(i => i.st === 'packed').length; return { ...p, done: d, total: mine.length, p: mine.length ? d / mine.length : 0 }; });
}
function status(st = stats()) {
  if (st.all) return 'Cheeks full. Let’s go.';
  if (st.total && st.left === 0) return 'Full to the whiskers. Just the last-minute things now.';
  if (st.done === 0) return 'My cheeks are empty. Tap something in.';
  if (st.left <= 3) return 'Just a few more nibbles.';
  if (st.p >= 0.5) return 'Halfway. Cheeks getting round.';
  return 'Nom. Keep them coming.';
}
const mood = (st = stats()) => st.all ? 'celebrate' : st.left === 0 && st.total ? 'thumbs-up' : st.p >= 0.5 ? 'jump' : st.done ? 'idle-1' : 'wave';

/* ---------- helpers for templates ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (n, cls = '') => `<svg class="mi ${cls}" aria-hidden="true" focusable="false"><use href="#m-${n}"/></svg>`;
const sprite = (n, cls = '', alt = '') => `<img class="sprite ${cls}" src="${A}pip-sprite-${n}.webp" alt="${esc(alt)}" draggable="false">`;
const asset = n => A + n;
function rig(opts = {}) {
  const st = stats(), ch = opts.cheek ?? st.cheek;
  const label = opts.label ?? `Pip, cheeks ${st.pct}% full`;
  return `<div class="rig ${opts.cls || ''}" style="--ch:${ch.toFixed(3)}" role="img" aria-label="${esc(label)}">${PARTS.map(([n, x, y]) =>
    `<img class="pt p-${n}" src="${A}pip-${n}.webp" alt="" draggable="false"${x != null ? ` style="transform-origin:${x}% ${y}%"` : ''}>`).join('')}</div>`;
}
const whoText = i => i.who.length ? i.who.map(id => (P().find(p => p.id === id) || {}).name).filter(Boolean).join(' · ') : '';
const qtyText = i => i.qty > 1 ? (i.who.length > 1 ? `${i.qty} each` : `×${i.qty}`) : '';
const itemIcon = i => ITEM_ICON[i.name] || GROUP_ICON[i.g];
const dates = () => { const t = S.trip, s = t.leave === 'tomorrow' ? addDays(1) : t.leave === 'weekend' ? addDays(nextSat()) : addDays(9), e = new Date(s); e.setDate(e.getDate() + t.nights); return { start: s, end: e, startTxt: fmtDay(s), endTxt: fmtDay(e), when: t.leave === 'tomorrow' ? 'Tomorrow' : t.leave === 'weekend' ? 'This weekend' : fmtDay(s) }; };
const tabs = () => [['trip', 'Trip', 'luggage'], ['closet', 'Closet', 'checkroom'], ['history', 'Past trips', 'history']].map(([id, label, ic]) => ({ id, label, icon: ic, active: S.view === id }));
const ONB = [
  { k: 'hello', h: 'Hi, I’m Pip!', h2: 'Your packing pal.', pip: 'wave' },
  { k: 'where', h: 'Where are we off to?', pip: 'thinking' },
  { k: 'when', h: () => `When do we leave for ${S.trip.dest || 'there'}?`, pip: 'thinking' },
  { k: 'type', h: 'What kind of trip?', pip: 'thinking' },
  { k: 'who', h: 'Who’s coming along?', pip: 'wave' },
  { k: 'list', h: () => `${S.items.length} things for ${S.trip.dest || 'your trip'}.`, h2: 'I’ve got room.', pip: 'thumbs-up' }
];
const onbStep = () => { const o = ONB[S.step]; return { ...o, h: typeof o.h === 'function' ? o.h() : o.h, n: S.step, of: ONB.length - 1, canNext: S.step !== 1 || S.trip.dest.trim().length > 0 }; };

/* shared markup builders: same controls and semantics in every direction, styled per direction */
function fields() {
  const t = S.trip, d = dates(), k = ONB[S.step].k;
  if (k === 'where') return `<label class="f"><span class="f-label">Going to</span><input class="f-input" data-bind="dest" value="${esc(t.dest)}" placeholder="e.g. Orlando" autocomplete="off" enterkeyhint="next"></label>`;
  if (k === 'when') return `<div class="f"><span class="f-label" id="lv">Leaving</span><div class="chips" role="group" aria-labelledby="lv">${[['tomorrow', 'Tomorrow'], ['weekend', 'This weekend'], ['date', 'Pick a date']].map(([v, l]) => `<button type="button" class="chip" data-act="leave" data-v="${v}" aria-pressed="${t.leave === v}">${l}</button>`).join('')}</div></div>
    <div class="f"><span class="f-label" id="nt">Nights</span><div class="stepper" role="group" aria-labelledby="nt"><button type="button" data-act="nights" data-v="-1" aria-label="Fewer nights"${t.nights <= 1 ? ' disabled' : ''}>−</button><output aria-live="polite">${t.nights}</output><button type="button" data-act="nights" data-v="1" aria-label="More nights">+</button></div><span class="f-hint">${esc(d.startTxt)} to ${esc(d.endTxt)}</span></div>`;
  if (k === 'type') return `<div class="types" role="group" aria-label="Kind of trip">${Object.entries(TYPES).map(([v, o]) => `<button type="button" class="type" data-act="type" data-v="${v}" aria-pressed="${t.type === v}"><span class="type-ic">${icon(o.icon)}</span><span>${o.n}</span></button>`).join('')}</div>`;
  if (k === 'who') return `<label class="f"><span class="f-label">You</span><input class="f-input" data-bind="me" value="${esc(t.me)}" placeholder="Your name" autocomplete="given-name"></label>
    <div class="f"><span class="f-label">Anyone else?</span><ul class="ppl">${t.people.map(p => `<li class="pp"><span>${esc(p.name)}${p.kid ? ' <small>kid</small>' : ''}</span><button type="button" data-act="prem" data-id="${p.id}" aria-label="Remove ${esc(p.name)}">${icon('close')}</button></li>`).join('')}</ul>
    <div class="padd"><input class="f-input" data-bind="pname" placeholder="Their name" autocomplete="off" aria-label="Their name"><div class="chips"><button type="button" class="chip" data-act="padd" data-v="adult">${icon('add')}Adult</button><button type="button" class="chip" data-act="padd" data-v="kid">${icon('add')}Kid</button></div></div></div>`;
  if (k === 'list') { const gs = groupStats(); return `<ul class="lp">${gs.map(g => `<li class="lp-g"><span class="lp-ic">${icon(g.icon)}</span><span class="lp-t"><b>${g.g}</b><small>${esc(S.items.filter(i => i.g === g.g).map(i => i.name).join(', '))}</small></span></li>`).join('')}</ul>`; }
  return '';
}
function row(i, o = {}) {
  const packed = i.st === 'packed', w = whoText(i), q = qtyText(i);
  const label = `${packed ? 'Unpack' : 'Pack'} ${i.name}${w ? ' for ' + w.replace(/ · /g, ', ') : ''}`;
  return `<li class="row${packed ? ' is-packed' : ''}${S.just === i.id ? ' is-just' : ''}${i.last ? ' is-last' : ''}" data-row data-swipe="${i.id}" style="--gc:var(--g-${i.g.toLowerCase()},var(--accent))">
    <div class="sw-bg" aria-hidden="true"><span class="sw-pack">${icon('check')}Pack</span><span class="sw-skip">Skip${icon('close')}</span></div>
    <div class="sw-face"><button type="button" class="row-main" data-act="${packed ? 'unpack' : 'pack'}" data-id="${i.id}" aria-label="${esc(label)}">
      ${o.noIcon ? '' : `<span class="row-ic">${icon(itemIcon(i))}</span>`}<span class="row-txt"><b>${esc(i.name)}</b>${w ? `<small>${esc(w)}</small>` : ''}</span>${q ? `<span class="row-qty">${q}</span>` : ''}<span class="row-check" aria-hidden="true">${icon('check')}</span></button>
      <button type="button" class="row-more" data-act="more" data-id="${i.id}" aria-label="Options for ${esc(i.name)}">${icon('more_horiz')}</button></div></li>`;
}
function filters() {
  const ppl = P(); if (ppl.length < 2) return '';
  return `<div class="flt" role="group" aria-label="Show items for">${[{ id: 'all', name: 'Everyone' }, ...ppl].map(p => `<button type="button" class="flt-b" data-act="filter" data-v="${p.id}" aria-pressed="${S.filter === p.id}">${esc(p.name)}</button>`).join('')}</div>`;
}
function closetData() { return Object.keys(STARTER).map(g => ({ g, icon: GROUP_ICON[g], items: STARTER[g].map(x => x[0]) })); }

const H = { render: () => render(), toast: (m, o) => toast(m, o), fields, row, filters, closetData, S, A, TYPES, GROUP_ICON, esc, icon, sprite, asset, rig, stats, sections, groupStats, personStats, status, mood, whoText, qtyText, itemIcon, dates, tabs, onbStep, people: P, ONB, pick };

/* ---------- render ---------- */
const root = () => document.getElementById('app');
let lastView = null;
function render() {
  const D = window.DIR, a = document.activeElement, key = a && a.dataset ? a.dataset.act + '|' + (a.dataset.id || a.dataset.v || '') : null;
  let html = S.view === 'onb' ? D.onb(H) : D[S.view](H);
  if (S.out) html += D.out(H);
  if (S.sheet) html += sheetHTML();
  root().innerHTML = html + `<div class="pq-live" role="status" aria-live="polite">${S.toast ? toastHTML() : ''}</div>`;
  document.documentElement.dataset.view = S.view;
  document.documentElement.classList.toggle('pq-lock', !!(S.out || S.sheet));
  if (lastView !== S.view + S.step) { scrollTo(0, 0); lastView = S.view + S.step; }
  const f = S.sheet ? root().querySelector('.pq-sheet button') : key && [...root().querySelectorAll('[data-act]')].find(e => e.dataset.act + '|' + (e.dataset.id || e.dataset.v || '') === key);
  if (f) f.focus({ preventScroll: true });
  D.after && D.after(H);
}
function toastHTML() {
  const t = S.toast;
  return `<div class="pq-toast ${t.pip ? 'is-pip' : ''}">${t.pip ? `<img src="${A}face.webp" alt="" class="pq-toast-pip">` : ''}<span>${esc(t.msg)}</span>${t.undo ? `<button type="button" data-act="undo">Undo</button>` : ''}</div>`;
}
function sheetHTML() {
  const i = S.items.find(x => x.id === S.sheet); if (!i) return '';
  return `<div class="pq-scrim" data-act="closesheet"></div><div class="pq-sheet" role="dialog" aria-modal="true" aria-label="Options for ${esc(i.name)}">
    <div class="pq-sheet-h"><span class="pq-sheet-ic">${icon(itemIcon(i))}</span><div><b>${esc(i.name)}</b><small>${esc([whoText(i), qtyText(i)].filter(Boolean).join(' · ') || i.g)}</small></div></div>
    <button type="button" data-act="opt-last" data-id="${i.id}">${icon('event')}${i.last ? 'Move back to the main list' : 'Pack last (grab it on the way out)'}</button>
    <button type="button" data-act="opt-get" data-id="${i.id}">${icon('sell')}${i.st === 'get' ? 'I have it now' : 'Need to buy or prep'}</button>
    <button type="button" data-act="opt-skip" data-id="${i.id}">${icon('close')}${i.st === 'skip' ? 'Bring it after all' : 'Not needed this trip'}</button>
    <button type="button" class="pq-sheet-cancel" data-act="closesheet">Cancel</button></div>`;
}

/* ---------- actions ---------- */
let toastTimer = 0, undoState = null;
function toast(msg, o = {}) { S.toast = { msg, ...o }; clearTimeout(toastTimer); toastTimer = setTimeout(() => { S.toast = null; render(); }, o.undo ? 4200 : 3000); }
function milestone(before, after, item) {
  if (after.all && !before.all) return toast(pick(LINES.out), { pip: 1 });
  if (after.left === 0 && after.total && before.left > 0) return toast(pick(LINES.full), { pip: 1, undo: 1 });
  const g = countable().filter(x => x.g === item.g);
  if (!item.last && g.length > 1 && g.every(x => x.st === 'packed')) return toast(pick(LINES.grp).replace('{G}', item.g).replace('{g}', item.g.toLowerCase()), { pip: 1, undo: 1 });
  if (after.left > 0 && after.left <= 3 && before.left > 3) return toast(pick(LINES.three), { pip: 1, undo: 1 });
  if (after.p >= 0.5 && before.p < 0.5) return toast(pick(LINES.half), { pip: 1, undo: 1 });
  toast(`Packed ${item.name}${item.who.length > 1 ? ' for ' + whoText(item).replace(/ · /g, ', ') : ''}`, { undo: 1 });
}
function setStage(id, st, src) {
  const i = S.items.find(x => x.id === id); if (!i) return;
  const before = stats(); undoState = { id, st: i.st };
  i.st = st; S.just = st === 'packed' ? id : null;
  if (st === 'packed') { const r = src && src.getBoundingClientRect(), after = stats(); milestone(before, after, i); render();
    if (window.DIR.onPack) window.DIR.onPack(r, i, before, after); else { if (r) fly(r, i); bump(); } }
  else render();
}
function bump() { const r = root().querySelector('.rig'); if (!r || RM.matches) return; r.classList.remove('puff'); void r.offsetWidth; r.classList.add('puff'); }
function fly(r, i) {
  if (RM.matches) return;
  const rigEl = [...root().querySelectorAll('.rig')].find(e => { const b = e.getBoundingClientRect(); return b.width && b.bottom > 0 && b.top < innerHeight; });
  if (!rigEl) return;
  const t = rigEl.getBoundingClientRect(), dot = document.createElement('div');
  dot.className = 'pq-fly'; dot.innerHTML = icon(itemIcon(i)); document.body.appendChild(dot);
  const x0 = r.left + r.width / 2 - 20, y0 = r.top + r.height / 2 - 20, x1 = t.left + t.width * 0.3 - 20, y1 = t.top + t.height * 0.45 - 20;
  dot.animate([{ transform: `translate(${x0}px,${y0}px) scale(1)`, opacity: 1 }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 80}px) scale(.9)`, opacity: 1, offset: .55 }, { transform: `translate(${x1}px,${y1}px) scale(.25)`, opacity: .2 }],
    { duration: 620, easing: 'cubic-bezier(.3,.7,.4,1)' }).onfinish = () => dot.remove();
}
const ACT = {
  next(e) { if (!onbStep().canNext) return; if (S.step === 4) S.items = buildItems(); if (S.step < ONB.length - 1) S.step++; else { S.view = 'trip'; } render(); },
  back() { if (S.step > 0) { S.step--; render(); } },
  leave(e, el) { S.trip.leave = el.dataset.v; render(); },
  nights(e, el) { S.trip.nights = Math.max(1, Math.min(21, S.trip.nights + +el.dataset.v)); render(); },
  type(e, el) { S.trip.type = el.dataset.v; render(); },
  padd(e, el) { const inp = root().querySelector('[data-bind=pname]'); const name = (inp && inp.value.trim()) || (el.dataset.v === 'kid' ? 'Kiddo' : 'Plus one'); S.trip.people.push({ id: 'p' + (uid++), name, kid: el.dataset.v === 'kid' }); render(); },
  prem(e, el) { S.trip.people = S.trip.people.filter(p => p.id !== el.dataset.id); render(); },
  tab(e, el) { S.view = el.dataset.v; S.deck = null; render(); },
  filter(e, el) { S.filter = el.dataset.v; render(); },
  pack(e, el) { setStage(el.dataset.id, 'packed', el.closest('[data-row]') || el); },
  unpack(e, el) { setStage(el.dataset.id, 'pack'); },
  skip(e, el) { const i = S.items.find(x => x.id === el.dataset.id); if (!i) return; undoState = { id: i.id, st: i.st }; i.st = 'skip'; toast(`Skipping ${i.name} this trip`, { undo: 1 }); render(); },
  more(e, el) { S.sheet = el.dataset.id; render(); },
  closesheet() { S.sheet = null; render(); },
  'opt-last'(e, el) { const i = S.items.find(x => x.id === el.dataset.id); i.last = !i.last; S.sheet = null; toast(i.last ? `${i.name} moved to Pack last` : `${i.name} is back on the list`); render(); },
  'opt-get'(e, el) { const i = S.items.find(x => x.id === el.dataset.id); i.st = i.st === 'get' ? 'pack' : 'get'; S.sheet = null; toast(i.st === 'get' ? `${i.name} added to buy or prep` : `${i.name} is back on the list`); render(); },
  'opt-skip'(e, el) { const i = S.items.find(x => x.id === el.dataset.id); i.st = i.st === 'skip' ? 'pack' : 'skip'; S.sheet = null; toast(i.st === 'skip' ? `Skipping ${i.name} this trip` : `${i.name} is back on the list`); render(); },
  undo() { if (undoState) { const i = S.items.find(x => x.id === undoState.id); if (i) i.st = undoState.st; undoState = null; } S.toast = null; S.just = null; render(); },
  out() { S.out = true; render(); },
  outclose() { S.out = false; render(); },
  deck(e, el) { S.deck = el.dataset.v || null; render(); },
  restart() { location.hash = '#hello'; }
};
const HANDLE = (D) => Object.assign(ACT, D.acts || {});

/* ---------- swipe: right = pack, left = skip (the app's learned gesture) ---------- */
let sw = null, swallowClick = false;
/* press-and-hold (and right-click / Shift+F10) opens options on elements marked data-hold */
let holdT = 0;
function holdStart(e) {
  const el = e.target.closest('[data-hold]'); if (!el || e.button > 0) return;
  const x = e.clientX, y = e.clientY;
  const cancel = ev => { if (!ev || Math.hypot(ev.clientX - x, ev.clientY - y) > 10) { clearTimeout(holdT); removeEventListener('pointermove', cancel); } };
  addEventListener('pointermove', cancel); addEventListener('pointerup', () => cancel(), { once: true });
  holdT = setTimeout(() => { removeEventListener('pointermove', cancel); swallowClick = true; setTimeout(() => swallowClick = false, 400); navigator.vibrate?.(12); S.sheet = el.dataset.hold; render(); }, 480);
}
function onDown(e) {
  holdStart(e);
  const row = e.target.closest('[data-swipe]'); if (!row || e.button > 0) return;
  sw = { row, id: row.dataset.swipe, x: e.clientX, y: e.clientY, dx: 0, on: false };
}
function onMove(e) {
  if (!sw) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
  if (!sw.on) { if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) { sw.on = true; sw.row.setPointerCapture?.(e.pointerId); sw.row.classList.add('is-swiping'); } else if (Math.abs(dy) > 12) { sw = null; return; } else return; }
  sw.dx = dx; sw.row.style.setProperty('--dx', dx + 'px'); sw.row.dataset.sw = dx > 0 ? 'pack' : 'skip'; sw.row.classList.toggle('sw-armed', Math.abs(dx) > 90);
}
function onUp() {
  if (!sw) return; const { row, id, dx, on } = sw; sw = null;
  if (!on) return; swallowClick = true; setTimeout(() => swallowClick = false, 50);
  row.classList.remove('is-swiping'); row.style.removeProperty('--dx');
  if (dx > 90) setStage(id, 'packed', row); else if (dx < -90) { const i = S.items.find(x => x.id === id); undoState = { id, st: i.st }; i.st = 'skip'; toast(`Skipping ${i.name} this trip`, { undo: 1 }); render(); }
  else delete row.dataset.sw;
}

/* ---------- seeds: #hello #where #when #type #who #list #trip #half #full #out #closet #history ---------- */
function seed(h) {
  const t = S.trip; S.out = false; S.sheet = null; S.toast = null; S.just = null; S.filter = 'all'; S.deck = null;
  const steps = { hello: 0, where: 1, when: 2, type: 3, who: 4, list: 5 };
  if (h in steps) {
    Object.assign(t, { dest: h === 'hello' || h === 'where' ? '' : 'Orlando', leave: 'tomorrow', nights: 3, type: 'flight', me: 'Matt', people: h === 'who' || h === 'list' ? [{ id: 'pd', name: 'Danielle', kid: false }, { id: 'pk', name: 'Ava', kid: true }] : [] });
    S.items = buildItems(); S.view = 'onb'; S.step = steps[h]; return;
  }
  Object.assign(t, { dest: 'Orlando', leave: 'tomorrow', nights: 4, type: 'flight', me: 'Matt', people: [{ id: 'pd', name: 'Danielle', kid: false }, { id: 'pk', name: 'Ava', kid: true }] });
  S.items = buildItems();
  const frac = { trip: 0, half: 0.55, full: 1, out: 1 }[h] ?? 0.33;
  const c = countable(); c.forEach((i, n) => { if ((n * 0.618) % 1 < frac || frac === 1) i.st = 'packed'; });
  if (h === 'out') { S.out = true; const l = S.items.filter(i => i.last); l.slice(0, 2).forEach(i => i.st = 'packed'); }
  if (h === 'full') { /* everything on the main list is in; last-minute items still to grab */ }
  S.view = h === 'closet' || h === 'history' ? h : 'trip'; S.step = 0;
  if (h === 'deck') S.deck = 'Clothes';
}
function fromHash() { seed((location.hash || '#hello').slice(1) || 'hello'); lastView = null; render(); }

/* ---------- boot ---------- */
function boot() {
  const D = window.DIR; HANDLE(D);
  fetch(A + 'icons.svg').then(r => r.text()).then(t => { const d = document.createElement('div'); d.hidden = true; d.innerHTML = t; document.body.prepend(d); }).catch(() => {});
  const app = root();
  app.addEventListener('click', e => {
    if (swallowClick) { e.preventDefault(); return; }
    const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    const f = ACT[el.dataset.act]; if (f) { e.preventDefault(); f(e, el); }
  });
  app.addEventListener('input', e => {
    const b = e.target.dataset.bind; if (!b) return;
    if (b === 'dest') { S.trip.dest = e.target.value; const n = app.querySelector('[data-act=next]'); if (n) n.disabled = !onbStep().canNext; }
    if (b === 'me') S.trip.me = e.target.value;
  });
  app.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('[data-bind=dest]')) { e.preventDefault(); ACT.next(); }
    if (e.key === 'Enter' && e.target.matches('[data-bind=pname]')) { e.preventDefault(); ACT.padd(e, { dataset: { v: 'adult' } }); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (S.sheet) ACT.closesheet(); else if (S.out) ACT.outclose(); } });
  app.addEventListener('contextmenu', e => { const el = e.target.closest('[data-hold]'); if (el) { e.preventDefault(); clearTimeout(holdT); S.sheet = el.dataset.hold; render(); } });
  app.addEventListener('pointerdown', onDown); addEventListener('pointermove', onMove); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp);
  addEventListener('hashchange', fromHash);
  fromHash();
}
window.PQ = H;
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', boot) : boot();
})();
