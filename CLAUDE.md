# Pipsqueak: project guide for Claude Code

Read this first in a new session. Then read the files it points to before changing anything.

## What this is
Pipsqueak is a family trip-packing app with a hamster mascot, Pip. It is a **single-file vanilla HTML/CSS/JS PWA**: no framework, no build step for the app itself. Data lives on the device (localStorage). It will later be wrapped with Capacitor.

- Live site (GitHub Pages, deployed from `main`): https://matthewiv.github.io/Cheekmate/
- Repo: `matthewiv/cheekmate`. GitHub access is scoped to this repo; use `gh api` REST only.

## Status (as of this checkpoint)
- **Creative direction and core UI are approved. The project is in the refinement and production phase.**
- The approved design is "Burrow" (V2 prototype), integrated into production. It went through a UI consistency pass (24 items: one button/field/chip/sheet system, 8 type sizes, tokens), then bug fixes (onboarding scroll space, trip-screen stripe) and a visual-review fix pass (Day bag tiles, weather card, past-trip card colours, empty-trip heading).
- Tests: `python3 tests/test_app.py`. 98 pass in CI; 77 run where axe-core isn't installed (accessibility checks are skipped).
- Branch `main` is deployed. The working branch `claude/sleepy-hamilton-btrb9d` is ahead of `main` by the review package and the four-issue fix (`2046345`). Do not push to `main` unless the user asks.
- Final art will be produced separately in Higgsfield. **Do not generate replacement artwork.**
- Premium polish pass done on this branch (see `design-iterations/integration/POLISH-PROGRESS.md`): one button/control standard, type scale enforced on every rendered state, dark-mode contrast fixes, empty-trip meter and copy fixed, Past trips chip icons unified to teal. Local tag `checkpoint/premium-polish`.
- **Trip screen: Dresser & Pinboard (approved final hybrid) is integrated** on this branch. The cage room is unchanged; below it the trip note, traveller tabs and weather note are pinned in a framed compartment and every packing section is a drawer. JS: the `dresserTrip` block (object `DZ`) just before `render();boot();` in `index.html`, a presentation layer over `tripHTML()` that only re-arranges the app's own nodes. CSS: the "Dresser & Pinboard" section at the end of `skin.css` (generated sources and history in `design-iterations/arena-trip/`; textures are procedural placeholders until Higgsfield art exists, see `MATERIALS-FOR-ART.md`). Local tag `checkpoint/pre-dresser-integration` is the build before it. The test that read the weather from `.hero` now reads `.pb`.
- **Craft pass (this branch, after the Dresser):** see `design-iterations/craft-pass/CRAFT-PASS.md`. The dresser gets real construction from a reversible layer scoped by the `.dr-craft` class on the board: edit `design-iterations/craft-pass/dresser-craft.src.css`, run `python3 design-iterations/craft-pass/tools/build-craft.py` (writes between the `craft-pass dresser layer` markers at the end of `skin.css`), then `build-burrow.sh`. Drawer motion is the `DRM` controller (WAAPI height, cue family from `data-foley`), sound is the `FOLEY` engine (sample-first, files flat as `media/sfx-<cue>-<take>.m4a`; only drawer cues have synth placeholders), both in `index.html` after the `dresserTrip` block. Spec: `craft-pass/FOLEY-SPEC.md`. Local tag `checkpoint/pre-craft-pass` is the build before it.
- **Material pass (this branch):** the dresser is now a light-oak carcass with painted-ivory fronts and maple drawer boxes (brand teal stays in the wall, chrome and felt). Palette is the `@@ {` block at the top of `craft-pass/dresser-craft.src.css`; oak grain tiles are `oakH`, `oakH2`, `grainV` in `tools/build-craft.py`. Rule: brand colour for interface, natural colour for objects. The Cubby concept follows it. See `CRAFT-PASS.md` section 7.
- **Closet concepts, not integrated, need approval:** the Wardrobe, the Cubby and the Packing Nook in `design-iterations/arena-closet/` (gallery `index.html`, `README.md`, built by `tools/build.py` from the production `index.html`).
- **Closet inventory variations, not integrated, need approval:** `design-iterations/closet-inventory/` (gallery `index.html`, `README.md`). The approved game-inventory direction (Cubby with day packs, category tabs, illustrated grid) as A Compact, B Collectible and C Balanced (recommended), generated from production `index.html` by `tools/build.py`; original drawing set in `shared/illus.js` (placeholder until Higgsfield art).
- **Closet item presentations, not integrated, need approval:** `design-iterations/closet-items/` (gallery `index.html`, `live.html`, `README.md`). The approved icon-tab + coloured-header navigation kept, with three ways to present a belonging: A Refined tiles, B Open collection (recommended), C Collectible objects. Also: one-surface inventory framing, lit-object illustration treatment, refined cubby, optional room background. Generated from production `index.html` by `tools/build.py`.
- **Closet final (Concept B, Open collection) is integrated** (approved). Production Closet: natural-wood cubby of day packs, icon-only group tabs joined to a coloured band (search, choose several, sort and add in the band), belongings standing on one surface using the app's flat icons (`GLYPHS` switch in `inventory.js`). Layer is marked in `index.html` (`closet final layer`, script + `closetHTML` hook) and `design-iterations/integration/skin.css` (rebuild `burrow.css` after edits). `html.inv-on` scopes the styles. Source and previews: `design-iterations/closet-final/` (`tools/integrate.py` writes the integration; `--remove` reverts it).
- **Menu craft preview, not integrated, needs approval:** `design-iterations/menu-craft/` (`MENU-CRAFT.md`). A reversible `html.mc` layer that builds every sheet like the dresser (case-paint band, paper well, painted action tray), with luggage-tag section labels, slot fields, ticket-stub trip rows, one-card confirmations, and the day-pack editor showing the bag itself. Build with `python3 design-iterations/menu-craft/tools/build.py`; the Closet concepts include it.
- **Final polish pass (this branch, after the swap):** the Trip no longer has any dresser furniture. The `dresserTrip` block in `index.html` now leaves the trip card (`.v-quest`, the older dark-teal card with badge, meter pill, weather line and reminder), the "left to pack" heading, the traveller pills, the weather card and Heading out exactly as the app renders them, and moves only the packing sections into the icon-tab panel (`SWAP.trip`). Everything else is the `final polish layer` block at the end of `skin.css` (remove that block to revert): category tabs are a sage-green strip (`--bw-sage`, matched to the reference; the bottom bar's current tab is a teal box) with dark ink icons and a chosen tab joined to a cream title band (every pair 5:1 or better, category colour kept as the band's bottom rule); the trip card, weather card and tab panel run the full screen width with their rounded corners, pinned strip sits under the compact cage room (`after()` in the swap script, also run once on attach), no tab haptic, short panel cross-fade, flat cards and a flat Closet wall, Settings gear top right on every tab, item menu puts the destructive action last, the trips sheet uses the card's packed count, pack swatches are 44px and named, Heading out checks are rounded squares. Later in the same layer: the trip card is flush under the cage (its `::after` is `--bw-teal-d`), no surface is white (`--bw-card`, `--bw-tile`, `--bw-float` are tans/creams; only check boxes stay light), the Add button is always gold, confirmations (`askSure`) use the reference's one modal construction (sage title, cream message well, sage tray with a dark-teal Cancel left and one red commit right), sheet title bands and the `.btns` action tray are sage (neutral buttons dark teal, one gold commit), the Closet item detail has a sage title band and a sage bottom bar (dark round close left, one wide gold "Bought it" or "Done"), Heading out's three stat tiles are one cream summary strip, the foreground card under Pip is the board teal once the page scrolls and the tab strip's sage while the tabs are pinned (no dark band between Pip and the tabs), on the Trip the panel behind the categories is the trip card's dark teal, Heading out sits in `.sw-leave` below the panel, Add an item is a white field with a gold button, the condensed cage room and the pinned strip have no drop shadow, and the category strip snaps to whole tabs (six visible); on the Closet the dresser is full width and every icon uses `--bw-seed-ink` (the Trip's icon colour); the "N things left to pack" heading is visually hidden (screen-reader only) because the tab band says "To pack N", and the bottom bar marks the current tab with a teal box and the bar's cream icon and label (no orange underline). The bottom bar is 84px tall (`--v-tabbar-h`) with 16px side insets and 64px buttons so the current tab never touches the screen edge; the Closet dresser's plinth and floor reach back only by its 12px padding (reaching 16px made the page 4px wider than the screen, which zoomed the viewport out and pushed the bar off the bottom). Reference: the Pocket Camp UI PDF (written analysis only; its source restricts AI asset use, so it is not committed). Review and before/after: `design-iterations/final-review/`.
- **Dresser/tabs swap is integrated** (approved; further polish expected). Trip: the dresser's drawers are replaced by the Closet's icon tabs + coloured band (`SWAP.trip`, script `trip.js`; Pinboard, cage, Pip unchanged). Closet: dresser under the Cubby, one drawer per group opening onto the Open collection grid (`closet.js`, replaces closet-final's `inventory.js` in `index.html`; `html.sw-on` scopes the CSS, `swap layer` block in `skin.css`). Source and history: `design-iterations/swap-preview/` (`tools/integrate.py` wrote it; revert with git, local tag `checkpoint/pre-swap-integration` = `7c50ab4`). Its `build.py` no longer regenerates after integration. Trip tests read every tab.
- **Bottom bar: the flat cream tab bar (polish item 07) is the live, approved bar.** The wheel navigation (D) was integrated in `aae7200` and replaced in `6676dde`; its sources stay in `design-iterations/nav-wheel/` as a preview only, and its `tools/integrate.py` no longer runs on the current `skin.css` (the craft-pass anchor now appears twice). Do not re-integrate it unless asked.
- Open, needs approval: the Trip list starts below the fold (protected 380px room); Settings is one long sheet; row tap opens options; pack colour swatches are 34x44. The committed review-package screenshots predate the polish pass. Final art: `design-iterations/integration/HIGGSFIELD-ASSET-SPEC.md`.

## Rules for every change (from the user, binding)
- Only modify elements explicitly requested.
- Preserve the approved visual identity, layouts, typography, colours and component styling.
- Preserve existing functionality and character interactions.
- No unsolicited design improvements; no refactors of unrelated code.
- Keep character artwork and environmental backgrounds independently positioned.
- If a request needs changes outside its scope, ask for approval first.
- Keep changes minimal, targeted and reversible. Summarise what changed after each task.
- No broad redesign or design exploration unless explicitly requested.
- Do not create a PR unless asked. Never put the user's email or personal details in requests to outside services. No model identifiers in commits or artifacts.

### Preservation list (Pip and the cage)
- Do not change Pip's artwork, scale, positioning, animations or interactions.
- Keep Pip's waving animation and tilt-controlled walking.
- Keep Pip's lower body partly hidden behind the foreground card.
- Do not move, resize, crop or modify the cage background or environmental artwork.
- Keep the Closet day-pack customisation and its prominence. Do not restructure onboarding.
- Stay in vanilla HTML/CSS/JS. No React Native/Expo, no framework migration.
- Flag anything that changes layout, character interaction or functionality.

## Design language
- Fonts: **Nunito** (headlines, 700/800/900) and **Nunito Sans** (body, 400/600/700), from Google Fonts. Fraunces and Figtree files are still bundled but unused.
- Palette: teal page (`--bw-teal`, `--bw-teal-d`), cream sheets/tab bar (`--bw-cream`, `--bw-sheet`), white/tile cards (`--bw-card`, `--bw-tile`), gold primary buttons (`--bw-gold`, brown text), danger `--bw-danger`.
- Tokens added in the consistency pass: `--bw-sand`, `--bw-tile`, `--bw-sheet`, `--bw-danger`, `--bw-scrim`; chosen state `--bw-pick`, `--bw-pick-ink`, `--bw-pick-edge`; spacing `--bw-s1/2/3/4/6`; motion `--bw-t-press/ui/sheet`, `--bw-ease`, `--bw-spring`. Light and dark both supported via `light-dark()`.
- Type sizes in use: 13/14/16/18/22/27.3/28/32.

## Project structure
- `index.html`: the whole app (markup, JS, base CSS, about 3330 lines).
- `burrow.css`: **generated, never hand-edit.** Edit `design-iterations/integration/skin.css`, then run `bash design-iterations/integration/tools/build-burrow.sh` (uses `tools/build-v2css.py`).
- `sw.js`: service worker (network-first, cache `pipsqueak-v45`). `manifest.webmanifest`, `icons/`, `media/` (Pip layers, cage art, sprites, fonts, SVG icons).
- `art/`: source artwork and welcome video. `supabase/`: backend notes/config.
- `tests/test_app.py`: Python Playwright + axe walk-through, light and dark.
- `.github/workflows/pages.yml`: on push to `main`, runs the tests, then copies `index.html burrow.css manifest.webmanifest sw.js` into the site. A new runtime file must be added to that copy step.
- `design-iterations/`: exploration history. `AUDIT.md`, `design-baseline.json`, five early prototypes, `burrow-refined/`, and `integration/` (`skin.css`, `REBUILD-FROM-V2.md`, `PRESERVATION-AUDIT.md`, `ASSETS-PRODUCTION.md`, `tools/`). Read the integration docs before design work.
- `review-package/`: 123 light-mode screenshots (390x844 at 3x), gallery `index.html`, `manifest.json`, README, and `tools/capture.js` to regenerate them (`node capture.js light <port> <outdir> [stepRegex]`; needs Playwright).
- `.claude/skills/`: installed design skills (below).

## Key selectors and app internals
- Screens: Trip, Closet, Past trips tabs (`#tab-history`). `#tpick` trip switcher, `#tripsd` trips sheet, `#dlg` new/edit trip, `#setd` Settings, `#pkd` day-pack editor, `#leave` Heading out, `dialog.asheet` confirms, `#ctx` item menu, `#toast`, `#cheers`, `.ckl` / `#ckl` Day bag, Checkout sweep and kid list.
- Item stages: `pack`, `packed`, `get` (buy/prep); `last:true` is pack-last; `verdict:'no'` is unused. Trip phases: `pack`, `review`, `done`. Heading out appears only when the trip starts within about a day.
- Pip control: `window.__pip.api` (`rig`, `setP`, `face`, `run`, `idle`). His idle moves are random; use reduced-motion contexts for stable screenshots. An iPhone user-agent adds the `.ios` class.
- Android back closes the top sheet first (the app keeps its own history).

## Installed design skills (`.claude/skills/`)
`mobile-taste`, `mobile-design-review`, `mobile-design-system`, `mobile-nav-plan`, `mobile-redesign-app`, `mobile-redesign-screen`, plus `_shared/` references. They target React Native/Expo; on this project **adapt them to vanilla web and never generate RN/Expo code**. Their redesign skills are off-limits unless the user asks for a redesign. Plugin skills `apple-hig-skills:*` are also available for HIG evaluation (report only).

## Git checkpoints
Local tags (GitHub refuses tag pushes from cloud sessions, HTTP 403): `checkpoint/pre-burrow-integration`, `checkpoint/burrow-integration-attempt-1`, `checkpoint/pre-consistency-pass` (= `76dd0c5`), and `checkpoint/approved-burrow-production` (latest approved build). Key commits: `964d4b1` approved Burrow baseline, `1c18f8c` consistency pass, `2046345` review fixes. If tags are missing in a new clone, recreate from these commit ids.

## Workflow notes
- Serve locally with `python3 -m http.server`, test at 390x844 (iPhone profile, DPR 3). Fonts need network access to `fonts.googleapis.com`.
- Commit trailers: `Co-Authored-By: Claude <noreply@anthropic.com>` and the session URL when the harness provides one.
- The preview artifact for sharing is a copy of the app files; refresh it only when asked.
