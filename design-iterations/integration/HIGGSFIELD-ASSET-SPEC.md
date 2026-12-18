# Higgsfield asset specification (character and environment)

Technical handoff for replacing Pip and the cage art without touching the interface. Written against the polished build on `claude/sleepy-hamilton-btrb9d`. It supersedes the framing numbers in `ASSETS-PRODUCTION.md` (written before the V2 rebuild removed the cage parallax).

**Part 1** is what the app does today, checked against `index.html` and `burrow.css`. **Part 2** is recommendations only; nothing in Part 2 is implemented.

---

## Part 1 · Current implementation (verified)

### 1.1 Asset inventory

Sizes are intrinsic pixels. "Rendered" is CSS px at a 390 px wide phone.

| File (`media/`) | Format · size | Purpose | Where it appears | Rendered |
|---|---|---|---|---|
| `pip-{tuft,earL,earR,arm,base,cheekL,cheekR,paw,nose,mouth,browL,browR,eyeL,eyeR}.webp` | WebP alpha · 640×741 each, all registered on one canvas | The live rig (14 layers) | Trip screen cage | 200 px wide (full room), 74 px (compact room) |
| `pip-s-wave.webp` | WebP alpha · 294×360 | Whole-body wave sprite | Trip cage: arrival wave, idle wave | Same box as the rig |
| `pip-s-walk.webp` | WebP alpha · 466×360 | Side-on walk sprite, faces left; mirrored with CSS `--sf` | Trip cage: idle walks, tilt walking | Same box as the rig |
| `pip-s-sleep.webp` + `pip-s-zz.webp` | WebP alpha · 432×360, 88×90 | Nap pose on the wheel, floating z | Trip cage: nap | Sleep sprite scaled 0.88; z at 55.1 % / 5.8 %, 20.4 % wide |
| `pip-sprite-{idle-1,idle-2,thinking,wave,thumbs-up,jump}.webp` | WebP alpha · 318×360 | Onboarding poses (one per step) | Onboarding steps 1–6 | `--v-onb-pip`: clamp(150px, 40vw, 186px) wide |
| `pip-sprite-wave.webp` | as above | Hello screen pose | Welcome ("Hi, I'm Pip!") | as above |
| `pip-sprite-{celebrate,sitting,surprised,sleeping}.webp` | as above | Bundled, **not referenced** by the app | none | none |
| `pip-wave.webp` | WebP alpha · 213×260 | Small waving Pip | First-run coach tip | 48×48 |
| `pip-empty.webp` | WebP alpha · 193×260 | Pip with a map | Past trips empty state | 140 px wide |
| `suitcase.webp`, `suitcase-full.webp` | WebP alpha · 370×560 | Pip on the suitcase (cheeks empty / full) | Heading out | about 200 px tall (aspect 370:560) |
| `face.webp` | WebP alpha · 720×372 | Head only | Toast icon (40×21) and the tab-bar peek (`.tpip`, hidden in Burrow) | 40×21 |
| `paw.webp` | WebP alpha · 120×123 | Paws on the tab bar | Hidden in Burrow (`.tabs .tpip`) | none |
| `cage-back.webp` | WebP · 1600×1200 (4:3), no alpha | Back wall, grid, bottle, bedding, bowl | Trip room, onboarding room, hello | See 1.4 |
| `cage-wheel.webp` | WebP alpha · 1600×1200, registered to `cage-back` | Wheel layer | Same places | Same box as `cage-back` |
| `cage-bg.webp` | WebP · 1200×900 | **Not referenced** | none | none |
| `splash.webp` | WebP · 752×1344 | Launch splash | App start | Full screen |
| `welcome(.mp4/.jpg)`, `welcome-dark(.mp4/.jpg)` | MP4 + JPG · 720×786 | Older welcome video | Kept in code; the Burrow hello screen replaced it | none in the current flow |
| Inline SVG `HAM()` | Vector, drawn in code (`viewBox 0 0 120 110`, `--c` = cheek fill 0–1) | Small hamster | Cheeks-full card, Day bag / Checkout sweep header, empty and "All in" list placeholders | 150×138 (cards), 140 (lists) |

Every Trip-cage path is looked up in one place, `PIPA` (`index.html`, next to `pipMarkup()`), so a file can be swapped without touching layout or logic. Onboarding sprite paths are built in `onbHTML()` / `welcomeHTML()` as `media/pip-sprite-${pose}.webp`. The suitcase paths are `SUIT0` / `SUIT1`.

### 1.2 Character rig (Trip screen)

