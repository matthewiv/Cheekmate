> **Superseded in part.** This file was written for the first integration attempt (tag `checkpoint/burrow-integration-attempt-1`). The layout work was redone from the approved V2 prototype; see REBUILD-FROM-V2.md. The functional inventory below still holds.

# Functional preservation audit: production vs. Variation 2 (Character first)

Production (`index.html` at `main` 338a54c) is the functional source of truth.
Variation 2 (`design-iterations/burrow-refined/v2-character/`) is the visual source of truth.
The prototype runs on a simplified demo engine (`design-iterations/shared/core.js`), so it
dropped or simplified many production behaviours. The integration **re-skins production**:
its markup, logic and data are kept, and V2's look is applied over the top. No prototype logic
replaces production logic.

Checkpoint: production is tagged locally as `checkpoint/pre-burrow-integration` (= `main` 338a54c).
It is also always restorable with `git checkout 338a54c -- index.html sw.js`.

## A. Removed or simplified in V2. All of these are kept, using production's behaviour

| # | Production behaviour | What V2 did | Integration |
|---|---|---|---|
| 1 | **Pip's rig:** 14 layers, 13 faces, idle loop (curious, look, paw, stretch, sniff, drink at the water, run on the wheel), blinks, doze/nap with z's | A 3.4 s bob plus one-shot poses | Kept as is |
| 2 | **Wave toward the user:** `pipArrive` → `PIDLE.wave` with the `pip-s-wave` sprite | A static wave pose on Hello only | Kept |
| 3 | **Tilt walk:** `PTILT` with gamma, facing, lean, hops and the parallax wall/wheel, plus the Settings › Tilt toggle and iOS permission | Removed | Kept. Walking is horizontal (`--pl` 40–63 %), so the boundaries still fit the new framing; verified walking to the wheel and to the water bottle |
| 4 | **Taps:** excited, surprised, startled, shake; 5 quick taps → huff; squeak sounds (`squeak`, pitch rises with fill) | `poke` hop only, no sound | Kept |
| 5 | **Framing:** Pip's lower body is hidden behind the trip card (`.scenebar` margin −84 px, which also hid the cage floor) | Whole cage in view; Pip stands fully visible on the floor | **Per your direction:** the cage is framed as in V2 onboarding (whole 4:3 cage, bedding floor and bowl visible), and Pip is shifted down so his lower body tucks behind the teal sheet and card. Face and cheeks stay clear for walk, wave, idle and feed |
| 6 | **Day packs:** Closet › Day packs (create, rename, icon, colour, items), saved in `S.closet.packs`; packs picked per day trip; day checklist | Removed from Closet | Kept, and **promoted** to the top of Closet as a featured section (see B3) |
| 7 | **Closet editing:** add item, Pack last, One per night, One per person, Lives in your bag, Rename, Suggest for everyone, Delete, To buy list | Read-only kit cards | Kept |
| 8 | **Row interactions:** the ring packs; tapping the name opens options (qty stepper, who, remove); swipe to pack/undo/delete; long-press menu (`#ctx`) | Row tap packs; a "…" sheet | Production kept |
| 9 | **Header:** trip switcher (`#tpick`) with mini cheek meter, **+ New trip**, Settings | The trip switcher sheet holds New trip | Production kept |
| 10 | **Hero card:** share, edit, from → to line, weather line, fields, progress, Heading out / Review / phase toggle, "Remind me the night before" | Summary card plus a cheek meter | Production content kept, restyled |
| 11 | **Trip types:** flight, road, train, cruise, camp, park, day; people filter; kid mode; Buy or prep; weather picks; Pack all | Partial | Kept |
| 12 | **Heading out (`#leave`):** synopsis tiles, by-person, wallet pass, gate checklist; checklist overlay (`#ckl`) | A simplified suitcase stage | Kept, restyled |
| 13 | **Review / History:** verdicts per person, unused count, Finish trip, past-trip cards | Simplified | Kept |
| 14 | **Onboarding:** welcome video, then where / when / type / who / review steps | Rebuilt with wall props | Production flow kept, restyled. Props not added (would be a new feature) |
| 15 | **Settings / Appearance:** name, household, **Light / Dark / Auto**, sound, tilt, backup / restore / older copies / Start over; storage-failure bar | No dark mode; minimal settings | Kept. **Dark mode gets a deep-teal Burrow palette** (see B2) |
| 16 | **Persistence:** localStorage merge, two-window safety, `sfail`, service worker offline | n/a | Untouched |

## B. Changed visually: decisions I made (flagged; reversible)

1. **Trip-type colour washes.** Production tints the hero and progress per trip type (flight blue,
   road persimmon…). V2 uses one teal and gold palette. *Applied: Burrow palette everywhere.
   The trip type still shows through its icon and label.*
2. **Dark mode.** V2 has none. *Applied: a deep-teal variant of the same tokens. It is not a new
   direction.*
3. **Day packs prominence.** *Applied: Day packs moved above "Add an item", with a heading,
   a short line, and larger seed-coloured tiles that use the existing `pkopen`/`pknew` actions.
   The pack editor dialog is unchanged.*
4. **Fonts.** Production embeds Figtree and Fraunces and then overrides body copy with the system font.
   *Applied: Nunito for headings and Nunito Sans for body, from Google Fonts, with a system-font
   fallback offline. The old woff2 files stay in `media/`.*

## C. Added from V2 (approved signature behaviour, character layer only)

1. **Packing feeds Pip.** On every pack, a seed is tossed from the tapped row into Pip's mouth
   (340 ms), Pip gulps (360 ms), and his cheeks pop (260 ms). Cheek size now tracks the pack
   fraction (`--ch = 1 + 0.42·p`) and persists across renders because the rig element is reused.
   This sits in a separate `pip-feed` block that only *reads* trip state and is called next
   to the existing `packSq()` squeak. Gameplay code is unchanged.
2. When the cage is scrolled off-screen, the toss is skipped and the existing header mini cheek
   meter (`#tpick .tp-ham`) carries the feedback, as before.

## D. Conflicts that need your approval

None of these is applied; production behaviour stays until you say otherwise.

- **D1. Row tap.** V2 packs on a tap anywhere on the row; production packs on the ring and opens
  options on the name. *Kept production.* Switching is a one-line change if you want V2's behaviour.
- **D2. New trip.** V2 moved it into the trip switcher sheet. *Kept production's **+** button.*
  The sheet already has a New trip row too.
- **D3. Wall props and onboarding storytelling** (postcard, calendar, luggage tag, bunting, the
  cheek-lesson demo). They are new features, not in production. *Not added.*
- **D4. Pip "speaking" toasts** (white toast with his face). Production toasts double as Undo
  bars. *Restyled to the V2 white speech look while keeping the Undo/alt buttons.*
