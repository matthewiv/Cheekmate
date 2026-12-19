/* Menu craft layer (script). Reversible: it only adds html.mc and decorates what the app draws.
   - The day-pack editor gets a header made of its own grab handle, a stage with the bag, and its own name field
     (moved, never copied, so every handler keeps working). The bag follows the colour, icon and name live.
   - Sheets and confirmations call the Foley engine at their sync points. These cues are silent until recorded
     (see design-iterations/craft-pass/FOLEY-SPEC.md); window.__FOLEY is exposed by the preview build. */
(() => {
  document.documentElement.classList.add('mc');
  const play = (cue) => { try { window.__FOLEY && window.__FOLEY.play(cue); } catch (e) {} };
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* sync points: a sheet starts to rise / a confirmation appears / a sheet starts to go back */
  const show = HTMLDialogElement.prototype.showModal, close = HTMLDialogElement.prototype.close;
  HTMLDialogElement.prototype.showModal = function () { const r = show.apply(this, arguments); play(this.classList.contains('asheet') ? 'confirm-open' : 'sheet-open'); return r; };
  HTMLDialogElement.prototype.close = function () { if (this.open && !this.classList.contains('asheet')) play('sheet-close'); return close.apply(this, arguments); };

  const ICON = (n) => `<svg class="mi" aria-hidden="true"><use href="#m-${n}"/></svg>`;
  function dressPk(pkd) {
    if (pkd.querySelector('.mc-head')) return;
    const grab = pkd.querySelector(':scope > .grab'), name = pkd.querySelector('#pk-name'), w = pkd.querySelector('.pkw');
    if (!grab || !name || !w) return;
    const icon = (pkd.querySelector('.pkic [aria-checked=true]') || {}).dataset?.v || 'backpack';
    const col = (pkd.querySelector('.pkcol [aria-checked=true]') || {}).dataset?.v || '';
    const focused = document.activeElement === name, sel = focused ? [name.selectionStart, name.selectionEnd] : null;
    const head = document.createElement('div'); head.className = 'mc-head';
    const stage = document.createElement('div'); stage.className = 'mc-stage'; stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `<div class="mc-bag"><span class="mc-patch">${ICON(icon)}</span><span class="mc-tag"></span></div>`;
    stage.querySelector('.mc-tag').textContent = name.value;
    head.append(grab, stage, name);
    pkd.insertBefore(head, w);
    if (focused) { name.focus({ preventScroll: true }); try { name.setSelectionRange(sel[0], sel[1]); } catch (e) {} }
    for (const [sel2, txt] of [['.pkic', 'Icon'], ['.pkcol', 'Colour']]) {
      const g = w.querySelector(sel2); if (g && !(g.previousElementSibling && g.previousElementSibling.classList.contains('mc-lab'))) {
        const b = document.createElement('b'); b.className = 'mc-lab'; b.setAttribute('aria-hidden', 'true'); b.textContent = txt; g.before(b); } }
    const was = pkd.dataset.mcLast, now = col + '|' + icon, bag = stage.querySelector('.mc-bag');
    if (was && was !== now && !reduce()) {
      bag.classList.add(was.split('|')[0] !== col ? 'mc-swing' : 'mc-swap');
      play(was.split('|')[0] !== col ? 'swatch-pick' : 'pack-pick');
    }
    pkd.dataset.mcLast = now;
  }
  function boot() {
    const pkd = document.getElementById('pkd'); if (!pkd) return;
    new MutationObserver(() => dressPk(pkd)).observe(pkd, { childList: true });
    pkd.addEventListener('input', (e) => { if (e.target.id === 'pk-name') { const t = pkd.querySelector('.mc-tag'); if (t) t.textContent = e.target.value; } });
    pkd.addEventListener('close', () => { delete pkd.dataset.mcLast; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