- **Structure** (`pipMarkup()`): `.piprig` > three whole-body sprites (`.spr.pwv` wave, `.spr.pwk` walk, `.spr.pslp` sleep with `.zi`) + `.pipbob` > `.piplean` > `.pipsq` > `.pipbr` > 14 `.pt` layers. A sprite and the rig are never visible together: classes `sh-wave`, `sh-walk` and `sh-sleep` swap them.
- **Rig box**: designed at `PW = 172` px wide, `PH = PW × 1910/1650` (aspect 0.864). The 640×741 layers match that aspect.
- **Layer order and pivots** (`PPART`: name, z-index, pivot x %, pivot y %): tuft 1 (42.42, 9.53) · earL 1 (19.7, 19.11) · earR 1 (64.55, 15.97) · arm 2 (69.58, 58.9) · base 3 · cheekL 4 (18.18, 42.93) · cheekR 4 (73.33, 36.13) · paw 5 (35.3, 71.3) · nose 6 (46.97, 33.09) · mouth 7 (46.67, 37.7) · browL 8 (30.3, 19.63) · browR 8 (56.48, 17.02) · eyeL 9 (31.21, 29.32) · eyeR 9 (57.76, 26.44). A replacement layer must keep these pivots or the expressions will warp.
- **Faces** (`PFACE`): neutral, soft, happy, excited, curious, surprised, sleepy, confused, content, embarrassed, playful, huff, drink. All are made by moving, scaling and rotating the layers above (lids, eye scale, brow offset/rotation, mouth scale, cheek scale, ear rotation). There is no per-face artwork.
- **Cheeks**: one scale, `--ch = 1 + 0.42 × packed fraction` of the main list (pack-last and buy items excluded), so 1.00 to **1.42**. 0.26 s spring transition. The cheek layers must fit 1.42× without clipping.
- **Size and anchor**: `scale = (200 − 126 × k) / 172`, origin bottom centre, where `k` (`--v-k`) runs 0 → 1 as the page scrolls 260 px (room collapses from 380 to 120 px). Full: **200 px wide**, compact: **74 px**.
- **Horizontal position**: `left = pipPL(p) %`, `translate(-50%)`. `p` is 0 (water bottle) · 0.5 (middle) · 1 (wheel). `pipPL`: 34 % → 63 % for p 0–0.5, 63 % → 72 % for p 0.5–1. Compact: 52 px from the left.
- **Vertical position and occlusion**: `bottom: -14px` at full size. The teal sheet (`.scenebar::after`, 22 px, radius 22) is drawn **over** him, so his feet and lower legs are always hidden (about the bottom 20 % of the rig box). This occlusion is approved and must stay.
- **Facing**: the rig faces the viewer. The walk sprite is drawn facing left and mirrored by `--sf` (−1 when walking right).

### 1.3 Animations (Trip screen) · trigger, timing, loop

All are code-driven transforms on the rig or a single still sprite; **no frame animation exists**. Reduced motion (`pipRM()`) disables idles, arrival, feeding flight and walking.

| Behaviour | Trigger | Timing | Loop | Start / end | Implementation |
|---|---|---|---|---|---|
| Blink | Timer every 2.2–5.8 s; 20 % double blink | 170 ms | Repeats | Rig, eyes open → open | Lid scale on `eyeL/eyeR` |
| Idle picks | Every 2.2–6.5 s when nothing else runs (`pipLoop`, `pipPick`) | 0.9–3.4 s each | Random, weighted, no repeat of the last two | Neutral → neutral | `PIDLE`: stand, curious, cheeks, look, bounce, paw, arm, sleepy, wave, stretch, sniff, drink (at bottle), wheel (at wheel), walk (after 16 s still) |
| Wave (arrival) | First Trip render per session, after 600 ms (`pipArrive`) | 1.6 s (idle wave 1.9 s) | One shot | Rig → wave sprite → rig | `sh-wave` shows `pip-s-wave`, 420 ms bob + arm swing |
| Walk (idle) | Idle pick after 16 s without walking | ~2.8 s per half cage | One shot | Rig → walk sprite → rig at a new `p` | `sh-walk` shows `pip-s-walk`; the app moves `p` and hops |
| Tilt walk | Device orientation, when "Tilt moves Pip" is on (`PTILT`, `pipTiltFrame`) | Continuous, per frame | While tilting | Walk sprite while moving, rig when still | Same sprite; `p` driven by gravity |
| Taps | Tapping Pip (`pipTap`) | 0.8–2.6 s | One shot | Neutral → neutral | `PTAP`: excited, surprised, extra, startled, shake, huff |
| Doze | No user input for 60 s | Holds | Until input | Rig with lids nearly closed | `PIDLE.doze` |
| Nap | Room scrolls out of view (45 % chance) | Holds | Until visible and touched | Jumps to the wheel (p = 1), sleep sprite + rising z | `PIDLE.nap`, `sh-sleep`, nap point `.581 × .616` of the wheel layer |
| Feeding | Packing an item (`pipFeed`) | Seed flight 340 ms → squash 360 ms → cheeks grow (0.26 s) | One shot | Content face → happy | A gold `.pseed` flies from the row to `mouth`; if Pip is off screen the cheeks just grow |
| Bob (onboarding) | Always | 3.2 s | Loop | Same pose | `.v-bob` translateY −3 % |

