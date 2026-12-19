# Trip screen Arena: three shortlisted designs

Competitive exploration of the Trip screen: one approved build (control), eight concepts, three rounds, three finalists.
**Nothing here touches the approved app.** `index.html`, `burrow.css`, `skin.css`, `sw.js` and the art are unchanged.
Checkpoint before the work: local tag `checkpoint/pre-arena-trip` (= `5853489`).

Gallery: `design-iterations/arena-trip/index.html` (open it from a local server, see "Run the mockups").

## The problem, measured
At 390×844 the cage room is a protected 380px. The tab bar starts at 774px, so 394px are left for everything else on load.
Today that space goes to the quest card (195px), the heading, the people chips and the weather card. The first *To pack* row starts at **1343px**, 569px below the fold. Even after the room collapses (260px of scroll) it is still at 1083px.

## Results (390×844, demo trip "Orlando", 19 of 38 packed, 3 people)

| | First packing row | Rows fully visible on load | Rows visible after the room collapses | Gain vs current |
|---|---|---|---|---|
| Current (approved) | 1343px | 0 | 0 | — |
| **A · Balanced** "Tight quest" | 678px | 1 | 4 | −665px |
| **B · Character-first** "Room dashboard" | 630px | 2 | 5 | −713px |
| **C · Utility-first** "Pull-up list" | 635px | 2 | 5 (one tap) | −708px |

Same numbers in dark mode. "Fully visible" means the whole row is above the tab bar. Raw data: `shots/metrics.json`.

### Preservation checks (all three finalists)
- Room height 380px, cage art at the same rect (−58, 0, 507×380), Pip's rig at the same rect and scale (1.16279) as the control.
- Room pixels: **A and C are pixel-identical to the control** (0 changed pixels in the room crop). **B** changes only its speech bubble and postcard. Inside Pip's box, the only difference is a 35×10px strip of cage wire where the taller bubble's tail now sits, above his left ear. Pip's artwork pixels are unchanged.
- Feature parity: every action the control renders (`data-act`) is still reachable in all three finalists, in 6 states (half packed, nothing packed, leaving tomorrow with Heading out, empty trip, away with Day bag and Checkout sweep, review). For C, the Trip sheet's contents count.
- Packing still runs the real code: tap feeds Pip (seed flies to his cheeks), the cheek meter updates, and the toast offers Undo.
- axe-core (WCAG 2.1 AA) on `#app`: 0 violations, light and dark, for the control and all finalists. No horizontal overflow at 375 or 430px.

## Scores (weighted; 10 = best; for implementation risk, 10 = lowest risk)

| | Packing 25% | Character 20% | Hierarchy 15% | Brand 15% | Craft 10% | Accessibility 10% | Risk 5% | **Total** |
|---|---|---|---|---|---|---|---|---|
| Current | 3 | 9 | 6 | 10 | 9 | 8 | 10 | **7.15** |
| A · Balanced | 7 | 9 | 8 | 9.5 | 8.5 | 8.5 | 9.5 | **8.35** |
| **B · Character-first** | 8 | 9.5 | 8.5 | 8.5 | 8.5 | 8.5 | 7 | **8.50** |
| C · Utility-first | 9 | 8 | 8.5 | 8 | 8 | 8 | 6.5 | **8.25** |

## The three designs

### A · Balanced: "Tight quest"
The same parts and look, with less height before the list.
- Quest card: the forecast joins the subtitle line. "Remind me the night before" becomes a 44px calendar button on the card.
- Order: quest card, then "19 things left to pack", then people chips, then To pack. The duplicate "To pack" header is dropped because the heading already says it.
- Pack last and Heading out follow To pack, then the weather ideas, then Buy or prep.
- Add an item moves to the end of To pack. On an empty trip it stays on top, because the empty state says "add above".

Strengths: lowest risk and closest to the approved composition. Room pixel-identical. Quest card kept.
Weaknesses: only one full row on load. Adding an item needs a scroll. Remind is icon-only (it has a label for screen readers). Buy or prep and its "buy by" date move below the list.

### B · Character-first: "Room dashboard" (recommended)
The room already shows the trip: the postcard is the destination and the calendar is the nights. B lets the room carry the summary, so the board opens on the packing list.
- Pip's speech bubble carries his cheek meter under his line ("19 / 38 in my cheeks"). The bubble uses fixed light colours, so it reads the same in dark mode.
- The postcard adds "In 3 days". The forecast is one quiet line under the heading.
- The quest card is removed. A visually hidden summary keeps the trip facts for screen readers.
- During the trip, Packing/Review, Day bag and Checkout sweep sit right under the heading, in the approved quest-card styling.
- The weather ideas, Remind me and Buy or prep move below the list.

