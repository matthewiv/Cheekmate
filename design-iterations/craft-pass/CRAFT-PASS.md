# Craft pass: Dresser, Closet, motion and sound

Brief: hold the Trip screen dresser and the Closet to the standard of professionally art-directed cozy games (Animal Crossing: New Horizons for furniture and materials, Unpacking for purposeful objects and material sound, Monument Valley for structure and restraint, Good Pizza, Great Pizza for interfaces that are part of the world). Keep Pipsqueak's palette, type, Pip, the cage and every function.

**About the references.** The four official sites could not be opened from this build environment (the network refuses those hosts), so nothing here is based on inspecting their pages, screenshots or footage during this pass. The principles below come from general knowledge of how those games are built. Where a judgement would need the real footage (exact drawer timing, Foley character), it is written as a requirement for the production phase instead.

## 1. Critique of the build as it was (before this pass)

Screenshots: `shots/before-*.png` (light and dark, 390x844 at 2x). Judged on the rendered app, not the CSS.

### The dresser does not read as furniture
1. **No silhouette.** The case paint (`#14626c`) and the page teal (`#13656d`) are the same value. The dresser has no edge against the wall; it *is* the page. Remove the text and the drawers and nothing says "a piece of furniture stands here". This is the root problem; decoration cannot fix it.
2. **Drawers float like cards.** Each front has its own rounded corners, a 2px outline and a drop shadow, and sits 14px from the next on open case texture. Real fronts sit flush in openings in a face frame, separated by rails, with a thin dark reveal. As built it is a stack of cards on a textured background, which is exactly what the brief says it must not be.
3. **No case sides.** The stiles are an 8px gradient at the page edge. There is no case corner, no joint between a side and a rail, nothing for the feet to continue from.
4. **The shaker panel reads as a text field.** A 1px outlined, rounded inset box around the title, ending 80px from the right, with the pull outside it on the bare frame. It looks like an input with a button beside it.
5. **The pull looks like a bone.** Two brass circles overlapped by an 11px bar: no backplates, no standoff, so it reads as a dumbbell icon pasted on, not hardware screwed into wood.
6. **Open drawers have no box.** The tray is a flat sand rectangle with large blotchy mottling (reads as stains), two flat teal strips for walls, and no back panel, no box sides, no joinery. Opening moves the front *down* 3px, when a drawer front comes *toward* you.
7. **Grain ignores construction.** The same horizontal streak texture runs over every member, including the vertical sides. Wood grain follows the length of each part; that is how you tell a stile from a rail.
8. **"Add an item" is a white UI field** floating between drawers, the most "app" object in the furniture.
9. **The base does not stand.** The feet sit 26px in from the edges (not under the corners) and taper symmetrically like table legs; the skirt is a dark band; nothing between the feet; contact shadows are not under the feet.

### Motion
10. The tray squashes (`scaleY(.94)`), which distorts the text, and fades in and out with opacity. Wood does not fade. Closing removes the tray in one frame, so everything below jumps up by the tray's height: an abrupt layout change on every close.
11. Every open tray re-plays its drop-in when the page first renders, so a reload looks like all drawers opening at once.

### Sound
12. Drawers are silent. The only sound in the app is Pip's synthesized squeak. The hero object of the screen has no material voice.

### Closet
13. The Closet is a list of white rounded rows with chevrons on the page teal, plus a dark panel of day-pack tiles. It is a settings-style list with the palette applied, not a place in Pip's world. The day packs, the one thing users customise, are icon tiles, not bags.

## 2. Construction rules adopted (one dimensional logic)
- One light, upper left. Shadows fall down and right and are teal-tinted, never grey.
- Case: inset 6px from the screen edges so the wall shows at both sides. Top slab and base moulding both overhang the case by those same 6px.
- Stiles 10px (screen x 6 to 16 and 374 to 384), vertical grain. Rails 14px between openings, horizontal grain. A joint line where stile meets rail.
- Drawer fronts keep their 358px width and 68px height (no content moves). Corners 3px, not card-round. A 1.5px dark reveal around each front, deeper at the bottom, and the rail's lit lip beneath it.
- Fronts: one recessed shaker panel inset 8px on every side; the pull is mounted on it.
- Pulls: brass bar on two flat rosettes, bar 7px thick, its shadow offset down-right to show standoff.
- Drawer boxes: natural pale wood sides 7px and a back panel, unpainted as on real painted furniture, with dovetails where the side meets the front.
- Base: moulding, an apron with a shallow arch, square legs under the case corners tapering on the inside faces only, contact shadows under each foot.