Not implemented today: a chewing cycle, a separate celebration animation in the cage (the "Cheeks full" card uses the inline SVG hamster with confetti dots), departure motion (Heading out shows the suitcase stills), any onboarding character motion beyond the bob.

### 1.4 Environment (cage)

- **Trip room** (`.scenebar.v-room`): full width, **380 px tall + top safe area**, collapsing to 120 px on scroll. The quest card and list start under it (`margin-top: 380px + safe − 1px`).
- **Art layout**: both cage layers use the same box: width `max(100vw, (380 + safe) × 4/3)`, centred, top `= (room − width × 0.75) × 0.38`. On a 390 px phone the art is **507 × 380 px**, cropped about 58 px on each side; on wider phones it is cropped top and bottom instead. There is **no parallax** (removed in the V2 rebuild).
- **Ground**: the bedding floor is the bottom ~22 % of the art; Pip stands on it with his lower body behind the teal sheet.
- **Onboarding room**: `cage-back` + `cage-wheel` as CSS backgrounds, `center 38% / cover`, height clamp(290px, 46vh, 400px); hello screen 64vh. Pip sprite centred, 8 px from the bottom.
- **Keep clear for interface** (Trip room, from the top): 8–52 px trip switcher (left) and settings (right); speech bubble at 64 px, 16 px from the left, up to 52 % wide; postcard prop 16 px from the right at 66 px, 84 px wide; calendar prop at 108 px from the right, 70 px down, 54 px wide; the compact bar's meter at 102 px from the left, 60 px down.
- **Trip-type variations**: only the props change (postcard icon and destination, nights calendar, onboarding bunting and type tag). The cage art is the same for every trip type.

---

## Part 2 · Recommendations for the new art (not implemented)

1. **One master canvas for every Pip pose**: keep the 0.864 aspect (for example 720×834), the same baseline and scale across rig layers, wave, walk, sleep, onboarding poses and suitcase, so swapping a file never makes him jump.
2. **Rig layers**: deliver all 14 layers registered on the same canvas (not cropped), lossless WebP plus PNG masters, keeping the pivots in 1.2. Pad the cheek layers so 1.42× never clips.
3. **Occlusion**: design every Trip-cage pose to read with the bottom ~20 % hidden. Eyes, cheeks, ears and paws should sit in the top 75 %.
4. **Sprites → clips (optional)**: if wave, walk, nap and feeding become real animation, use WebM VP9 with alpha plus HEVC-with-alpha `.mov` for Safari, with a WebP still for Reduce Motion. Start and end on the idle pose. Keep the feeding contract: the seed lands 340 ms after the tap, the cheeks pop at about 700 ms.
5. **Walk**: a right-facing cycle that the app mirrors is enough unless the design is asymmetric; then deliver both directions.
6. **Cage**: 2400×1800 (4:3) for 3× screens, WebP around quality 85, ideally under 300 KB per layer. Keep the bottle, wheel and bowl inside the middle 78 % of the width, and the floor in the bottom 22 %. Keep the wheel on its own alpha layer; the nap point is `.581 × .616` of that layer.
7. **Lighting and perspective**: one light direction (top left in today's art) and the same eye-level, slightly-above perspective for Pip, the cage and the suitcase.
8. **Inline SVG hamster** (`HAM()`): if it is replaced with art, it needs cheek-fill states from empty to full (it is driven by `--c` 0–1 today).
9. **Future clothing, accessories, cage decorations**: keep the head, ears and body on separate layers with the current pivots so items can attach later. Reserve the cage's back-wall area for decorations, but keep the interface zones in 1.4 clear. None of this is implemented.
10. **Housekeeping**: `cage-bg.webp`, the four unreferenced `pip-sprite-*` poses and `welcome*.mp4/jpg` appear unused by the current flow. Remove them once the art lands, after confirming nothing else references them. (`fraunces.woff2` / `figtree.woff2` are interface fonts, not art: older CSS still names them, for example the small “z” in the doze state.)