Strengths: the biggest gain (two full rows, five after the collapse) with Pip and the cage untouched. Progress is told by Pip himself, so character and utility pull the same way. On collapse, the meter hands off to the compact bar's meter, as today.
Weaknesses: the bubble is about 30px taller. On the longest line ("Full to the whiskers…") it ends at y=212 against the control's 182, and its tail sits about 10px from Pip's cheek. The trip type shows only as the postcard icon. Remind me moves well below the list. Information now lives on room overlays, which `render()` carries over between renders. That works in the mockup but needs care in production.

### C · Utility-first: "Pull-up list"
The board is a list sheet that uses the existing scroll collapse.
- A handle at the top of the board (96×44 target) folds the room into its compact bar in one tap. Pip and the meter stay visible, and the list fills the screen. Tap again to bring the room back; the handle's label changes with the state.
- Header: "19 things left to pack", Pip's meter, then one Trip row ("Orlando · In 3 days · 71–86°F", with a "3 ideas" badge). The Trip row opens a sheet with the full quest card, the weather ideas and Remind me.
- The people chips stick under the compact room, so the filter never scrolls away.
- During the trip, Packing/Review, Day bag and Checkout sweep stay in the header.

Strengths: the fastest route to the list (two rows on load, five after one tap). The filter is always available. The room is pixel-identical.
Weaknesses: trip details and weather ideas sit behind a tap; the badge helps. It adds two new components (sheet and handle). Highest integration risk. The quest card is no longer on the main screen.

## Recommendation
**B · Character-first.** It gives the largest measured gain without touching Pip, the cage or any artwork. It does it by moving the trip summary into the world Pip lives in, which strengthens the character instead of trading against it. A is the safe fallback if you want minimal disruption. C is the most efficient, but it hides more and adds the most new parts.

Worth borrowing into B if you approve it:
- **From C:** the pull handle (one tap gives five rows) and the sticky people chips. Both are additive and reuse the existing collapse.
- **From A:** the 44px calendar Remind button. In B it could sit at the end of the forecast line, instead of below the list.
- **From B2 (eliminated):** the "Next nibble, please" card with a big gold "Into my cheeks" button, as a later, optional packing mode.
- **Guard for B:** cap the bubble at two lines when the meter is shown, or drop the meter for three-line lines, so the tail never reaches Pip.

Flagged per the project rules: all three change the board's layout and order. B also changes the content of two room overlays (bubble and postcard), but no artwork. C adds a sheet, a handle and sticky chips. None changes Pip's art, scale, position, animations or interactions, the cage, onboarding or the Closet day packs.

## How the Arena ran
The `/arena` command isn't installed in this session, so this followed the requested workflow by hand: generate, score, eliminate, refine. Screenshots: `shots/exploration-rounds.webp`.

| Round | Concepts | Outcome |
|---|---|---|
| 1 · generate (8) | A1 Tight quest 7.40 · A2 Flat board 7.28 · B1 Room dashboard 7.95 · B2 Next nibble 7.80 · B3 Snack tray 6.90 · C1 Segments 6.98 · C2 Quick pack 6.83 · C3 Pull-up 7.45 (current 7.15) | Out: A2 (same idea as C3, weaker), B3 (sideways scroll, truncated names, duplicate list), C1 (two chip rows, first row at the fold), C2 (row tap packs: changes the open FINDING-011 behaviour). C1's sticky controls and C2's one-line trip summary were folded into C3. |
| 2 · review + refine (4) | A1 8.28 · B1 8.40 · B2 7.90 · C3 8.05 | Out: B2 (the real list starts at ~1000px, and VoiceOver reads the featured item twice). B1 beat it within the Character direction. |
| 3 · final refinement (3) | A1, B1, C3 | Fixed issues found by the edge-state sweep (below). |

Review instruments used: Mobile Design Review method (first-impression narration, Trunk Test, 44px targets, dark mode), HIG lists/scroll-view guidance ("make it apparent when content is scrollable", "scroll automatically to help people find their place", no nested same-axis scrolling, no truncated item names), and axe-core.
`hig-doctor` was not run: it audits SwiftUI/UIKit source, not this web build.

Issues caught in the refinement rounds and fixed:
- A1's heading wrapped. B1's bubble meter was dark-on-dark in dark mode. B2's featured row wrapped and its count was wrong.
- Hidden section headers left 1×48px focus stops. They're now removed properly (`ARENA.unwrap`).
- C3 had an invisible tap target over the postcard. It was replaced by a visible Trip row, and the 24px handle was enlarged to 96×44.
- On an empty trip, A1 and C3 moved Add an item below an empty state that says "add above". The field now stays on top when the list is empty.
- During a trip, B1 and C3 pushed Day bag, Checkout sweep and Packing/Review to the bottom or into the sheet. They're now kept at the top.
- C3's sheet heading was white on the cream sheet.

