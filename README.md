# Cheekmate

A trip packing app: build a list from your own stuff, pack by tapping or swiping, keep a "Pack last" list for the things you use until you walk out, and review what you didn't use so the next list is shorter.

## Run it

It's a static web app. Open `index.html` through any web server, for example:

```
python3 -m http.server 8000
```

then visit http://localhost:8000. Data is stored on the device.

## Install on a phone

Open the published site in Safari (iPhone) or Chrome (Android) and choose **Add to Home Screen**. It works offline after the first visit.

## Publishing

Every push to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Roadmap

1. Installable web app (this release)
2. Shared trips with live sync (Supabase) — see `supabase/`
3. App Store and Google Play builds (Capacitor) with a one-time Cheekmate Plus purchase
