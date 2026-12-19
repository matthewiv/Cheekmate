# Foley spec: Pip's furniture

The sound engine (`FOLEY` in `index.html`, just after the `dresserTrip` block) is sample-first. Each cue plays one of several recorded takes, round-robin, with ±0.5 semitone and ±15% level variation so repeats never sound identical. Deep drawers play a little lower (`size` 0 to 1 lowers playback rate by up to 10%).

**Until recordings exist,** only the four drawer cues play a quiet synthesized placeholder: a few milliseconds of contact noise exciting two wood body resonances, and band-passed noise for the slide. They exist to prove timing and level, not to be the sound. Every other cue is wired and silent. Nothing else in the app was given an artificial sound.

The engine respects the app's sound setting (`pw:sound`), uses the ambient audio session where the browser offers it (so the silent switch wins), and schedules each sound on the audio clock at the exact contact frame of the animation.

## Cues

| Cue | Wired | Trigger and sync point | Material and action | Length | Peak target |
|---|---|---|---|---|---|
| `drawer-open` | Yes, placeholder | Tap a closed drawer. Starts on the first frame of travel. | Painted wooden drawer sliding out on wood runners; a faint shuffle of soft contents. No squeal. | 200 to 300 ms (travel is 240 to 420 ms, longer for deeper drawers) | −30 dBFS |
| `drawer-stop` | Yes, placeholder | 80% through the opening travel, the frame where the drawer reaches its stop and settles 3px. | A soft wood bump against the stop; the contents settle. | 40 to 80 ms | −34 dBFS |
| `drawer-slide-in` | Yes, placeholder | Tap an open drawer. First frame of the shut travel (accelerating, 170 to 300 ms). | The same runners, pushed: shorter and slightly brighter than the open slide. | 130 to 200 ms | −31 dBFS |
| `drawer-shut` | Yes, placeholder | The last frame of the shut travel, when the front seats in the case (the front dips 1px; Android also gets a 6 ms haptic). | A firm, low, satisfying thock of a front landing in a face frame. One contact, no rattle, no slam. | 60 to 120 ms | −24 dBFS (the loudest cue; Pip's squeak peaks near −21) |
| `tab-paper` | Yes, silent | Tap a traveller tab on the pinboard. | A card-stock tab being flicked; the faintest pin tick. | 40 to 80 ms | −36 dBFS |
| `item-in` | Yes, silent | Tap the circle to pack an item (it plays together with Pip's existing squeak). | The item dropping onto the drawer's felt liner: a soft, cloth-muffled pat. Vary by nothing; keep it neutral so it never fights the squeak. | 50 to 100 ms | −34 dBFS |
| `item-out` | Yes, silent | Tap a packed item's circle to unpack it. | The same item lifted off felt: a light brush. | 50 to 100 ms | −36 dBFS |

## Recommended next cues (not wired; sync points named)
| Cue | Sync point | Material |
|---|---|---|
| `sheet-open` / `sheet-close` | Sheet starts to rise / reaches the bottom | Heavy paper or card sliding on wood |
| `cage-fold` / `cage-unfold` | Scroll crosses the collapse threshold | Bedding rustle only; never a metal sound for the cage |
| `pack-pick` | Day pack tile press | Canvas bag lifted, buckle tick |
| `closet-door` | Closet concept door or curtain opens | Wardrobe hinge, soft, no creak |
| `nav-step` | Tab switch, at Pip's hop landing | Leave silent unless a test shows it adds something; Pip already moves |

## Menu cues (menu craft preview; silent until recorded)
| Cue | Sync point | Material and action | Length | Peak target |
|---|---|---|---|---|
| `sheet-open` | A sheet starts to rise (380 ms travel) | A sheet of heavy card sliding out over a wooden lip | 200 to 320 ms | −34 dBFS |
| `sheet-close` | A sheet starts to go back (240 ms) | The same card pushed back, shorter, a soft stop at the end | 150 to 220 ms | −36 dBFS |
| `confirm-open` | A confirmation card appears | A single card set down on paper | 60 to 120 ms | −36 dBFS |
| `swatch-pick` | A new pack colour is chosen; the bag starts to swing | Canvas bag creak on a wooden peg, faint buckle tick | 300 to 600 ms | −34 dBFS |
| `pack-pick` | A new pack icon is chosen; the patch re-stitches | Two quick soft stitches or a fabric tap | 80 to 160 ms | −38 dBFS |

## Closet concept families (only if a concept is approved)
The drawer controller picks its cue family from `data-foley` on the drawer (`drawer` by default), so each Closet concept reuses the same four sync points with its own material. These are silent until samples exist; no synth placeholders were made for them.

| Family | Concept | `-open` / `-stop` / `-slide-in` / `-shut` |
|---|---|---|
| `bin-*` | The Cubby | Canvas bin pulled from a painted cubby: cloth drag, soft cuff flop / a muffled pat / a shorter drag / a soft canvas thump |
| `box-*` | The Packing Nook | Kraft box lid lifted: card scuff, lid rising / light card tap / lid lowering / a papery, hollow pat as the lid seats |
| `bag-swing` | Wardrobe, Cubby | One cue on a day-pack tap: canvas creak and a faint buckle tick from the hanging point |

## Recording and delivery
- Record a real painted softwood dresser (pine or poplar) with wooden runners. Close mic plus a small room; no reverb added.
- 3 to 5 takes per cue. 48 kHz / 24-bit masters; deliver AAC `.m4a`, mono, 44.1 kHz, about 96 kbps, true peak at or below −1 dBTP, levels matched to the targets above.
- **Contact cues (`drawer-stop`, `drawer-shut`, `item-in`) must start with the transient within the first 5 ms of the file.** The engine schedules the file start on the contact frame, so any pre-roll makes the sound late.
- Slides start at the first audible friction and fade out naturally; trim tails below −60 dBFS.
- File names: `media/sfx-<cue>-<take>.m4a`, flat in `media/` (the Pages deploy copies `media/*` without subfolders). Then list them in `FOLEY.files`, for example `'drawer-shut': ['media/sfx-drawer-shut-1.m4a', 'media/sfx-drawer-shut-2.m4a', 'media/sfx-drawer-shut-3.m4a']`.
- Keep each file under about 30 KB. Files load lazily on first use, so they are not in the service worker's precache list; add them there if they must work offline on the very first open.
