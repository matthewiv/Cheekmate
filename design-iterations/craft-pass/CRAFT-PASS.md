# Craft pass: Dresser, Closet, motion and sound

Brief: hold the Trip screen dresser and the Closet to the standard of professionally art-directed cozy games (Animal Crossing: New Horizons for furniture and materials, Unpacking for purposeful objects and material sound, Monument Valley for structure and restraint, Good Pizza, Great Pizza for interfaces that are part of the world). Keep Pipsqueak's palette, type, Pip, the cage and every function.

**About the references.** The four official sites could not be opened from this build environment (the network refuses those hosts), so nothing here is based on inspecting their pages, screenshots or footage during this pass. The principles below come from general knowledge of how those games are built. Where a judgement would need the real footage (exact drawer timing, Foley character), it is written as a requirement for the production phase instead.

## 1. Critique of the build as it was (before this pass)

Screenshots: `shots/before-*.webp` (light and dark, 390x844 at 2x). Judged on the rendered app, not the CSS.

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

## 3. What this pass changed
All styling is in one reversible layer: the `.dr-craft` class on the board (`index.html`, `B.classList.add(..., 'dr-craft')`) scopes it, and `tools/build-craft.py` writes it from `dresser-craft.src.css` between the `craft-pass dresser layer` markers at the end of `design-iterations/integration/skin.css`. Remove the class and the approved Dresser & Pinboard returns unchanged.
- **Case and silhouette:** case paint one step deeper than the wall (light `#0f535a`, dark `#0e444d`) with 6px of wall showing at both sides, a lit edge on the left, a shadow on the right. Stiles and rails with their own grain direction and joint lines.
- **Fronts:** flush in their openings, 3px corners, dark reveal and lit rail lip, a recessed shaker panel, a brass bar pull on rosettes with a standoff shadow. Front sizes and content positions did not change.
- **Open drawers:** a natural-wood box (sides, back panel, dovetails, fibre liner) so an open drawer has depth. Tray bottom padding is 5px larger, to show the box bottom.
- **Base:** moulding, an arched apron, square legs under the case corners tapered on the inside faces, contact shadows on the floor.
- **Motion (`DRM` in `index.html`):** drawers animate their real height with the Web Animations API. Opening eases out, overshoots 3px and settles (240 to 420 ms by depth); closing accelerates and lands (about 70% of that), and the front dips 1px on landing with a 6 ms haptic on Android. Content below follows the drawer the whole way, so nothing jumps. Reduced motion toggles instantly. The app's own `::details-content` height transition is switched off for drawers only.
- **Sound (`FOLEY` in `index.html`):** sample-first cue engine (round robin, small pitch and level variation, scheduled on the audio clock at the drawer's contact frames, respects the app's sound setting). Only the four drawer cues have synthesized placeholders; every other cue is silent until recorded. See `FOLEY-SPEC.md`.

Screenshots after: `shots/after-*.webp`.

## 4. Review of the result (rendered app, light and dark)
What now works: remove the text and it is still a painted chest of drawers standing against a wall, with a case, openings, hardware and legs. Open drawers read as boxes pulled toward you. The drawer travel has weight, and closing no longer jumps.

What still falls short, without softening it:
1. **The textures are procedural.** The grain is noise, not wood: at full size it reads as "painted surface", but it has none of the hand-painted variation of a real illustrated prop. This is the biggest remaining gap and it is an art job, not a CSS job.
2. **The top of the dresser is the cage room's foreground card.** It supports the cage visually, but its rounded corners read as a card, not a top board. Changing it touches the cage composition and Pip's foreground (preservation list), so it is left alone and flagged.
3. **The pinboard compartment is a cabinet door that never opens.** It is consistent with the case, but nothing physical explains why the note and tabs are behind a frame. Acceptable; a painted cork back would help.
4. **The base apron barely separated from the wall** (the under-dresser shadow had the same value as the case paint). Fixed in the second pass.
5. **Placeholder Foley is recognisably synthetic** at close listening: the shut is a convincing low knock, the slides are filtered noise. They sit below Pip's squeak in level, but they are not the final voice; judge them only as timing guides.
6. **The writing slide ("Add an item")** is a cream slide in the case, better than the white field, but still the most UI-like object.

## 5. Second refinement pass
- Base: the apron is now 22px of case board with a shallower arch (it was 4px at its centre, so it read as a line), and the gap under the case is darker at the top and fades to the floor, so the board, the gap and the legs separate. Light and dark checked at 3x.
- Everything else from the review needs art or recordings, not more CSS, so it is listed below instead of layered on.
- Tests: `python3 tests/test_app.py`, 98 passed, 0 failed. No page errors in light or dark captures.

## 6. Needs professional art or recorded Foley
- **Painted dresser kit** (Higgsfield), to replace the `tex()` placeholders one for one: case/stile/rail paint with brush texture, a drawer front with shaker panel (stretchable middle), the brass pull, the natural-wood box sides with dovetails, the base with apron and legs. Same independence rules as `../arena-trip/MATERIALS-FOR-ART.md`: furniture is background art, never baked together with Pip, text or controls.
- **A top board** for the dresser, if you approve changing the cage room's foreground card shape (flagged, not done).
- **Recorded Foley** for every cue in `FOLEY-SPEC.md`; the four drawer placeholders are stand-ins only.

