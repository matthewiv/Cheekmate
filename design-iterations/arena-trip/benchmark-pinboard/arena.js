/* Trip-screen Arena harness. Loaded first in every mockup (see tools/build.py).
   1. Namespaces localStorage per mockup so no mockup can read or change the real app's data.
   2. Seeds a demo family trip when the namespace is empty, or when ?demo=<scenario> is given.
   3. Exposes ARENA.hook(), which the generated page calls with the app's own functions so a
      concept can wrap tripHTML / packHTML without editing production code. */
(function(){
  const ID = document.currentScript.dataset.concept || 'x';
  const NS = 'arena-' + ID + ':';
  const ls = window.localStorage, P = Storage.prototype;
  const g = P.getItem, s = P.setItem, r = P.removeItem, k = P.key, lenD = Object.getOwnPropertyDescriptor(P, 'length');
  const own = () => { const a = []; const n = lenD.get.call(ls); for (let i = 0; i < n; i++) { const x = k.call(ls, i); if (x && x.startsWith(NS)) a.push(x.slice(NS.length)); } return a; };
  P.getItem = function(x){ return this === ls ? g.call(this, NS + x) : g.call(this, x); };
  P.setItem = function(x, v){ return this === ls ? s.call(this, NS + x, v) : s.call(this, x, v); };
  P.removeItem = function(x){ return this === ls ? r.call(this, NS + x) : r.call(this, x); };
  P.key = function(i){ return this === ls ? (own()[i] ?? null) : k.call(this, i); };
  P.clear = function(){ if (this !== ls) return; own().forEach(x => r.call(ls, NS + x)); };
  Object.defineProperty(P, 'length', { configurable: true, get(){ return this === ls ? own().length : lenD.get.call(this); } });

  /* ---- demo data: the same family trip the review package uses (review-package/tools/lib.js) ---- */
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
  const PEOPLE = [{id:'p0',name:'Matt',kid:false},{id:'pd',name:'Danielle',kid:false},{id:'pk',name:'Ava',kid:true,age:'toddler'}];
  const CLOSET = [['T-shirts','Clothes'],['Shorts','Clothes'],['Swimsuit','Clothes'],['Pajamas','Clothes'],['Sandals','Clothes'],['Light jacket','Clothes'],
    ['Toothbrush','Toiletries'],['Toothpaste','Toiletries'],['Sunscreen','Toiletries'],['Deodorant','Toiletries'],
    ['Phone charger','Tech'],['Headphones','Tech'],['Tablet','Tech'],['Wallet','Documents'],['ID or passport','Documents'],['Boarding passes','Documents'],
    ['Medications','Health'],['First-aid kit','Health'],['Snacks','Kids'],['Sippy cup','Kids'],['Stuffed animal','Kids'],['Diapers','Kids'],['Wipes','Kids'],
    ['Beach towels','Beach'],['Sunglasses','Beach'],['Ponchos','Theme park'],['Portable fan','Theme park']];
  const LAST = ['Phone charger','Wallet','ID or passport','Medications'], GET = ['Sunscreen','Portable fan','Ponchos'], PER = ['Clothes','Toiletries'];
  const closetItems = () => CLOSET.map(([n,kt],i) => Object.assign({id:'c'+i,name:n,kit:kt}, n==='Portable fan'||n==='Ponchos'?{buy:true}:{}, n==='Sandals'?{noT:['cruise']}:{}));
  function tripItems(closet, pct){ const items = [];
    for (const c of closet){ const who = PER.includes(c.kit) ? PEOPLE.map(p=>p.id) : c.kit==='Kids' ? ['pk'] : [''];
      for (const w of who) items.push({id:'i'+items.length,ref:c.id,name:c.name,kit:c.kit,who:w,stage:'pack',qty:c.kit==='Clothes'&&c.name!=='Light jacket'&&c.name!=='Sandals'?(c.name==='Swimsuit'?2:4):1,last:LAST.includes(c.name),verdict:null}); }
    const main = items.filter(i => !i.last && !GET.includes(i.name));
    for (const i of items) if (GET.includes(i.name) && pct < 1) i.stage = 'get';
    const kk = Math.round(main.length * pct); main.forEach((i,ix) => { if (ix < kk) i.stage = 'packed'; });
    if (pct >= 1) items.forEach(i => { i.stage = 'packed'; });
    return items; }
  const SCEN = {
    half:  {pct:.5},
    zero:  {pct:0},
    most:  {pct:.9},
    soon:  {pct:.7, t:{start:day(1)}},                      /* Heading out shows */
    empty: {pct:0, empty:true},
    away:  {pct:.8, t:{start:day(-1), nights:4, outAt:Date.now()-86400000}},
    lastleft:{pct:1, lastLeft:true},
    review:{pct:1, t:{start:day(-6), nights:4, phase:'review'}}
  };
  function seed(name, theme){ const sc = SCEN[name] || SCEN.half, closet = closetItems();
    const items = sc.empty ? [] : tripItems(closet, sc.pct);
    if (sc.lastLeft) items.forEach(i => { if (i.last) i.stage = 'pack'; });
    const t = Object.assign({id:'t1',name:'Orlando',type:'flight',from:'Chicago',start:day(3),nights:5,phase:'pack',wish:[],people:PEOPLE,items}, sc.t || {});
    if (t.phase === 'pack') t.wx = {q:t.name,on:day(0),src:'forecast',hi:86,lo:71,rain:true,snow:false,place:t.name};
    const prefs = {cur:'t1',name:'Matt',welcomed:1,coach:1,people:PEOPLE,mig:{id:1}}; if (theme) prefs.theme = theme;
    P.clear.call(ls);
    const put = (kk, v) => P.setItem.call(ls, kk, typeof v === 'string' ? v : JSON.stringify(v));
    put('pw:closet', {items:closet}); put('pw:prefs', prefs); put('pw:trip_t1', t); put('pw:keys', ['closet','prefs','trip_t1']);
    if (theme) put('pw:theme', theme);
  }
  const q = new URLSearchParams(location.search);
  if (q.has('demo')) seed(q.get('demo') || 'half', q.get('theme'));
  else if (P.getItem.call(ls, 'pw:prefs') == null) seed('half');

  window.ARENA = {
    id: ID, seed,
    /* called once by the generated page, inside the app's script block, before the first render */
    hook(api){
      ARENA.api = api;
      const C = ARENA.concept || {}, out = {};
      for (const fn of ['tripHTML','packHTML','wxHTML','itemRow']) if (C[fn]) out[fn] = orig => C[fn](orig, api);
      if (C.after){ let busy = false; const run = () => { if (busy) return; busy = true; try { C.after(document.getElementById('app'), api); } finally { busy = false; } };
        const mo = new MutationObserver(() => { mo.disconnect(); run(); mo.observe(document.getElementById('app'), {childList:true}); });
        addEventListener('DOMContentLoaded', () => { mo.observe(document.getElementById('app'), {childList:true}); run(); });
        ARENA.rerun = run; }
      return out;
    },
    /* parse an HTML string, let fn rearrange it, serialise it back */
    dom(html, fn){ const tp = document.createElement('template'); tp.innerHTML = html; fn(tp.content); const d = document.createElement('div'); d.appendChild(tp.content); return d.innerHTML; },

    /* Arena II: split the real Trip markup into named parts so a concept can recompose the screen.
       Every part is the app's own node (real data-act buttons). ARENA.rest() returns whatever a concept did not place,
       so nothing the app renders can go missing. */
    split(R){
      const B = R.querySelector('.v-board'), q = B && B.querySelector('.v-quest');
      const P = { R, B, sb: R.querySelector('.scenebar'), q, t: ARENA.api.cur() };
      if (!B) return P;
      P.people = ARENA.api.people(P.t);
      P.top = q && q.querySelector('.v-quest-top'); P.seed = P.top && P.top.querySelector('.v-seed');
      P.title = P.top ? P.top.querySelector('b').textContent : ''; P.sub = P.top ? P.top.querySelector('small').textContent : '';
      [P.dest, P.when] = P.title.split(' · ');
      P.wx = q && q.querySelector('.wxl'); P.meter = q && q.querySelector('.v-meter');
      P.stubs = q ? [...q.querySelectorAll('.stubrow')].filter(s => s.textContent.trim() || s.querySelector('button')) : [];
      P.tripActs = P.stubs.filter(s => s.querySelector('.awayb, .phase, .fcall'));
      P.remind = q && q.querySelector('.remind');
      P.hd = B.querySelector(':scope > .v-lefthd'); P.left = P.hd ? P.hd.querySelector('h2').textContent : ''; P.later = P.hd && P.hd.querySelector('small') ? P.hd.querySelector('small').textContent : '';
      P.pf = B.querySelector(':scope > .pf'); P.wxp = B.querySelector(':scope > .wxp'); P.vleave = B.querySelector('.v-outcta');
      P.sec = {}; for (const k of ['get','pack','last','packed','buynext']) P.sec[k] = B.querySelector(`details.sec[data-fold=${k}]`);
      P.add = P.sec.pack && P.sec.pack.querySelector('form.add');
      P.kits = P.sec.pack ? [...P.sec.pack.querySelectorAll('details.sec[data-fold^=trip-kit-]')] : [];
      P.toPackRows = P.sec.pack ? [...P.sec.pack.querySelectorAll('li.it[data-id]')] : [];
      const mt = P.meter && P.meter.textContent.match(/(\d+) \/ (\d+)/); P.md = mt ? +mt[1] : 0; P.mt = mt ? +mt[2] : 0;
      P.pct = P.meter ? +P.meter.getAttribute('aria-valuenow') : 0;
      P.nLeft = (P.left.match(/^\d+/) || ['0'])[0] * 1;
      P.review = P.t && P.t.phase === 'review';
      const pl = q && q.querySelector('.ppl'); P.ppl = pl ? pl.textContent.split(' · ').map(x => { const m = x.match(/^(.*) (\d+)\/(\d+)$/); return m && { name: m[1], d: +m[2], n: +m[3] }; }).filter(Boolean) : [];
      P.from = P.t && (P.t.from || ''); P.days = P.t ? ARENA.api.daysTo(P.t.start) : 0;
      return P;
    },
    rest(P){ const box = document.createElement('div'); box.className = 'arena-rest';
      if (P.q && !P.q.querySelector('button, .v-meter, .wxl')) P.q.remove();
      if (P.hd && !P.hd.isConnected) {}
      [...P.B.children].forEach(c => box.append(c)); return box; },
    icon(name, cls = ''){ return `<span class="ic ms ${cls}" aria-hidden="true"><svg class="mi"><use href="#m-${name}"/></svg></span>`; },
    /* drop a section's header (when the board heading already says it) without leaving a hidden focus stop:
       the <details> becomes a plain <div> with the same data-fold and classes */
    unwrap(sec){ if (!sec) return null; const d = document.createElement('div'); d.className = sec.className + ' arena-open'; d.dataset.fold = sec.dataset.fold;
      [...sec.childNodes].forEach(n => { if (n.nodeName !== 'SUMMARY') d.append(n); }); sec.replaceWith(d); return d; },
    el(html){ const tp = document.createElement('template'); tp.innerHTML = html.trim(); return tp.content.firstElementChild; }
  };
})();
