# PipSqueak

A trip packing app: build a list from your own stuff, pack by tapping or swiping, keep a "Pack last" list for the things you use until you walk out, and review what you didn't use so the next list is shorter.

## Run it

It's a static web app. Open `index.html` through any web server, for example:

```
python3 -m http.server 8000
```

then visit http://localhost:8000. Data is stored on the device.

## Install on a phone

Open the published site in Safari (iPhone) or Chrome (Android) and choose **Add to Home Screen**. It works offline after the first visit.

## Tests

`tests/test_app.py` walks through the app in a phone-sized browser (light and dark), checks accessibility on every screen with axe, and saves screenshots to `tests/shots/`:

```
pip install playwright && python3 -m playwright install chromium
npm install --no-save axe-core@4.10.3
python3 tests/test_app.py
```

## Publishing

Every push to `main` runs the tests, then deploys to GitHub Pages through `.github/workflows/pages.yml`. A failing test stops the deploy.

## Where things live

- `index.html` — the app. Trip types are defined once in `TRIP_TYPES` (name, colour, icon, scene position, groups, wording).
- `media/` — welcome video (light and dark), Heading out suitcase pictures, the icon set and the Sora font. The service worker caches them for offline use.

## Roadmap

1. Installable web app (this release)
2. Shared trips with live sync (Supabase) — see `supabase/`
3. App Store and Google Play builds (Capacitor) with a one-time PipSqueak Plus purchase

## Notes for the phone apps
- Fonts, icons and pictures live in `media/` next to `index.html`; bundle the folder with the app in Capacitor.
- Problems are logged on the device (last 20) and can be sent from Settings > Report a problem. For the App Store build, add a crash reporter (for example Sentry) and store lists with Capacitor Preferences so iOS never clears them.
- Colours use CSS `light-dark()`, so set the iOS deployment target to **iOS 17.5 or later**.
- The Android back button closes the top sheet or screen first (the app keeps its own history for open sheets).