## Run the mockups
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000/design-iterations/arena-trip/` (gallery) or a mockup:
`b1-room-dashboard/`, `a1-tight-quest/`, `c3-pull-up/`, the control `00-current/`, or an eliminated concept (`a2-…`, `b2-…`, `b3-…`, `c1-…`, `c2-…`).
- Add `?demo=half|zero|most|soon|empty|away|review|lastleft` to reseed a scenario, and `&theme=dark` for dark mode.
- Each mockup is the real app, so everything works: packing, sheets, settings, Closet and the rest.

### How the isolation works
- `tools/build.py` generates each `<id>/index.html` from the production `index.html`. It never writes production files.
- Each generated page gets `<base href="../../../">` (so it uses the real art), loads `shared/arena.js` first, then the concept's `concept.css` and `concept.js`, and registers no service worker.
- It calls one hook inside the app's script block before the first render. Through that hook a concept wraps `tripHTML`/`packHTML`/`itemRow` and rearranges the real markup. Every button keeps its real `data-act`.
- `shared/arena.js` namespaces localStorage per mockup (`arena-<id>:`), so no mockup can read or change the real app's data.
- After changing a concept or the production app, rebuild with `python3 design-iterations/arena-trip/tools/build.py`.
- Re-measure with `node design-iterations/arena-trip/tools/shoot.js <outdir> <dpr> <ids> [modes] [scenarios]` (needs Playwright).

---

## Arena II: a bolder second exploration

**Brief:** the first Arena's finalists were too close to the current screen and to each other. Arena II reopened composition, component shapes, layering, card treatments, progress indicators and how the board relates to Pip's cage. It kept the Burrow palette, Nunito and Nunito Sans, Pip, the cage art, the scroll collapse and every app function. Gallery: `arena-ii.html`.

### Exploration and elimination
- **12 concepts in all.** Round 1: 10 independent concepts (`ii-01` … `ii-10`) built as working mockups and captured. Round 2: 3 kept plus 2 hybrids (`ii-03` absorbed `ii-06`'s ring filter; `ii-04` and `ii-07` merged into `ii-11`), so 4 survivors refined and cut to 3. Round 3: the finalists polished through an edge-state sweep, contrast fixes and verification.
- **Scoring:** your weights (packing 25, character 20, hierarchy 15, brand 15, craft 10, accessibility 10, risk 5). Creative ambition and distinctness was a gate: concepts that read as a restyle of today's cards did not advance.

| Concept | R1 | R2 | Final | Outcome |
|---|---|---|---|---|
| 03 Feed Pip deck (+06 rings) | 8.20 | 8.60 | **8.95** | Finalist, recommended |
| 01 Pinboard | 7.60 | 8.20 | 8.30 | Finalist |
| 11 Itinerary (04 Boarding pass + 07 Journey line) | 7.50 / 7.60 | 8.10 | 8.10 | Finalist |
| 05 Bento | 7.60 | 7.70 | | Cut in R2: least ambitious, a dashboard template; its "Up next" tile overlaps the deck |
| 06 Family rings | 7.70 | | | Merged into the deck |
| 10 Pip talks you through it | 7.30 | | | Cut: chat rows broke the row layout and doubled Pip's bubble |
| 02 Underground | 7.20 | | | Cut: chambers still read as dark cards; contrast; edge needs real art |
| 08 Editorial | 7.20 | | | Cut: loses Burrow's warmth; numeral off the type scale |
| 09 Open suitcase | 7.00 | | | Cut: cubes ended up as today's cards with tinted headers |
| Current (approved) | 7.15 | | | Control |

### Finalists
**Feed Pip deck (`ii-03-feed-deck`), recommended, 8.95.**
- **Design:**
  - A fanned deck of item cards under the cage; the top card is the next thing to pack, with a gold "Into Pip's cheeks" button and "Not yet".
  - A cheek-pouch ring shows progress, and avatar medallions with per-person rings act as the filter.
  - The full list stays below as an index.
- **On load:** actionable at 481px.
- **Strengths:**
  - The main interaction is feeding Pip.
  - One decision at a time, with 56px targets.
  - Deals pack-last items once the main list is done.
- **Weaknesses:**
  - One item above the fold.
  - "Not yet" order is session-only.
  - The most new component work.
- **Flags:**
  - The new skip control.
  - The people filter shows per-person progress (numbers the current quest card already prints).
  - Remind moves below the list.

**Pinboard (`ii-01-pinboard`), 8.30.**
- **Design:**
  - The cage mesh continues behind the board, and everything is paper pinned to it.
  - The trip is a cream note with a punched-seed strip (one hole per thing).
  - People are paper slips, categories are taped notes, and Buy or prep is a yellow sticky.
- **On load:** 1 full row (701px); 3 rows collapsed.
- **Strengths:**
  - The strongest tie between the cage art and the UI.
  - A pure restyle, so the lowest risk.
- **Weaknesses:**
  - About 1° rotations make scanning busier.
  - The Remind label is shortened.
  - Add an item moves to the end of the list.
- **Flags:**
  - Rotated paper and a mesh texture (CSS only).
  - The 44px count numeral is outside the type scale.

**Itinerary (`ii-11-itinerary`), 8.10.**
- **Design:**
  - A die-cut boarding pass whose barcode is the progress bar.
  - A route line runs through time stations (Now, Buy by, Night before, destination), with categories as luggage tags.
- **On load:** 1 full row (686px); 4 rows collapsed.
- **Strengths:**
  - The clearest structure: the list is ordered by when you act.
  - A distinctive signature.
- **Weaknesses:**
  - Less about Pip.
  - Route codes depend on the airport lookup (fallbacks: first three letters, HOME).
  - The masks need care in production.
- **Flags:**
  - Buy or prep moves below To pack.
  - The 38px route codes are outside the type scale.

### Borrowable
- Itinerary's time labels in the deck's index.
- Pinboard's punched-seed strip as a progress indicator.
- Underground's scalloped bedding edge, if Higgsfield produces a bedding strip.

### Verification (all three finalists)
- **Parity:** every `data-act` in the control is present in 7 states (half, zero, soon, empty, away, review, lastleft), light and dark.
- **axe** (wcag2a, wcag2aa, wcag21aa) on `#app`: 0 violations, light and dark (half, away and review states checked).
- **Layout:** no targets under 44px above the fold; no horizontal overflow; no page errors.
- **Room:** pixel-identical to the control at rest (y < 372), so Pip, the cage crop and the bedding are unchanged. The board top stays at 380px, so Pip's lower body is still hidden behind it.
- **Interaction:** packing the first visible item works in each (19 → 21 or 22 packed), with the seed flight and the Undo toast. The deck's "Not yet" deals the next card.
- **Tools:** `tools/compose_ii.py` builds the `shots/ii-*.webp` images from captures. `tools/shoot.js` now counts any element carrying `data-id` with an `adv` action as an actionable item (for the deck card). `shared/arena.js` gained `split`, `rest` and `icon` helpers, used by every Arena II concept.
- **Not done:** `tests/test_app.py` was not re-run, because production files are unchanged.

