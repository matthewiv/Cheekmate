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
