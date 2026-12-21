/* Pull-up list (demo): drag the tabs or title up and down, or tap the chevron. Pulled up, a downward swipe on the top of the list also brings Pip back. */
(() => {
  const root = document.documentElement, app = document.getElementById('app');
  const BTN = '<button type="button" class="pull-btn" aria-label="Expand list" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14.5 12 8.5l6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
  let pulled = false, keep = 0, keepTab = null, drag = null, swallow = false;
  const sheet = () => document.querySelector('.v-board.sw-still + .sw-trip');
  const px = v => { const i = document.createElement('i'); i.style.cssText = 'position:fixed;visibility:hidden;height:var(' + v + ')'; document.body.append(i); const h = i.offsetHeight; i.remove(); return h; };
  function sync(){ const b = document.querySelector('.pull-btn'); if (b){ b.setAttribute('aria-expanded', pulled); b.setAttribute('aria-label', pulled ? 'Shrink list' : 'Expand list'); } }
  function set(v){ pulled = v; root.classList.toggle('pulled', v); const s = sheet(); if (s){ s.classList.remove('pull-drag'); s.style.top = ''; } sync(); }
  function dress(){
    if (document.body.dataset.view !== 'trip' && pulled) set(false);
    const s = sheet(); if (!s) return;
    const head = s.querySelector('.iv-cathead'); if (head && !head.querySelector('.pull-btn')){ head.insertAdjacentHTML('beforeend', BTN); sync(); }
    if (s.dataset.pull) return; s.dataset.pull = '1';
    /* a re-render makes a new sheet: keep the scroll position, start at the top for a different tab */
    const on = s.querySelector('[role=tab][aria-selected=true]'), tab = on && on.dataset.v;
    if (tab === keepTab) s.scrollTop = keep; else { keepTab = tab; keep = 0; }
    s.addEventListener('scroll', () => { keep = s.scrollTop; }, { passive: true });
  }
  new MutationObserver(dress).observe(app, { childList: true, subtree: true }); dress();
  document.addEventListener('click', e => {
    if (swallow){ swallow = false; e.preventDefault(); e.stopPropagation(); return; }
    if (e.target.closest && e.target.closest('.pull-btn')) set(!pulled);
  }, true);
  const begin = (x, y) => { const s = sheet(); if (s) drag = { s, x, y, top: s.getBoundingClientRect().top, ly: y, lt: performance.now(), v: 0, on: false }; };
  const move = (x, y) => {
    if (!drag) return false; const dx = x - drag.x, dy = y - drag.y;
    if (!drag.on){ if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)){ drag = null; return false; } if (Math.abs(dy) < 8) return false; drag.on = true; drag.s.classList.add('pull-drag'); }
    const now = performance.now(); drag.v = (y - drag.ly) / Math.max(1, now - drag.lt); drag.ly = y; drag.lt = now;
    drag.s.style.top = Math.min(px('--pull-down'), Math.max(px('--pull-up'), drag.top + dy)) + 'px'; return true;
  };
  const end = () => {
    if (!drag) return; const d = drag; drag = null; if (!d.on) return;
    const mid = (px('--pull-up') + px('--pull-down')) / 2;
    set(d.v < -.3 ? true : d.v > .3 ? false : d.s.getBoundingClientRect().top < mid);
    swallow = true; setTimeout(() => { swallow = false; }, 80);
  };
  /* tabs and title band: touch and mouse */
  document.addEventListener('pointerdown', e => { if (e.isPrimary && e.target.closest && e.target.closest('.sw-trip .sw-nav') && !e.target.closest('.pull-btn')) begin(e.clientX, e.clientY); });
  document.addEventListener('pointermove', e => { if (drag && !drag.list) move(e.clientX, e.clientY); });
  document.addEventListener('pointerup', () => { if (drag && !drag.list) end(); });
  document.addEventListener('pointercancel', () => { if (drag && !drag.list) end(); });
  /* the list itself: only a downward swipe while pulled up and already at the top */
  document.addEventListener('touchstart', e => { const s = sheet(); if (!pulled || !s || e.touches.length !== 1 || !s.contains(e.target) || e.target.closest('.sw-nav') || s.scrollTop > 0) return; begin(e.touches[0].clientX, e.touches[0].clientY); if (drag) drag.list = true; }, { passive: true });
  document.addEventListener('touchmove', e => { if (!drag || !drag.list) return; const t = e.touches[0]; if (!drag.on && t.clientY < drag.y){ drag = null; return; } if (move(t.clientX, t.clientY) || t.clientY > drag.y) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchend', () => { if (drag && drag.list) end(); });
})();