## Arena III follow-up: Pinboard / The Run / The Dresser
Targeted exploration after the stopped Arena III tournament (no agents, no new concepts).
- `benchmark-pinboard/`: frozen, unchanged.
- `final-the-run/`: recovered a008 with one refinement pass (per-category tube chambers fed from the hub, category pods with mini tubes, collared spine and sockets).
- `final-the-dresser/`: recovered a005 `concept.js` plus a new `concept.css` (painted dresser case, drawer fronts with brass pulls, sand-lined open trays, drawer-bin progress gauge, name tapes).
- Gallery: `final-options.html`; images `shots/final-*.webp` (from `tools/compose_final.py`).
- Verified (light and dark, 7 scenarios): action parity, 0 axe violations (wcag2a/aa/21aa), no overflow, cage room pixel-identical to the approved screen, packing interaction works with toast and Undo.

## Hybrid: Dresser x Pinboard
- `hybrid-dresser-pinboard/` (concept.js, concept.css, generated index.html): The Dresser's case, drawers, pulls, trays and feet, with Pinboard's pinned trip note, punched-seed progress, index-card traveller tabs, weather postcard and dashed reminder stamp set into a recessed pin panel in the dresser's upper section.
- One drawer component for every section (standard and custom categories, Buy or prep, Pack last, Packed, Buy for next time, review Items): same front, shaker panel, badge, name, count chip, brass pull and tray; tints and badges mark the special ones. Drawers are native `<details>`, so any number can stay open.
- Checkpoints: Pinboard is `benchmark-pinboard/` (frozen); The Dresser is `final-the-dresser/` (FROZEN.md, local tag `checkpoint/dresser-completed`).
- Gallery: `hybrid-options.html`; images `shots/hybrid-*.webp` (`tools/compose_hybrid.py`).
- Verified in light and dark across 7 scenarios: action parity, 0 axe violations, no overflow, cage room pixel-identical to the approved screen, packing works with toast and Undo, closing and opening drawers independently.

