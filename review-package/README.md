# Pipsqueak visual review package

123 screenshots of the running Pipsqueak app (light mode), captured with Playwright.
Open `index.html` for the grouped gallery, or browse `screenshots/` (full resolution) and `manifest.json` (id, group, title, notes, pixel size for every shot).

## Capture settings
- Viewport 390 × 844 CSS px, device pixel ratio 3, so each file is 1170 × 2532 px. No browser chrome, no overlays; the page is the real `index.html` + `burrow.css` from this repository (branch `main`, commit `adfc34e`).
- iPhone profile (iPhone user agent, touch, mobile), so the app uses its iPhone layouts, for example the Cancel / Start packing bar at the top of the Plan a trip sheet.
- Before each shot: web fonts (Nunito, Nunito Sans) and every image confirmed loaded, then 0.7 s or more for animations and transitions to settle. Some shots deliberately catch a moment mid-animation (names end in `-arrival` or `-wave`).
- Sample data: a family of three (Matt, Danielle, Ava the toddler) flying to Orlando; 27-item closet, 47 trip items with packed, unpacked, buy/prep and pack-last states; weather line set to 71–86 °F with rain; two more upcoming trips (road trip, train) and three finished trips for Past trips. Pip's cheeks are driven by the real packed percentage (0, 10, 25, 50, 75, 90, 100 %).
- Pip close-ups and cage props use the app's own Pip controls (`window.__pip`) to set expression and position, the same ones the app uses for tilt-walking and idle behaviour.

## Not covered or different from a real phone
- Your request was cut off at section 3 ("Capture representative screenshots"). I covered Pip's cheek progression, expressions, positions, nap, the cage with each trip type's props, and the compact room. Send the rest of the list if you wanted other items.
- Light mode only, as requested.
- Rendered with Chromium (not Safari/WebKit), so font smoothing and form-control rendering can differ slightly.
- Safe areas are zero (no notch or home-indicator space), the on-screen keyboard is never shown, and phone tilt is simulated (position shots), not a live gyroscope.
- The "install to home screen" banner did not appear in the capture environment, so it is not included.
- Trip-item "skipped" appears as: Closet "Skipped on cruise", Review "Didn't use", Past trips "Didn't use". Per-person "Not for …" actions appear in the item options menu.

## Things the capture turned up (not fixed, for the reviewer)
1. Day bag and Checkout sweep (`B27`, `B28`): item names are white on white tiles, so only icons are visible.
2. Weather card (`B16`): the "Add all" and "Not now" links are pale grey on white.
3. Past trips cards (`D15`–`D17`): still use the older per-trip-type colours (blue for flight, green for camping).
4. Empty trip (`B19`): reads "Main list done" with 0 / 0 in the cheeks, which is odd for a trip with nothing in it.

## Re-running
`tools/lib.js` and `tools/capture.js` produce the same shots: serve the repository root, run `node capture.js light <port> <outdir>` with Playwright installed. An optional 4th argument is a regex of step names to re-run.
