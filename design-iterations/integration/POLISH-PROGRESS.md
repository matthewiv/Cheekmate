# Premium polish pass: progress log

Resume file for the "final premium product polish" task. Keep it short; update after each batch.

- Baseline: `1ee8b21` (branch `claude/sleepy-hamilton-btrb9d`), local tag `checkpoint/pre-premium-polish`.
- All CSS changes go in `design-iterations/integration/skin.css` under "Premium polish pass", then `bash design-iterations/integration/tools/build-burrow.sh`.
- Screenshots live outside the repo (scratchpad); capture with `review-package/tools/capture.js` (ROOT/DPR/VW env vars in the scratch copy).
- Out of scope, never touched: Pip rig, sprites, cage art, `.scenebar` geometry, animation code, onboarding structure, day-pack prominence.

## Status
- [x] A baseline and audit · [x] B standards (block at the top of the polish section in skin.css)
- [x] C implementation (known issues, overlays, Home, Closet, Past trips, review, dark contrast, type-scale stragglers)
- [x] D before/after verification: 124 light + 124 dark shots vs baseline; Pip/cage faces and positions pixel-identical
- [x] E second-pass review: `design-iterations/design-baseline.json` refreshed (Design B, raw 3.2 to 3.65, capped by FINDING-001; Slop A)
- [x] F regression: `tests/test_app.py` 98/98 with axe; 375/430 px overflow check clean
- [x] G `HIGGSFIELD-ASSET-SPEC.md`

## Notes
- The app defaults to the Light theme. Dark mode screenshots need `prefs.theme='dark'` (the scratch lib.js sets it for mode=dark).
- Text audit: `tools/audit.js <mode>` (font < 13px, non-Nunito fonts, WCAG contrast on solid backgrounds).
- Empty trip: bubble, meter and list placeholder no longer claim the list is done (`index.html`, tripHTML + list section).
- Rendered type-size scan: scratch `tools/scan.js` (capture.js with a per-shot check for sizes outside 13/14/16/18/22/27.3/28/32).
- Accepted: pack colour swatches stay 34x44 (wider would wrap the approved editor row).