## Decision
Direction chosen by the user: **Dresser x Pinboard** (`hybrid-dresser-pinboard/`). Pinboard and The Dresser stay frozen as checkpoints; The Run is retired. Not yet integrated into the app: integration, if any, needs explicit approval and a plan that respects the preservation list in `CLAUDE.md`.

## Art-direction exploration (three material variations of the hybrid)

Checkpoint: `hybrid-dresser-pinboard/` is frozen as the benchmark (`FROZEN.md`, local tag `checkpoint/hybrid-dresser-pinboard`, commit `acf5403`).

Variations, each a full isolated interactive prototype built from one shared base (`hybrid-base/concept.base.js`, `hybrid-base/base.src.css`) plus a per-variant material layer (`var-*/variant.src.css`). Regenerate with `python3 tools/make_variations.py && python3 tools/build.py var-a-handcrafted var-b-illustrated var-c-modern`.

| id | Material language |
|---|---|
| `var-a-handcrafted` | Painted teal wood with visible grain, mitred moulding, beadboard pin back, cast-brass bar pulls on posts, layered cream paper, tapered square feet |
| `var-b-illustrated` | Mottled painted wood, puffy rounded bevels, stitched felt pin back, glossy pins, thick stacked paper, round gold knobs, bun feet |
| `var-c-modern` | Matte teal, hairline edges, flat slab fronts, slim brass bars, dot-grid linen back, aligned card stock, slim angled legs |

Shared changes over the benchmark: de-duplicated metadata (destination and nights are no longer repeated, since the cage props show them), one compact pinned weather note with Add all first and a single scrolling idea row, an integrated top surface and rail, a floor that fades into the page, and one drawer component with a brief open (324 ms) and close (224 ms) motion, skipped under reduced motion.

- Gallery: `art-options.html`. Boards, close-ups and animated drawer previews: `shots/art/`. Boards are regenerated with `tools/compose_art.py`.
- Recommendation: B as the base, borrowing A's layered paper and file tabs and C's colour-coded fronts and hierarchy (see the gallery).
- Custom artwork brief: `MATERIALS-FOR-ART.md`.
- Verified: room pixel-identical to the approved screen, action parity in 7 scenarios × light/dark, 0 axe violations, no overflow, packing and feeding intact, multi-open drawers, reduced-motion path.
- Not integrated, not merged, not deployed.

## Final hybrid (Handcrafted foundation)

`final-handcrafted-hybrid/` is the one refined prototype: Variation A's furniture construction as the foundation, softened to a matte illustrated finish, with B's soft lighting and felt backing and the original hybrid's coral pins, seed meter, tilted paper notes and tabs. Variations A, B and C are now frozen checkpoints (`FROZEN.md`, tag `checkpoint/art-variations`, commit 17f8216); the original hybrid stays frozen as before.

- Source: `final-handcrafted-hybrid/variant.src.css` on the shared base (`hybrid-base/`). Regenerate with `python3 tools/make_variations.py && python3 tools/build.py final-handcrafted-hybrid`. The generator skips frozen folders and supports `@dark` rules for dark-mode overrides.
- Gallery: `final-hybrid.html`. Boards (original hybrid, A, B and final side by side): `shots/art/final-board-*.webp`, regenerate with `tools/compose_final.py`.
- Not integrated, not merged, not deployed. Awaiting approval.

### Decision: Final hybrid

Chosen direction: `final-handcrafted-hybrid` (checkpoint tag `checkpoint/final-handcrafted-hybrid`). Variations A, B and C and the original hybrid are retired but kept as frozen, recoverable checkpoints. Production (`index.html`, `burrow.css`, `skin.css`) is still untouched; integration into the app has not started and needs its own approval.

Integration notes for when it is approved:
- The prototype is a presentation layer over the app's own render functions (`tripHTML`, `ARENA.split`). Production work means porting `hybrid-base/concept.base.js` and the final variant CSS into `index.html` and `design-iterations/integration/skin.css` (then `build-burrow.sh`; never hand-edit `burrow.css`).
- Replace the `tex()` data-URI tiles with real assets once the Higgsfield art exists (`MATERIALS-FOR-ART.md`); until then keep the tiles, which are about 1 KB each.
- Keep: the cage room at 380 px (pixel-identical), Pip's layers and animations, feeding and cheek progression, Heading out, all sheets. Re-run `tests/test_app.py` and refresh the review-package screenshots.
