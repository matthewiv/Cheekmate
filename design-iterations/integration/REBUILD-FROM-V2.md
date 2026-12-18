# Rebuild from the approved Variation 2 prototype

**Baseline:** the V2 prototype (`design-iterations/burrow-refined/v2-character`) is the visual source of truth; production at `338a54c` is the functional source of truth. The first integration (`0aa1a48`) is kept as tag `checkpoint/burrow-integration-attempt-1` and branch `backup/burrow-integration-attempt-1` (local) and is still in this branch's history.

## How it is built
- `burrow.css` = V2's own stylesheets, generated unchanged in value (`tools/build-v2css.py`; classes become `.v-*`, variables `--v-*`) + `skin.css` (V2's values applied to the app's own rows, forms, sheets). Rebuild with `tools/build-burrow.sh`.
- Trip, onboarding, Closet, Past trips, tab bar and trips sheet take V2's look. All production logic, data, handlers and `data-*` hooks are untouched; `index.html` changes are templates only (listed below).

## The two requested refinements
1. **Pip (home screen).** The cage art is laid out with V2's exact geometry (same size, same offset, no parallax), so the ground, wheel, bottle and bowl are identical to V2. Pip is production's own rig, so the original wave, tilt walking, idle and feeding code runs unchanged. He is drawn at V2's size (200 px, 74 px compact) and V2's walking spot, and sits ~30 px lower than in V2 with the teal sheet drawn over him, so his feet and lower legs are hidden. The card is not moved or resized.
2. **Day packs (Closet).** Original tiles, New pack, the pack editor and saved data are unchanged. The section is a featured teal shelf in V2's style. No other Closet component was restyled beyond V2's own card look.

## Intentional differences from V2 (need approval)
- Welcome video replaced by V2's hello screen (Pip waving in the cage).
- `+` (New trip) is hidden on the Trip screen, as in V2. New trip is in the trips sheet.
- Edit trip and Share packing list moved from the old trip card into the trips sheet (V2's quest card has no room for them).
- "Heading out" button sits after the list (as in V2), shown under production's day-before rules.
- The Closet's kit cards look like V2's but still open to the original editing UI.
- Production-only features kept without a V2 counterpart (weather line, Packing/Review switch, reminder, Buy or prep, turnaround, kid mode, install card) use V2's colours and shapes.
- Dark mode: V2 is light only; the app's dark mode still works, V2 surfaces keep their light palette.
- The tab bar's peeking mini Pip and per-trip-type accent colours are not shown (V2 has neither).

## Verification
- `tests/test_app.py`: 98 passed, 0 failed (incl. axe). Test edits, all for the intentional differences above: welcome check, `New trip` and `Edit trip` now go through the trips sheet, `Heading out` is no longer inside `.hero`.
- Wave on arrival, tilt walking (p 0.50 to 0.96 and back to 0.00) and feeding (seed flight, gulp, cheek growth, persistence across tabs) checked with scripted runs.
- Side-by-side with `burrow-refined/screens/v2-character`: cage, props, bubble, quest card, filters, rows, tab bar and onboarding match; screens are in `screens/`.
