/* Closet concepts: shared helpers. A concept defines window.CL_COMPOSE(R, P, api) and re-arranges the app's own Closet nodes;
   every button, form and section is the real one, so the Closet works exactly as it does in production.
   Drawers, bins and boxes reuse the production drawer controller (DRM, in index.html): the concept root carries .dr-craft and each
   animated section carries .dr-drawer plus data-foley (drawer | bin | box) so it plays its own material's sounds once recorded. */
window.CL = {
  dom(html, fn){ const tp = document.createElement('template'); tp.innerHTML = html; fn(tp.content); const d = document.createElement('div'); d.appendChild(tp.content); return d.innerHTML; },
  el(html){ const tp = document.createElement('template'); tp.innerHTML = html.trim(); return tp.content.firstElementChild; },
  icon(name){ return `<span class="ic ms" aria-hidden="true"><svg class="mi"><use href="#m-${name}"/></svg></span>`; },
  split(R){ const P = { R };
    P.head = R.querySelector('.thead'); P.packs = R.querySelector('details.sec[data-fold=packs]'); P.pkrow = P.packs && P.packs.querySelector('.pkrow');
    P.tobuy = R.querySelector('details.sec[data-fold=tobuy]'); P.add = [...R.children].find(c => c.matches('form.add')) || null;
    P.fold = R.querySelector('button.foldall'); P.foldP = P.fold && P.fold.parentElement;
    P.kits = [...R.querySelectorAll('details.sec[data-fold^=kit-]')];
    return P; },
  /* day packs become bags: the same <button>, with its name and count sewn onto a label */
  bags(row){ if (!row) return;
    row.querySelectorAll('.pkt:not(.new)').forEach(b => { const tag = document.createElement('span'); tag.className = 'cl-tag';
      const nm = b.querySelector('b'), sm = b.querySelector('small'); if (nm) tag.append(nm); if (sm) tag.append(sm); b.append(tag); b.classList.add('cl-bag'); });
    const nw = row.querySelector('.pkt.new'); if (nw) nw.classList.add('cl-bag-new'); },
  /* a section that slides like a drawer/bin/box, with the production motion and its material's Foley family */
  mover(d, foley, cls){ d.classList.add('dr-drawer', cls); d.dataset.foley = foley; return d; },
  rest(R, root){ [...R.children].forEach(c => { if (c !== root) root.append(c); }); }
};
window.CLOSET_CONCEPT = (orig, api) => function(){ const h = orig(); return CL.dom(h, R => { if (window.CL_COMPOSE) window.CL_COMPOSE(R, CL.split(R), api); }); };
/* a bag swings on its hook when you take it: a damped swing that starts on press and carries on behind the sheet */
document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('.clz .cl-hang .pkt'); if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  b.classList.remove('cl-swing'); void b.offsetWidth; b.classList.add('cl-swing'); setTimeout(() => b.classList.remove('cl-swing'), 900); });
