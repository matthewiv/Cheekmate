# Materials that should become custom (Higgsfield) artwork

The three art-direction variations are CSS, SVG and existing assets only (`feTurbulence` texture tiles, gradients, shadows). That is enough to judge direction, but a few surfaces will look better as painted or photographed material tiles in production. Nothing here has been generated; this is the brief for later.

| Surface | A Handcrafted | B Illustrated | C Modern | What custom art would add | Format |
|---|---|---|---|---|---|
| Case wood (sides, top, rail, skirt) | Painted teal wood with grain | Mottled painted wood | Matte teal, minimal grain | Real grain direction and knots with no tile repeat. **Highest value.** | Seamless 1024 px tile, plus a 390x80 top-surface strip with a lit front edge |
| Cage-to-top contact | Radial shade | Soft cast shade | Linear shade | A painted contact shadow shaped to the cage's bottom edge | 390x120 PNG with alpha, behind the board only (the cage art stays untouched) |
| Pin-panel backing | Beadboard | Stitched felt | Dot-grid linen | Woven fabric or felt with real fibre, stitched border | Seamless 512 px tile, plus a 4-slice stitched frame |
| Paper (notes, tray liners) | Cream fibre paper | Thick soft paper | Card stock | Fibre, deckle edge, curl and dog-ear | Seamless tile, plus 2 to 3 note edge sprites |
| Drawer fronts | Raised shaker panel | Puffy plate | Flat slab | Hand-painted highlights on the raised panel | 9-slice front, 3 states (closed, open, pressed) |
| Hardware | Brass bar on posts | Round gold knob | Slim brass bar | Real specular brass, matched to the pin heads | SVG or PNG, about 3x |
| Pushpins | Brass dome | Glossy round | Matte brass | Painted pin heads in one family | 3 colours, with and without a cast shadow |
| Feet and floor | Tapered square | Bun | Slim angled | Feet with an integrated floor shadow | 2 sprites, plus a 390x130 floor-fade strip |
| Tray interiors | Felt-lined sand | Felt | Card-stock liner | An inner-wall bevel and a convincing recess | 9-slice, plus a top-inner-shadow strip |

Constraints for every asset:
- Light comes from the upper left.
- Shadows are teal-tinted (`11 58 64`), never neutral grey.
- Keep the palette to the existing `--bw-*` tokens.
- Produce light and dark variants, or keep the art neutral enough for a CSS tint.
- Never touch the cage and character layers.
- Keep tiles under about 80 KB each so the page stays light.
