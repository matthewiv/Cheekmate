# Closet inventory: three variations (preview, not integrated)

The approved direction for the Closet: the Cubby holds the day packs, and below it a game-style inventory has category tabs and a grid of illustrated belongings. Inspired by how Animal Crossing: Pocket Camp organises its inventory, without reproducing it.

**Nothing here changes the production app.** Each variation page is generated from the production `index.html` and wraps its `closetHTML()`. Storage is namespaced per variation, so the real app's data is never read or written.

Open `index.html` in this folder (serve the repo root with `python3 -m http.server`). It has a live phone you can switch between A, B and C, light and dark, and three closet sizes, plus all 27 screens, the comparison and the drawing set.

`live.html` shows A, B and C side by side as three live phones. One set of controls changes all three at once: theme (switched live), closet size, and 12 screen states. Each phone also works on its own. The phones are driven by named `postMessage` commands that only the frame's parent can send (see the end of `shared/inventory.js`).

## Recommendation: C · Balanced
C shows six belongings above the fold, between A's 8 and B's 3. It has framed cream tiles, index tabs that open into a recessed well, and a cubby with a brass name plate. It reads as one piece of furniture continuing from the Cubby down into the inventory, which follows the Dresser's material rules without copying its drawers.

| | A · Compact | B · Collectible | C · Balanced |
|---|---|---|---|
| Grid | 4 columns, 80px tiles | 3 columns, 86px plates | 3 columns, 98×114 framed tiles |
| Belongings above the fold (33 total) | **8** | 3 | 6 |
| Page length | **1,830px** | 2,440px | 2,250px |
| Tabs | rail, 44px | picture tiles 76×84, count bubbles | index tabs into the well |
| Cubby bag | 52px, name only | 80px, hanging tag | 58px, brass plate |
| Craftsmanship / usability / accessibility / originality / practicality | 3.5 / 4.5 / 4 / 3 / 5 | 4 / 3 / 4.5 / 4.5 / 3.5 | **4.5 / 4.5 / 4.5 / 4.5 / 4** |

The scores are my judgement. The gallery page lists each variation's weaknesses.

## What is kept
- Day packs at the top, as prominent as today. They open the app's own editor (`#pkd`), which gains a stage showing the bag on its shelf, re-tinted live as you pick, plus labels for the patch and colour rows.
- Every item option (Pack last, One per night, One per person, Lives in your bag, Rename, Suggest for every trip, Delete). They are the app's own `data-act` buttons, so the app's handlers and undo toasts do the work. A tile opens the app's own "open item" state (`openId`); rename uses the app's own `#ren` field, and the panel comes back after a rename.
- To buy becomes a tab (shown only when something is to buy) with Copy list, and "Bought it" in the item panel.
- Add an item with its group, through the app's own `addcloset` form. The add sheet previews the drawing the item will get.
- Use history and "Skipped on …" in the item panel.

## New, or needs a decision
- **Move to another group** (one item, or several at once) is new. It writes the existing `kit` field; no data model change.
- **Select several**, with Move and Delete (with undo), is new.
- **Custom categories don't exist in the app.** Groups are the fixed 15 in `KITS`. The tabs show the groups that have something in them; "Groups" lists all 15, including empty ones, so an empty group can be opened and filled. Creating, renaming or reordering groups would change the data model, so it is not included.
- Expand all / Collapse all goes away; the tabs replace the folding sections.
- Tapping a belonging opens its panel. This answers the open "row tap opens options" question for the Closet only.

## Illustrations
`shared/illus.js` is an original set of 73 drawings: 62 objects and 11 group pictures. They share one construction: a 64-unit grid, a warm brown outline, light from the top left, natural object colours and a ground shadow. Names match by keyword. Anything unmatched gets its group's picture plus a small paper tag, so a custom belonging never shows the wrong object. These drawings are the style reference and a working placeholder. Final art comes from Higgsfield, as the project requires; the brief for that would be these 73 subjects in this construction. The cubby oak uses the craft pass's procedural grain until painted textures exist.

## Checks
- `tools/check-flows.js`: 20 real-tap checks per variation (tabs, open, toggle, rename, move + undo, delete + undo, Escape, add, bulk move, day-pack editor, arrow keys, search). All pass.
- `tools/check-axe.js`: axe-core WCAG 2 A/AA and best practice, colour contrast on, A/B/C × light/dark × 7 states. No violations.
- Every control is at least 44px. Tabs are a tablist with a tabpanel and arrow-key movement. Sheets are modal dialogs that take focus and close on Escape. Reduced motion removes the bounces.

## Files
- `tools/build.py`: writes `a/`, `b/`, `c/index.html` from the production `index.html` and `shared/inventory.css` from `inventory.src.css`. Run it from the repo root after any change.
- `shared/inventory.js`: the layer (`INV.wrap`). `shared/inventory.src.css`: shared structure, then one block per variation (`html[data-inv=a|b|c]`).
- `shared/seed.js`: scenarios `?inv=default|large|fresh`. Add `&theme=dark` for dark mode.
- `shared/illus.js`, `shared/illus.css`: the drawing set. `tools/sheet.html` shows every drawing.
- `tools/shots.js` + `tools/webp.py`: the 27 screens in `shots/`.

## To integrate the chosen variation (after approval)
Move the layer's markup into `closetHTML()` and its CSS into `skin.css`, keeping the shared rules and the chosen variation's block. Add the drawings to `media/` (or keep `illus.js` until the Higgsfield set exists), then rebuild `burrow.css`. The app's item actions need no change.
