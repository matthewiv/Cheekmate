# Hamster-wheel navigation: five concepts

**Concept D was chosen and is integrated in production** (with the whole-bay highlight added after review). `tools/integrate.py` copies `shared/nav.css` + `d-wheel/concept.css` into `skin.css` and a D-only `shared/nav.js` into `index.html`, between `wheel navigation` markers; `--remove` reverts. The other concepts remain previews. `app.html` strips the production copy, so `?nw=base` shows the previous bar for comparison.

- Gallery: `index.html` (live bars you can tap, light and dark, every rendering, the evaluation).
- Live app with any concept: `app.html?nw=a|b|c|d|e` (`?nw=base` is the current bar), plus `&demo=half` and `&theme=light|dark`. Generated from the production `index.html` by `tools/build.py`; storage is namespaced, so the real app's data is never touched.
- Isolated bar: `bar.html?nw=...&theme=...`.
- Code: `shared/nav.js` (icons, decoration layer, geometry), `shared/nav.css` (what all concepts share), one `concept.css` per concept. Everything is scoped to `html.nw-<id>`, and the app's own tab logic (buttons, `data-view`, `aria-current`) is untouched.

## 1. Reference analysis (Pocket Camp curved menu)

Source: the Pocket Camp pages of the user-provided reference PDF (bars in 01.01, 02.01 to 02.05 and 05.03 to 05.04). The source restricts AI asset generation and ML use, so no reference pixels are reproduced here. What follows is a written analysis, and the concepts borrow principles, not shapes.

| Aspect | What the reference does | What Pipsqueak takes from it |
|---|---|---|
| Silhouette and curvature | A flat sage-teal band, flush with the bottom of the screen, whose top edge is three soft convex humps. The middle hump is taller and wider, so the main destination sits on a small hill. Shallow valleys between humps. A thin darker line separates the bar from the home-indicator strip. | The silhouette carries the identity. A curve needs a reason, and here the reason is the wheel. |
| Icon placement | One icon per hump, centred, label underneath. The main icon is larger and illustrated (a map with tiny trees around it). | The icon sits above the label, always in the same place. One object-like detail is allowed, but not three. |
| Selected and unselected | Mostly contextual: in sub-screens the left slot becomes "Close" in a darker teal tab with a quarter-circle shoulder rising out of the bar. Unavailable items fade to translucent white. In one view the active item sits in a darker rounded pill. | The state is carried by shape (a raised or darker form), not by colour alone. |
| Typography | Small, bold, rounded labels, one size, white on teal. | Nunito 800 at 13px, one size, a heavier weight for the current tab. |
| Spacing and proportion | Three destinations spread across the full width. The bar is about a tenth of the screen. Icons are about 1.5x the label cap height. | Three equal targets of about 122x56px, with the bar at 72 to 78px plus the safe area. |
| Relationship to content | Same family as the menu panels (teal frame, cream content). The hump overlaps the game world slightly. | The bar may rise a few px into the content (the app already pads 150px), but it never takes layout space. |
| Visual simplicity | One colour, white glyphs. The only ornament is dotted vertical dividers. | One colour family plus one accent (gold). Rhythm details (dots, ribs, rungs) stay quiet. |
| Game personality | The scalloped edge and the illustrated centre icon make it feel like ground and a place, not a toolbar. | The wheel should make the bar feel like a part of Pip's world that you operate. |

## 2. The five concepts

All five use one new icon set: a suitcase on two little wheels, a T-shirt, and a clock with a return arrow. Each is drawn on a 24-unit grid with a 2-unit rounded stroke. **Idle icons are outlines and the current icon is the same silhouette filled**, so the state never relies on colour alone. Every concept adds a second, wheel-derived marker on top of that. Labels never move, and targets never move or resize.

### A. The Wheel Rim
- **Wheel idea:** the bar *is* a piece of rim. It's a cream slab whose top edge is a true circular arc (12px rise), with a teal rim band and a cream bead line, and its ends are cut on radial lines so it reads as part of a circle rather than a rounded rectangle.
- **Selection:** a small gold capsule rides *in* the rim band above the current tab, and the icon fills in deep teal.
- **Motion:** the capsule travels along the arc. Its height and tilt are computed from the same circle, so it follows the rim exactly. 420ms, with a settle.
- Bar height 74px (+12px arc above it).

### B. The Running Track
- **Wheel idea:** the inside of the wheel. It's a deep-teal bar with a gently concave top edge (the running surface seen from inside) and a lit lip, plus one recessed track with tread ribs running under all three destinations.
- **Selection:** a gold tread plate on the track, with the icon filled brown on gold.
- **Motion:** the plate slides and the ribs travel exactly the same distance with it, so the selection rides the wheel's surface.
- Bar height 78px.

