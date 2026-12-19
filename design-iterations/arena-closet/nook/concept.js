/* Closet concept: The Packing Nook. Pip's window seat.
   A window lets one soft light in; the day packs sit on the bench cushion, ready to grab; the shopping list is pinned to the wall;
   under the bench, shelves of kraft storage boxes with hand-lettered label cards. Opening a category lifts its lid. */
window.CL_COMPOSE = (R, P) => {
  if (!P.packs) return;
  const root = CL.el('<div class="clz cl-nook dr-craft"></div>');
  if (P.head) root.append(P.head);
  if (P.tobuy){ P.tobuy.classList.add('cl-paper', 'cl-list', 'nk-list'); P.tobuy.insertAdjacentHTML('afterbegin', '<span class="cl-pin" aria-hidden="true"></span>'); root.append(P.tobuy); }
  const nook = CL.el(`<section class="nk" aria-label="Window seat">
      <div class="nk-window" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="nk-bench"></div>
      <div class="nk-front" aria-hidden="true"></div>
      <div class="nk-shelves"></div>
      <div class="nk-floor" aria-hidden="true"></div></section>`);
  P.packs.classList.add('nk-seat'); if (P.pkrow) P.pkrow.classList.add('cl-sit'); CL.bags(P.pkrow);
  nook.querySelector('.nk-bench').append(P.packs);
  const sh = nook.querySelector('.nk-shelves');
  const desk = CL.el('<div class="nk-desk"></div>'); if (P.foldP){ P.foldP.removeAttribute('style'); P.foldP.className = 'cl-foldall'; desk.append(P.foldP); } if (P.add){ P.add.classList.add('cl-slide'); desk.append(P.add); } sh.append(desk);
  P.kits.forEach((d, i) => { CL.mover(d, 'box', 'cl-box'); d.style.setProperty('--tilt', [-.8, .6, -.4, .9, -.6, .3, -.9, .5][i % 8] + 'deg'); sh.append(d); });
  root.append(nook);
  CL.rest(R, root); R.append(root);
};
