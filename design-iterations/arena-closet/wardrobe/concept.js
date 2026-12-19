/* Closet concept: The Wardrobe. A tall painted wardrobe standing against the wall, doors open.
   Upper: day packs hang from a brass rail (the rail is fixed; scrolling slides the hangers along it); the shopping list is pinned inside.
   Waist shelf: the writing slide for new items. Lower: one drawer per category, the same carpentry as the Trip dresser. */
window.CL_COMPOSE = (R, P) => {
  if (!P.packs) return;
  const root = CL.el('<div class="clz cl-wardrobe dr-craft"></div>');
  const wd = CL.el(`<section class="wd" aria-label="Wardrobe">
      <div class="wd-crown" aria-hidden="true"></div>
      <div class="wd-upper"><span class="wd-door wd-door-l" aria-hidden="true"><i></i><i></i></span><span class="wd-door wd-door-r" aria-hidden="true"><i></i><i></i></span><div class="wd-inside"></div></div>
      <div class="wd-shelf" aria-hidden="true"></div>
      <div class="wd-lower"></div>
      <div class="wd-base" aria-hidden="true"><i></i><i></i></div></section>`);
  const inside = wd.querySelector('.wd-inside'), lower = wd.querySelector('.wd-lower');
  P.packs.classList.add('wd-hanging'); if (P.pkrow) P.pkrow.classList.add('cl-hang'); CL.bags(P.pkrow);
  inside.append(P.packs);
  if (P.tobuy){ P.tobuy.classList.add('cl-paper', 'cl-list', 'wd-list'); P.tobuy.insertAdjacentHTML('afterbegin', '<span class="cl-pin" aria-hidden="true"></span>'); inside.append(P.tobuy); }
  if (P.add) P.add.classList.add('cl-slide');
  const top = CL.el('<div class="wd-desk"></div>'); if (P.add) top.append(P.add); if (P.foldP){ P.foldP.removeAttribute('style'); P.foldP.className = 'cl-foldall'; top.append(P.foldP); }
  lower.append(top);
  P.kits.forEach(d => { CL.mover(d, 'drawer', 'cl-drawer'); const s = d.querySelector(':scope > summary'); s.insertAdjacentHTML('beforeend', '<span class="cl-pull" aria-hidden="true"><i></i><i></i><b></b></span>'); lower.append(d); });
  if (P.head) root.append(P.head);
  root.append(wd);
  CL.rest(R, root);            /* anything the concept did not place still renders */
  R.append(root);
};
