/* PipStage: Pip's character layer for the refined Burrow prototypes.
   Owns character assets, poses and animation. It knows nothing about trips, items or layout:
   the UI asks it for markup (PipStage.html) and tells it what happened (feed, react, say).

   Final art from Higgsfield drops in through ASSETS below: change `kind` and `src`, nothing else.
   kind: 'rig'    the app's layered Pip (cheeks scale with fullness), used until a final eating sequence exists
         'sprite' a still image (WebP/PNG with alpha)
         'video'  an alpha video (WebM VP9 alpha, with an HEVC-alpha .mov `srcAlt` for Safari), looping or one-shot
*/
window.PipStage = (() => {
  'use strict';
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const base = () => window.PQ_ASSETS || '../assets/';

  const ASSETS = {
    // character: onboarding poses (temporary sprites)
    'pip.hello':      { kind: 'sprite', src: 'pip-sprite-wave.webp',      alt: 'Pip waving hello' },
    'pip.where':      { kind: 'sprite', src: 'pip-sprite-thinking.webp',  alt: 'Pip thinking' },
    'pip.when':       { kind: 'sprite', src: 'pip-sprite-sitting.webp',   alt: 'Pip sitting by the calendar' },
    'pip.type':       { kind: 'sprite', src: 'pip-sprite-surprised.webp', alt: 'Pip looking surprised' },
    'pip.who':        { kind: 'sprite', src: 'pip-sprite-wave.webp',      alt: 'Pip waving' },
    // character: live states
    'pip.live':       { kind: 'rig' },                                     // idle + eating + fullness
    'pip.cheer':      { kind: 'sprite', src: 'pip-sprite-celebrate.webp', ms: 900 },
    'pip.hop':        { kind: 'sprite', src: 'pip-sprite-jump.webp',      ms: 520 },
    'pip.out':        { kind: 'sprite', src: 'suitcase.webp',             alt: 'Pip sitting on the suitcase' },
    'pip.out-full':   { kind: 'sprite', src: 'suitcase-full.webp',        alt: 'Pip on the packed suitcase, cheeks full' },
    'pip.explorer':   { kind: 'sprite', src: 'pip-empty.webp',            alt: '' },
    'pip.face':       { kind: 'sprite', src: 'face.webp',                 alt: '' },
    // environment
    'room.back':      { kind: 'image',  src: 'cage-back.webp' },
    'room.front':     { kind: 'image',  src: 'cage-wheel.webp' }
  };
  const url = n => base() + n;

  /* ---------- markup ---------- */
  function media(a, cls) {
    if (a.kind === 'video') return `<video class="${cls}" muted playsinline autoplay ${a.loop ? 'loop' : ''} poster="${a.poster ? url(a.poster) : ''}">
      ${a.srcAlt ? `<source src="${url(a.srcAlt)}" type='video/mp4; codecs="hvc1"'>` : ''}<source src="${url(a.src)}" type="video/webm"></video>`;
    return `<img class="${cls}" src="${url(a.src)}" alt="${a.alt || ''}" draggable="false">`;
  }
  /* html(id, {cls, rig}) -> a slot. `rig` is the rig markup from the engine (it carries the fullness). */
  function html(id, o = {}) {
    const a = ASSETS[id] || {};
    const inner = a.kind === 'rig' ? (o.rig || '') : media(a, 'ps-media');
    return `<div class="ps-slot ${o.cls || ''}" data-asset="${id}">${inner}</div>`;
  }
  const bg = id => `url(${url((ASSETS[id] || {}).src || '')})`;

  /* ---------- fullness memory: cheeks grow on screen, not by re-render ---------- */
  let shown = null, feeding = false;
  const target = el => parseFloat(el.dataset.ch || el.style.getPropertyValue('--ch') || 1);
  function mount(root) {
    for (const r of root.querySelectorAll('.ps-slot .rig')) {
      const t = parseFloat(r.style.getPropertyValue('--ch')) || 1; r.dataset.ch = t;
      if (shown != null && !RM.matches) {
        r.style.setProperty('--ch', shown);
        requestAnimationFrame(() => requestAnimationFrame(() => { if (!feeding) setCheek(r, t); }));
      } else shown = t;
    }
  }
  function setCheek(r, v) { r.style.setProperty('--ch', v); shown = v; }

  /* the rig currently on screen (the room may be collapsed: the mini Pip is the same element) */
  const liveRig = () => [...document.querySelectorAll('.ps-slot .rig')].find(e => { const b = e.getBoundingClientRect(); return b.width > 20 && b.bottom > 0 && b.top < innerHeight; });
  /* an open dialog's Pip (e.g. Heading out) takes the food; otherwise the live rig */
  const feedTarget = () => document.querySelector('[role=dialog] .ps-slot .ps-media') || liveRig();

  /* ---------- feed: toss -> gulp -> cheeks pop ----------
     timing (ms): toss 340 (ease-in, like a flick), gulp 120 squash + 120 stretch, cheek pop 260 overshoot.
     snappy rather than floaty: short moves, held poses, small overshoot. */
  function feed({ from, icon = '', cheek, big = false } = {}) {
    const rig = feedTarget();
    if (!rig) return Promise.resolve();
    const isRig = rig.classList.contains('rig'), to = cheek ?? (isRig ? target(rig) : 1);
    if (RM.matches || !from) { if (isRig) setCheek(rig, to); return Promise.resolve(); }
    feeding = true;
    const t = rig.getBoundingClientRect(), mx = t.left + t.width * (isRig ? .46 : .5), my = t.top + t.height * (isRig ? .43 : .3);
    const seed = document.createElement('div');
    seed.className = 'ps-seed'; seed.innerHTML = icon; document.body.appendChild(seed);
    const x0 = from.left + from.width / 2 - 18, y0 = from.top + from.height / 2 - 18, x1 = mx - 18, y1 = my - 18;
    const peak = Math.min(y0, y1) - (big ? 120 : 70);
    const fly = seed.animate([
      { transform: `translate(${x0}px,${y0}px) scale(1) rotate(0)` },
      { transform: `translate(${x0 + (x1 - x0) * .45}px,${peak}px) scale(1.05) rotate(160deg)`, offset: .45 },
      { transform: `translate(${x1}px,${y1}px) scale(.35) rotate(300deg)` }
    ], { duration: big ? 420 : 340, easing: 'cubic-bezier(.45,0,.8,.6)' });
    return fly.finished.then(() => {
      seed.remove();
      rig.classList.remove('ps-gulp'); void rig.offsetWidth; rig.classList.add('ps-gulp');
      if (isRig) setTimeout(() => { setCheek(rig, to); rig.classList.add('ps-pop'); }, 120);
      if (big) crumbs(mx, my);
      return wait(420);
    }).then(() => { rig.classList.remove('ps-gulp', 'ps-pop'); feeding = false; });
  }
  function crumbs(x, y) {
    for (let n = 0; n < 4; n++) {
      const c = document.createElement('i'); c.className = 'ps-crumb'; document.body.appendChild(c);
      const a = (n / 4) * Math.PI * 2 + .4, d = 26 + n * 6;
      c.animate([{ transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1 }, { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d - 10}px) scale(.4)`, opacity: 0 }],
        { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)' }).finished.then(() => c.remove());
    }
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* react(name): 'poke' (ears + hop), or a one-shot pose from ASSETS ('pip.cheer', 'pip.hop') over the rig */
  function react(name) {
    const rig = liveRig(); if (!rig || RM.matches) return;
    if (name === 'poke') { rig.classList.remove('ps-poke'); void rig.offsetWidth; rig.classList.add('ps-poke'); return; }
    const a = ASSETS[name]; if (!a) return;
    const slot = rig.closest('.ps-slot'); slot.querySelector('.ps-once')?.remove();
    slot.insertAdjacentHTML('beforeend', media(a, 'ps-once'));
    slot.classList.add('is-once');
    setTimeout(() => { slot.classList.remove('is-once'); slot.querySelector('.ps-once')?.remove(); }, a.ms || 800);
  }

  /* say(el, text): pop a speech line (snappy scale-in) */
  function say(el, text) {
    if (!el) return; el.textContent = text;
    if (RM.matches) return;
    el.animate([{ transform: 'scale(.86)', opacity: .4 }, { transform: 'scale(1.04)', opacity: 1, offset: .6 }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' });
  }

  return { ASSETS, html, bg, url, mount, feed, react, say, reset: () => { shown = null; } };
})();