### C. The Spoke
- **Wheel idea:** the bar is the top of a wheel whose axle sits 300px below it. The dividers are dotted spokes on that axle, so they lean outward, and the current tab is the segment between two spokes.
- **Selection:** a gold-edged wedge (tinted segment), with the icon filled.
- **Motion:** the wedge rotates about the hidden axle to the next segment. It's real rotational movement, and nothing else moves.
- Bar height 72px.

### D. The Illustrated Wheel
- **Wheel idea:** the lower part of Pip's own wheel, in the cage art's colours. The top edge is the coral rim with pale-gold rungs (16px rise), the dividers are two splayed stand legs, and a brass bolt sits where each leg meets the rim.
- **Selection:** the current tab's whole bay (from the rim's inner rail to the bottom, leg to leg) fills warm gold, the rungs above it light up, and the icon fills coral. (Added after review: you asked for the full section to highlight.)
- **Motion:** switching tabs turns the wheel. The rungs roll by exactly the distance the light travels while the new bay fades in (260ms).
- Bar height 76px (+16px rim above it). The drawing is procedural CSS for now, and final art would come from Higgsfield.

### E. The Signature Curve
- **Wheel idea:** the wheel reduced to one shape. It's a deep-teal bar with a perfect circle rising out of it under the current tab. A hairline of negative space (the bar is cut by a slightly larger circle) separates wheel from bar, and a single gold dot on the rim is the only detail.
- **Selection:** the wheel itself, with the icon filled gold and lifted 12px into it.
- **Motion:** the wheel rolls: it slides and turns by distance divided by radius, so the dot shows the roll. The cut in the bar moves with it.
- Bar height 74px (wheel rises 9px above it).

**All concepts:** a press scales the icon to 0.88 (110ms) and never moves the target. Motion runs on CSS transitions of registered custom properties, so it never blocks a tap: a second tap retargets mid-flight. Reduced motion jumps to the end state. Safe area: the bar pads by `env(safe-area-inset-bottom)`, and every silhouette runs to the screen edge. Light and dark are both supported via `light-dark()`. Label and icon contrast is 5.0:1 or better in every state and theme (D's current label in light mode is the lowest, at 5.0:1).

## 3. Evaluation (1 to 5, my judgement, not user-tested)

| | A Rim | B Track | C Spoke | D Illustrated | E Signature |
|---|---|---|---|---|---|
| Brand originality | 3 | 4 | 4 | 5 | 4 |
| Strength of wheel metaphor | 3 | 4 | 3 | 5 | 4 |
| Visual craftsmanship | 4 | 4 | 3 | 3 | 4 |
| Simplicity | 5 | 3 | 4 | 2 | 5 |
| Usability | 5 | 5 | 4 | 4 | 5 |
| Cohesion with Trip and Closet | 4 | 3 | 3 | 4 | 4 |
| Motion potential | 4 | 5 | 4 | 4 | 5 |
| Implementation practicality | 5 | 4 | 3 | 3 | 5 |

Honest weaknesses:
- **A** is the most refined, but the wheel is subtle. Without the explanation it reads as an elegant curved bar.
- **B** has the best motion, but the deep bar and ribs add visual weight under content that is already busy (the dresser).
- **C** is the most conceptual. On the outer tabs the wedge edges come close to the labels, and the metaphor needs explaining. It also relies on conic masks with `mask-composite`.
- **D** is the most unmistakably Pipsqueak, because it ties straight to the cage wheel. It's also the busiest, its coral rim competes with the content above it, and it really needs final art.
- **E** lifts the current icon 12px. That's a small icon movement (labels stay put), so flag it against "keep icons stable".

## 4. Recommendation

**E, the Signature Curve.** It's the only one that would still read as Pipsqueak's navigation on its own, as a circle rising out of a bar with one gold dot. It's also the simplest of the five, and its motion (a wheel that genuinely rolls) explains the metaphor without any decoration. It's cheap to build and keeps every target and label fixed. If you'd rather have more of Pip's world in the bar, D is the expressive alternative, but it would need Higgsfield art and a lighter rim to sit quietly under the dresser.

The final choice is yours. Nothing has been integrated.

## 5. What integration would touch (after approval)

The concept CSS moves into `skin.css` (then `build-burrow.sh`) and `nav.js` into `index.html`, with no change to the tab logic. Tests that read the tab bar would need a check, and `pages.yml` would need no new files.
