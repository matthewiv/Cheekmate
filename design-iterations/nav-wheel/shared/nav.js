/* Hamster-wheel navigation exploration (not production).
   Loaded by the generated preview app (nav-wheel/app.html?nw=a..e) and the isolated bar page (bar.html?nw=a..e).
   It never changes what the tabs do: the app still owns #tabs, its buttons, data-view and aria-current.
   This script only:
     1. swaps each tab's icon for the exploration's own two-state icon (outline when idle, filled when current),
     2. adds one aria-hidden decoration layer (.nw-deco with plain <i> parts the concept CSS draws),
     3. measures the current tab and writes geometry as CSS custom properties; the CSS does all drawing and motion.
   Concepts: a rim, b track, c spoke, d illustrated wheel, e signature curve. 'base' (or anything else) leaves the app untouched. */
(() => {
  const q = new URLSearchParams(location.search);
  const C = (q.get('nw') || (document.currentScript && document.currentScript.dataset.nw) || 'base').toLowerCase();
  window.NW = { concept: C };
  if (!/^[a-e]$/.test(C)) return;
  const H = document.documentElement;
  H.classList.add('nw', 'nw-' + C);

  /* animatable geometry: registered so a transition on #tabs interpolates them and every part follows the same curve */
  const reg = (name, syntax, v) => { try { CSS.registerProperty({ name, syntax, inherits: true, initialValue: v }); } catch (e) {} };
  reg('--nw-x', '<number>', '0'); reg('--nw-run', '<number>', '0'); reg('--nw-roll', '<angle>', '0deg');
  reg('--nw-a', '<angle>', '0deg'); reg('--nw-h', '<angle>', '20deg'); reg('--nw-f', '<number>', '0');

  /* geometry per concept: arc sag (px) and side inset of the curved silhouettes, hub distance for the spokes, wheel radius for rolling */
  const CFG = { a: { sag: 12, inset: 6 }, b: { sag: 8, inset: 0 }, c: { D: 300 }, d: { sag: 16, inset: 0 }, e: { r: 26 } }[C];

  /* icons: 24-unit grid, 2-unit rounded stroke when idle; the same silhouette filled when current, so the state never relies on colour alone.
     Both layers live in one symbol and cross-fade on --nw-f (inherited into the <use> tree). --nw-ic2 is the cut-out colour inside a filled icon. */
  const O = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:calc(1 - var(--nw-f,0))"';
  const F = 'style="opacity:var(--nw-f,0)"';
  const K = 'fill="none" stroke="var(--nw-ic2,#fff)" stroke-width="1.8" stroke-linecap="round"';
  const shirt = 'M8.6 3.8 3.4 6.4 2 10.6l3.6 1.2v7.7c0 .6.4 1 1 1h10.8c.6 0 1-.4 1-1v-7.7l3.6-1.2-1.4-4.2-5.2-2.6c-.6 1.4-1.9 2.3-3.4 2.3S9.2 5.2 8.6 3.8Z';
  const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
<symbol id="nw-trip" viewBox="0 0 24 24">
  <g ${O}><rect x="3.5" y="7" width="17" height="12" rx="3"/><path d="M9 7V5.3C9 4.6 9.6 4 10.3 4h3.4c.7 0 1.3.6 1.3 1.3V7M8.2 7v12M15.8 7v12"/><circle cx="7.6" cy="21.2" r=".6"/><circle cx="16.4" cy="21.2" r=".6"/></g>
  <g ${F}><path d="M9 7V5.3C9 4.6 9.6 4 10.3 4h3.4c.7 0 1.3.6 1.3 1.3V7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="2.5" y="6.2" width="19" height="13.8" rx="3.6" fill="currentColor"/><path d="M8.2 8.6v9M15.8 8.6v9" ${K}/><circle cx="7.6" cy="21.4" r="1.4" fill="currentColor"/><circle cx="16.4" cy="21.4" r="1.4" fill="currentColor"/></g>
</symbol>
<symbol id="nw-closet" viewBox="0 0 24 24">
  <g ${O}><path d="${shirt}"/></g>
  <g ${F}><path d="${shirt}" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14.2 12h2.2" ${K}/></g>
</symbol>
<symbol id="nw-history" viewBox="0 0 24 24">
  <g ${O}><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5M3.5 4.5v4h4M12 7.8v4.4l3 1.8"/></g>
  <g ${F}><circle cx="12" cy="12" r="8.6" fill="currentColor"/><path d="M6 6 3.5 8.5M3.5 4.5v4h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7.6v4.6l3 1.8" ${K} stroke-linejoin="round"/></g>
</symbol>
</svg>`;

  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  let nav, last = null, run = 0, roll = 0;

  function setup() {
    nav = document.getElementById('tabs');
    if (!nav || nav.dataset.nw) return;
    nav.dataset.nw = C;
    document.body.insertAdjacentHTML('afterbegin', SPRITE);
    for (const b of nav.querySelectorAll(':scope > button')) {
      const ic = b.querySelector('.ic');
      if (ic) { ic.classList.remove('ms'); ic.innerHTML = `<svg class="nw-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#nw-${b.dataset.view}"/></svg>`; }
      b.querySelector('span:last-child')?.classList.add('nw-lb');
    }
    nav.insertAdjacentHTML('afterbegin', '<span class="nw-deco" aria-hidden="true"><i class="nw-1"></i><i class="nw-2"></i><i class="nw-3"></i><i class="nw-4"></i><i class="nw-5"></i><i class="nw-6"></i><i class="nw-7"></i><i class="nw-8"></i></span>');
    new MutationObserver(() => sync()).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current', 'hidden'] });
    addEventListener('resize', () => sync(true));
    sync(true);
    document.fonts && document.fonts.ready.then(() => sync(true));
  }

  const deg = r => r * 180 / Math.PI;
  function sync(snap) {
    if (!nav || nav.hidden) return;
    const bs = [...nav.querySelectorAll(':scope > button')];
    const b = bs.find(x => x.getAttribute('aria-current') === 'page');
    if (!b) return;
    const n = nav.getBoundingClientRect(), W = n.width;
    if (!W) return;
    const rect = el => { const r = el.getBoundingClientRect(); return { l: r.left - n.left, r: r.right - n.left, c: r.left - n.left + r.width / 2 }; };
    const s = nav.style, x = rect(b).c;
    snap = snap || last === null || RM.matches;
    if (snap) { nav.classList.add('nw-snap'); }
    const dx = last === null ? 0 : x - last;
    last = x; run += dx;
    s.setProperty('--nw-w', W);
    if (CFG.sag) { const w = W - 2 * CFG.inset; s.setProperty('--nw-R', ((w * w / 4 + CFG.sag * CFG.sag) / (2 * CFG.sag)).toFixed(2)); }
    if (C === 'b') s.setProperty('--nw-run', run.toFixed(2));
    if (C === 'd') { const R = (W * W / 4 + CFG.sag * CFG.sag) / (2 * CFG.sag); roll -= deg(dx / R); s.setProperty('--nw-roll', roll.toFixed(3) + 'deg'); }
    if (C === 'e') { roll += deg(dx / CFG.r); s.setProperty('--nw-roll', roll.toFixed(2) + 'deg'); }
    if (C === 'c') {
      const D = CFG.D, ang = v => deg(Math.atan((v - W / 2) / D)), r = rect(b);
      s.setProperty('--nw-D', D);
      s.setProperty('--nw-a', ang(x).toFixed(2) + 'deg');
      s.setProperty('--nw-h', ((ang(r.r) - ang(r.l)) / 2).toFixed(2) + 'deg');
      bs.slice(1).forEach((bb, i) => s.setProperty('--nw-s' + (i + 1), ang((rect(bs[i]).r + rect(bb).l) / 2).toFixed(2) + 'deg'));
    }
    s.setProperty('--nw-x', x.toFixed(2));
    nav.dataset.nwI = bs.indexOf(b);
    if (snap) requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.remove('nw-snap')));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
  /* the app renders after boot; catch the first aria-current it sets */
  addEventListener('load', () => { setup(); sync(true); });
})();
