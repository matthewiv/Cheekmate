# Premium polish pass: progress log

Resume file for the "final premium product polish" task. Keep it short; update after each batch.

- Baseline: `1ee8b21` (branch `claude/sleepy-hamilton-btrb9d`), local tag `checkpoint/pre-premium-polish`.
- All CSS changes go in `design-iterations/integration/skin.css` under "Premium polish pass", then `bash design-iterations/integration/tools/build-burrow.sh`.
- Screenshots live outside the repo (scratchpad); capture with `review-package/tools/capture.js` (ROOT/DPR/VW env vars in the scratch copy).
- Out of scope, never touched: Pip rig, sprites, cage art, `.scenebar` geometry, animation code, onboarding structure, day-pack prominence.

## Status
- [x] Phase A baseline verified, light screenshots captured
- [x] Phase A/B audit and standards (standards block at the top of the polish section in skin.css)
- [~] Phase C implementation batches: 1 known issues, 2 overlays, 3 Home/Past trips/review done; next: dark recheck, remaining sheets, widths
- [ ] Phase D visual verification
- [ ] Phase E second-pass review
- [ ] Phase F regression
- [ ] Phase G HIGGSFIELD-ASSET-SPEC.md

## Notes
- The app defaults to the Light theme. Dark mode screenshots need `prefs.theme='dark'` (the scratch lib.js sets it for mode=dark).
- Text audit: `tools/audit.js <mode>` (font < 13px, non-Nunito fonts, WCAG contrast on solid backgrounds).
- Empty trip: bubble, meter and list placeholder no longer claim the list is done (`index.html`, tripHTML + list section).