## 7. Material pass: from branded container to one piece of furniture
**Finding.** After the construction pass the dresser had the right shape but the wrong material story: a deep-teal case with ivory fronts read as a branded UI container, not an object. The case, the page wall and the app chrome were one hue, so nothing said "wood".

**Rule adopted.** Brand colour is for the interface (navigation, buttons, menus, selected states, felt on the pinboard, the wall). Environmental colour is for physical things (wood, paint, paper, brass, canvas). Teal stays as the room's painted wall and the app's chrome. It is no longer the furniture.

**The treatment (one, chosen, not explored):** a light-oak carcass with a painted-ivory front, which is a normal two-tone piece.
- **Case, top slab, moulding, apron, legs and pinboard frame:** light oak (`#c89a62`, lit `#e0b985`, shade `#8a6035`; dark mode walnut-oak `#6e4d2f`). Grain follows each board: vertical on the sides and stiles, horizontal on rails, top, moulding and apron.
- **Drawer fronts:** painted warm ivory (`#fbf0d9`; dark mode `#4d4234`), with a faint grain ghosting through, a recessed shaker panel and a lit lip. The state drawers (To buy, Packed, Buy for next time) are tints of the same ivory (butter, sage-ivory, parchment), never a different colour family; earlier they were teal in dark mode.
- **Drawer boxes:** pale maple, one step lighter than the oak, with dovetails. Brass hardware unchanged.
- **Light and shadow:** joints and reveals are warm brown, not teal-black. Shadows are a deep green-brown (`26 42 38`), so on the teal wall they read as shade, and on oak they stay warm. Contact shadows under the feet are unchanged.
- **Unchanged on purpose:** the cage room and the teal foreground card above the oak top (preservation list), the felt pinboard back, the page wall and floor, the tab bar and every control.

**The Cubby** follows the same philosophy in its own finish: a light-oak unit with cavities in dark walnut, a pale-maple peg rail and clipboard, cream canvas bins, brass label holders. Everything teal that was furniture is now wood. (The Wardrobe and Nook concepts keep their original teal for now; they are not selected.)

**Remaining weaknesses.**
1. The grain is procedural noise. It reads as oak at phone size, not as a painted illustration. This is the Higgsfield job (see `../arena-trip/MATERIALS-FOR-ART.md`; the oak, ivory front and maple tiles replace the `oakH`, `oakH2`, `frontGrain` and `grainVPale` tiles one for one).
2. The cage room's teal foreground card still sits directly above the oak top slab, so the two meet at a hard teal-to-oak join. Changing the card touches the cage composition, so it is left for your decision.
3. In dark mode the oak and the ivory fronts are close in value; the reveals and shadows carry the separation. Real art would separate them with paint sheen.
4. The pinboard's teal felt is a brand-coloured material inside an oak frame. It reads as dyed felt, which is believable, but cork would be more natural if you want the pinboard to lose the teal too.
5. The menu sheets keep their teal bands: they are interface, not furniture. They no longer match the dresser's paint, which was the stated reason for the colour. The note in `../menu-craft/MENU-CRAFT.md` is updated.

## 8. The cage sits on the dresser

The cage room's foreground edge (`#app .scenebar.v-room::after`, formerly a page-teal 22px curve that hides Pip's lower body) is repainted as the cage's own base: pale glass-and-plastic with a lit top edge and a thin dark seam where it meets the dresser top. No ledge or lip (a first oak-lip attempt was rejected). Scoped by `:has(+ .v-board.dr-craft)`; removing `.dr-craft` reverses it. The `.dr-top` slab is unchanged from the material pass.

Preservation flag: colour only. Box (22px, bottom -1px), z-index and pointer-events are unchanged, so Pip's lower body is hidden at the same line. Corner radius 22px to 0. Cage art, Pip and animations are untouched. Shots: `shots/cage-top-{light,dark}.webp`.

## 9. Simplified, Cubby-style trip dresser

Requested: fewer wood pieces and details, styled like the Closet's Cubby, with the trip information shown as a cut-out in the dresser.

- **Top:** one flat lit oak board (as the Cubby's top). The cage's soft shadow strip is gone.
- **Trip notes:** the picture-frame bevel, stitched felt edge, pins and tilt are gone. The note, traveller tabs and weather card sit straight in one dark opening (the Cubby's cavity colour).
- **Drawers:** each is a painted-ivory front set flush in the oak with only a hairline joint and a soft shadow (no surround; a first version with a dark opening ring was rejected). The open drawer is plain paper. Dropped: shaker panel, dovetails, box side strips, reveal rings, the rail under the notes.
- **Base:** one plain oak board; the arched apron and legs are removed.
- **Kept:** brass pulls, state tints, DRM drawer motion, FOLEY cues, all markup and JS.

Layout flags: the `.dr-rail` spacer is hidden; the gap between drawers is 5px (was 14px), so they stack like a real chest; the notes frame loses its 14px padding. Reverse by deleting this section in `dresser-craft.src.css` and rebuilding. Shots: `shots/simple-*.webp`.
