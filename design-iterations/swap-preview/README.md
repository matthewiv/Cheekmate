# Swap preview: dresser and category tabs, swapped between Trip and Closet

**Status: approved and integrated into production** (`tools/integrate.py`; revert with git, tag `checkpoint/pre-swap-integration`). `tools/build.py` and the preview app are a snapshot from before integration. Further polish is expected.

## What changes (presentation and navigation only)
**Trip page**
- The dresser (oak carcass, drawers, plinth, floor) is removed. Its drawers become the Closet's icon-only tab rail joined to the coloured category band: Buy or prep, To pack, one tab per kit group (Toiletries, Tech, Kids...), Pack last, Packed, Buy for next time (review phase: Items, Buy for next time).
- Each tab shows that list's own rows. Rows, packing, quantity and options, Add an item, Copy shopping list, traveller filter and categories are the app's own nodes, unchanged. *To pack* keeps the kit groups as labelled lists; a kit tab shows just that kit.
- Pip, the cage, the Pinboard (trip note, progress holes, traveller tabs, weather note) and Heading out are unchanged. The Pinboard keeps its oak frame, now closed off with a small foot, and the tab surface sits below it. The rail pins under the header while the list scrolls, as in the Closet.

**Closet page**
- The day-pack Cubby is unchanged. Below it the category tabs are replaced by the dresser (production light-oak carcass, ivory fronts, brass pulls, the `DRM` drawer motion and the `FOLEY` drawer sounds).
- One drawer per group (plus To buy when something is flagged). Opening a drawer shows its belongings in the Open collection illustrated grid (tiles, chips, To-buy tag, Add tile). Several drawers can be open at once; the open set survives re-renders.
- The tools (search, choose several, sort, all groups, add) live in the dresser's framed top compartment. Search filters inside the drawers and opens the ones with matches. Choose several works across drawers (the "All" button acts on the open drawers). Item panel, toggles, rename, move, delete with undo, Add a belonging, the groups sheet and the day-pack editor are the same code as the approved Closet.

## Things to approve (judgement calls, all in `shared/swap.src.css` / `trip.js`)
1. Trip tab colours for non-kit tabs: Buy or prep amber, To pack teal, Pack last coral, Packed green, Buy for next time grey. Kit tabs use each group's Closet colour and icon.
2. The Trip tab rail pins under the header (as the Closet's did). Easy to turn off.
3. *To buy* is the first drawer on the Closet (it was the second tab) because it is a filter, not a group.
4. The Closet has no "All" view any more; search is the way to scan everything.
5. Empty groups still appear when chosen from the "All groups" sheet.

## Pre-existing, not touched
The review-phase list rows (After the trip) already render with a cramped layout in production (name hidden, "Used" cut off). The swap shows the same rows unchanged.

## Files
- `tools/build.py` generates `app/index.html` from production `index.html` (read only) plus `shared/swap.css`. Run `python3 design-iterations/swap-preview/tools/build.py`.
- `shared/trip.js` Trip tab layer. `shared/closet.js` Closet dresser (derived from `closet-final/shared/inventory.js`). `shared/swap.src.css` the preview rules; `swap.css` is generated (production dresser CSS re-scoped to the Closet + the rules).
- `live.html` side-by-side live page (today vs proposal). `shots/` review screenshots (390x844 at 2x).
- `tools/check-flows.js`, `tools/check-axe.js`, `tools/shots.js`, `tools/webp.py`.
- Open the preview: serve the repo root (`python3 -m http.server 8765`) then `design-iterations/swap-preview/app/index.html#trip` or `#closet` (`?inv=default|large|fresh`, `?theme=dark`).

## Integrating (after approval)
Replace the dresser half of the `dresserTrip` block with the code build.py injects, add `trip.js` and `closet.js` to `index.html`, move `swap.src.css` into `skin.css`, rebuild `burrow.css`, update `tests/test_app.py` selectors, bump the `sw.js` cache.

## Checks run
`tools/check-flows.js`: 34 flow checks pass (Trip tabs, packing from a tab, Add an item, Pinboard filter, row menu; Closet drawers animated and reduced-motion, panel, toggles, move, delete and undo, search, choose several, groups sheet, add, day-pack editor). `tools/check-axe.js`: no violations (Trip 4 states, Closet 5 states, light and dark).
