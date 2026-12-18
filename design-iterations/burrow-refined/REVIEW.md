# The Burrow, refined: three variations

Exploration only; the production app is untouched. Open `index.html` in this folder to compare the three live prototypes side by side. Screenshots for every screen and state are in `screens/<variation>/` (390 × 844, 2×).

## What's shared (applies to all three)

| Area | Change from the original Burrow |
|---|---|
| **Collapsing room** | The room stays pinned at the top and shrinks as you scroll into a compact bar: mini Pip, trip switcher, meter. Pip stays visible, tappable and fed while scrolled. The art is cropped from the top, so the camera settles on Pip's floor. |
| **Item rows** | One white card per group with hairline dividers, instead of a separate card per item. Plain icon (no well), name in Nunito Sans, people and quantity on one meta line. Rows are 60 / 64 / 52 px (V1 / V2 / V3), down from 81. |
| **Unchecked box** | An empty 3D box with a `#5b8a8f` border and edge: **3.8 : 1** (was 1.6 : 1). Packed = gold with a brown tick (8.4 : 1). |
| **Type** | Seven sizes, **nothing under 13 px** (was 13 sizes, with 12.5 and 12.8 px). Nunito for headings, buttons and labels; Nunito Sans for item names, meta and body. Secondary text on teal is now `#e2f3f3`, 5.9 : 1 (was 4.9). |
| **Controls** | One tactile system: flat fill, solid edge, press moves down. Buttons 56 px; chips 52 px; icon buttons and ⋯ 44 × 44 (⋯ was 43). Radii on a 12 / 16 / 20 / 28 scale. |
| **Feeding (signature)** | Pack → the item is tossed into Pip's mouth (340 ms ease-in arc) → gulp squash and chew (360 ms, stepped) → cheeks pop to the new size with an overshoot (260 ms). In Heading out, the suitcase Pip takes the food. Reduced motion skips the toss and sets the cheeks directly. |
| **Animation style** | Snappy: short moves, held poses, small overshoots, stepped timing for chews and ear flicks. The idle is still most of the time with a quick double-bob every 3.4 s. |
| **Onboarding story** | Each step has an intentional pose (wave, thinking, sitting, surprised, wave). The wall fills with the answers: a postcard with the destination typed live, a calendar with the nights, a luggage tag, and bunting with everyone's initials. The welcome states the premise ("I keep your packing list in my cheeks"). The last step is a **cheek lesson**: feed Pip real items from the new list and watch the cheeks grow. |
| **Heading out** | The whole suitcase artwork shows (a gold disc behind it, no crop). The title becomes "All packed" when done. |
| **Recoverable skips** | A new "Skipped" drawer, so skipped items can come back. Before, the only way back was the toast's Undo. |
| **Header** | The trip switcher opens a sheet with your trips and **New trip** (a single entry point, audit N2). Settings opens a sheet (who's coming, dates, start over). |
| **Asset slots** | Every character image, room layer and prop is a named slot (`data-asset`) resolved by `pip-stage.js`. Final Higgsfield stills or alpha videos drop in without layout changes. See `ASSETS.md`. |

## The three variations

| | **V1 Balanced** | **V2 Character first** | **V3 Utility first** |
|---|---|---|---|
| Concept | Pip and the list share the screen | The burrow is the hero; the trip builds a home | Pip rides beside the meter; the list leads |
| Room: full → compact | 236 → 104 px | 380 → 120 px | 176 → 104 px |
| Pip: full → compact | 138 → 60 pt | 200 → 74 pt | 104 → 58 pt |
| First list row (y on 844) | **520** | 664 | **314** |
| Rows visible before any scroll | 4 | 1 | 7 |
| Rows visible when scrolled | 8 | 9 | 9 |
| Row height | 60 px | 64 px (seed-shaped icon) | 52 px (name and people inline) |
| Pip's voice | Speech bubble in the room | Bubble, plus Pip "speaks" the toasts | Status pill under the meter |
| Wall props | Postcard, calendar (onboarding) | All four, kept on the Trip wall | None |
| Cheek lesson | 3 items | 3 items, bigger toss and crumbs | 1 item |
| Reactions | Cheer at main list done and all packed | Plus a hop for each finished group and at halfway | Cheer only when all packed |
| Original Burrow (reference) | room 300 px, first row at 558, 2 rows visible, rows 81 px | | |

**V1 Balanced.** *Strengths:* clear hierarchy (room → quest card → list), warm without slowing you down, and the safest port to production. *Trade-offs:* the quest card repeats the meter shown in the compact bar; the list still starts below the middle of the screen.

**V2 Character first.** *Strengths:* the most distinctive and least "generic gamified app". The room becomes a record of the trip and feeding feels great. *Trade-offs:* the first screen shows one row, so you must scroll to pack; there is more motion; and it will depend most on the final art quality.

**V3 Utility first.** *Strengths:* the fastest to scan (7 rows on the first screen), suits long family lists, and Pip still eats every item. *Trade-offs:* Pip is small, so the cheek growth is subtler (the optional bust asset A17 would help); there are no environmental props on the Trip screen, so less story.

## Design review findings (mobile-design-review, HIG Doctor, measured)

Scores are self-assessed, using the same rubric as `../AUDIT.md`.

| | V1 | V2 | V3 | Original Burrow |
|---|---|---|---|---|
| Design score | **A-** | B+ | **A-** | B+ |
| Rationale | Balanced hierarchy; quest card is a little redundant | Above-the-fold list fails F-001 by design | Best density; character presence lighter | |

Checks on all three (22 screens and states each, at 390 × 844):
- **No script errors.**
- **No visible control under 44 × 44.**
- **No text under 13 px.**
- **HIG Doctor (`npx hig-doctor`):** 0 critical, 1 serious, 41 moderate, 233 positives.
  - Fixed: `outline: none` on inputs is now a transparent outline, so it shows in forced-colours mode.
  - Fixed: a physical `text-align: left` is now `start`.
  - Dismissed: a 1.1 line-height on the calendar prop's single-line number.
  - Noted: 38 hard-coded-hex warnings. These are the palette tokens and edge shades; move them into semantic tokens when porting to production.

Remaining weaknesses, in priority order:
1. **Row tap packs; ⋯ opens options.** This reverses production, where row tap opens options and the ring packs. It makes feeding one tap, but it's a learned-behaviour change and **needs your decision**. Swipe right and left are unchanged.
2. **New trip moved into the trip switcher sheet.** This removes the separate "+" button from production's header (an audit N2 proposal). It also needs a decision.
3. **The accessible meter scrolls away in V1 and V2.** The compact bar's meter is `aria-hidden` (to avoid a duplicate), so when the quest card is scrolled under the room, VoiceOver users reach progress only through Pip's label ("Pip, cheeks 30% full"). V3's meter is the real one. Consider making the compact meter the accessible one in production.
4. **V2's first screen shows one row.** Acceptable for a character-first concept, but it reintroduces the audit's F-001.
5. **Speech bubbles sit on top of the room art.** Contrast is fine (white card), but on very narrow phones (320 pt) the bubble and props may crowd Pip. Not tested below 390 pt.
6. **Placeholder motion.** The mouth "chew" scales the mouth layer of the rig; it reads, but it's no substitute for A7. The flying item is a gold disc, not a seed.
7. **Not verified:** Dynamic Type / 130 % text, VoiceOver on a device, dark mode (not designed), landscape, Android back, real-device frame rate during the collapse (scroll-driven CSS variables; expected fine), offline fonts.

**Navigation (mobile-nav-plan).**
- The three tabs and their order are unchanged.
- Onboarding stays linear.
- Heading out stays a full-screen modal; the options, trip and settings sheets are bottom sheets.
- Proposed change: New trip lives in the trip switcher sheet (above).
- No other navigation change is needed.

## How it's built (for the production port)

- `shared/pip-stage.js` and `pip-stage.css`: the **character layer** only, kept apart from layout and gameplay. It contains:
  - the asset registry
  - slot markup
  - feed, poke and one-shot reactions
  - cheek memory, so the cheeks animate between renders
- `shared/burrow.js` and `burrow.css`: the shared UI templates and styles, configured by `window.VARIANT`.
- `v1-balanced/`, `v2-character/`, `v3-utility/`: each is one HTML file with a config object and a few CSS knobs. V1 uses the defaults; V2 and V3 override about 15 lines each.
- `../shared/core.js` (the engine shared with the five original directions) received four backward-compatible hooks:
  - a configurable asset path
  - `H.render` / `H.toast` exposed to templates
  - an optional `DIR.onPack` callback
  - group-done toasts no longer fire for pack-last items
- The original five directions were re-checked and run with no errors.
