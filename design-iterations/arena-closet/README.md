# Closet concepts: Wardrobe, Cubby, Packing Nook

Three versions of the Closet tab as a place in Pip's world. **None is integrated into the app.** They need your pick before any production work.

Open `index.html` in this folder for the gallery, or a live concept at `<id>/index.html?demo=half&theme=light|dark` (serve the repo root with `python3 -m http.server`).

## What every concept keeps
- All Closet functions: day packs (tap to edit, add a new pack), To buy list with Bought buttons, add item, Collapse all, every category with its items and kits.
- Day packs at the top of the screen, as prominent as today.
- The approved teal, cream and gold palette, Nunito and Nunito Sans, the 8 type sizes, light and dark.
- No changes to the production `index.html`. Each concept page is generated from it.

## The shared day-pack object
Every concept uses the same bag (`shared/closet-base.src.css`, `.cl-bag`): a canvas body, a flap with a stitched edge, a hanging loop, side straps, the pack's icon as a sewn patch, and the pack's name on a paper tag. The pack colour you choose is the canvas colour. In the two hanging concepts a tap gives a short swing from the hanging point. The "new pack" bag is an empty outline in the same shape.

## Concepts
| | Wardrobe | Cubby | Packing Nook |
|---|---|---|---|
| Day packs | hang from a brass rail | hang on a peg rail | sit on a cushioned bench |
| To buy | paper pinned inside the door | clipboard | pinned note |
| Categories | drawers (same carpentry as the Trip dresser) | canvas bins, two columns | lidded kraft boxes on shelves |
| Foley family | `drawer` (placeholder synth) | `bin` (silent) | `box` (silent) |

Honest weaknesses are listed on the gallery page. The two that matter most:
- **Cubby**: an opened bin takes the full width and the grid reflows instantly. It needs a FLIP animation before it could ship.
- **Nook**: the window light is a CSS placeholder; it needs painted art.

## Files
- `tools/build.py`: builds each `<id>/index.html` and `concept.css` from the production `index.html`, `shared/`, and each `concept.src.css` / `concept.js`. Run `python3 design-iterations/arena-closet/tools/build.py` from the repo root.
- `shared/closet-base.js`: `CL.split()` sorts the app's own Closet nodes into parts (packs, to buy, add form, categories, kits); concepts only re-arrange them.
- `<id>/concept.js`, `<id>/concept.src.css`: one concept each (`@@` expands to the Closet scope, `tex()` to procedural texture placeholders).
- `shots/`: 18 WebP shots (390x844, reduced motion, demo trip half packed).

## Art and sound these would need
- Painted furniture fronts and textures (wardrobe doors and crown, cubby unit, bench and window) from Higgsfield, replacing the `tex()` placeholders. Same rules as `../arena-trip/MATERIALS-FOR-ART.md`: the furniture is background art, independent of Pip and of any text.
- A painted bag set (body, flap, strap, patch) per pack colour, or a neutral bag tinted in code.
- Recorded Foley for the `bin` and `box` families and the bag swing (see `../craft-pass/FOLEY-SPEC.md`).
