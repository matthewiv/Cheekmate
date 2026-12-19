/* Closet concept: The Cubby. A mudroom wall.
   A Shaker peg rail with the day packs hung on pegs (the pegs travel with the bags when the row scrolls); a clipboard with the shopping list;
   a painted cubby unit where each category is a canvas bin with a brass label holder. A bin pulls out to full width to show what's in it. */
window.CL_COMPOSE = (R, P) => {
  if (!P.packs) return;
  const root = CL.el('<div class="clz cl-cubby dr-craft"></div>');
  if (P.head) root.append(P.head);
  P.packs.classList.add('cb-pegs'); if (P.pkrow) P.pkrow.classList.add('cl-hang'); CL.bags(P.pkrow); root.append(P.packs);
  if (P.tobuy){ const board = CL.el('<div class="cb-clip"><span class="cb-clamp" aria-hidden="true"></span></div>'); P.tobuy.classList.add('cl-paper', 'cl-list'); board.append(P.tobuy); root.append(board); }
  const unit = CL.el('<section class="cb-unit" aria-label="Cubbies"><div class="cb-top"></div><div class="cb-grid"></div><div class="cb-base" aria-hidden="true"></div></section>');
  const top = unit.querySelector('.cb-top'), grid = unit.querySelector('.cb-grid');
  if (P.add){ P.add.classList.add('cl-slide'); top.append(P.add); }
  if (P.foldP){ P.foldP.removeAttribute('style'); P.foldP.className = 'cl-foldall'; top.prepend(P.foldP); }
  P.kits.forEach(d => { CL.mover(d, 'bin', 'cl-bin'); grid.append(d); });
  root.append(unit);
  CL.rest(R, root); R.append(root);
};
