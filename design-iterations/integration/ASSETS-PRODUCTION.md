> **Superseded in part.** This file was written for the first integration attempt (tag `checkpoint/burrow-integration-attempt-1`). The layout work was redone from the approved V2 prototype; see REBUILD-FROM-V2.md. The functional inventory below still holds.

# Higgsfield asset checklist: production integration (update)

This updates `design-iterations/burrow-refined/ASSETS.md` for the **integrated app**. The global rules in that file still apply:
- 720×834 master canvas (aspect 0.864).
- Feet 36 px above the bottom edge.
- Transparent backgrounds.
- WebP for stills; WebM VP9 alpha plus HEVC alpha `.mov` for motion.
- 24 fps on twos, snappy.
- Five cheek tiers.

The sections below cover only what changed or what production needs beyond the prototype.
**Every current file stays as a temporary asset until its replacement is delivered.** Nothing here alters Pip's design.

## Where assets plug in (production)

| Layer | Location | What to change |
|---|---|---|
| Pip and his cage | `PIPA` in `index.html`, next to `pipMarkup()` | One path per slot: `wave`, `walk`, `sleep`, `zz`, `part(name)`, `cageBack`, `cageFront` |
| Animation logic | `PIDLE`, `PTAP`, `PTILT`, `pipFeed` | Separate from gameplay and UI; swapping art never touches them |
| Gameplay | Packing and trip state | Calls the character layer at two points only: `packSq()` (sound) and `pipFeed()` (feed) |

## Framing rules for the home cage (new)

| Rule | Value |
|---|---|
| Room | Full-width band, **380 pt tall** plus the safe area. The cage art fits its height with no top or bottom crop, the same framing as onboarding |
| Cage art aspect | **4:3** (today 1600×1200). Deliver **2400×1800** (3× of a 600 pt-wide crop) |
| Horizontal safe area | The art is wider than the phone and **slides with Pip** (parallax 0.7× back wall, 1× wheel). Keep water bottle, wheel and bowl within the middle 78 % width |
| Pip's baseline | His feet sit **14 pt below** the room's bottom edge, with a 26 pt teal sheet over the bottom. About **20 % of Pip (legs and feet) is hidden** |
| Must stay visible | Ears, eyes, cheeks (to their full 1.42× size) and paws/arm: the **top 75 %** of the 720×834 canvas |
| Pip size | 172 pt wide on phones. The 720 px master covers 3×+ |

## A. Character: production slots to add or replace

| # | Slot (`PIPA`) / file | Today (temporary) | Purpose | Size / aspect | Duration · loop | Alpha | Format | Notes |
|---|---|---|---|---|---|---|---|---|
| P1 | `part(name)` · `pip-{tuft,earL,earR,arm,base,cheekL,cheekR,paw,nose,mouth,browL,browR,eyeL,eyeR}` | 14 rig layers, 640×741 | The live, expressive rig. It drives all 13 faces, idle, taps, walk lean and feeding | **720×834** each, **all layers on one shared canvas** (registered, not cropped) | Still layers | Yes | WebP (lossless) + PNG master | Keep each layer's pivot where it is today (`PPART` percentages). Cheeks must scale from their centre up to **1.42×** without clipping. Deliver the cheek layers with **20 % padding** around them |
| P2 | `wave` · `pip-s-wave` | 294×360 still sprite | **Wave toward the user** on arrival (`pipArrive`) and as an idle | 720×834 | **1.6 s one-shot**, start and end on idle | Yes | WebM+HEVC (WebP fallback) | Facing the viewer, right paw waving 3 times, a small bob on the second wave. Same baseline as idle so it swaps in place |
| P3 | `walk` · `pip-s-walk` → `pip-walk-r` + `pip-walk-l` | 466×360 still, flipped by CSS | **Tilt walk** and idle walks between water, middle and wheel | 720×834 | **0.6 s loop**, 2 steps a loop on twos | Yes | WebM+HEVC | Side-on walk cycle facing right. Facing left can stay a CSS flip (`--sf`) unless the art is asymmetric; if so, supply `-l`. The step length is unknown to the clip; the app moves him and adds a hop per step (300 ms) |
| P4 | `turn` · `pip-turn` **(new, optional)** | None (instant flip) | Turning round when the tilt changes direction | 720×834 | 0.2 s one-shot | Yes | WebM+HEVC | 3 drawings: side, three-quarter, front. Optional; without it the flip stays instant |
| P5 | `sleep` · `pip-s-sleep` | 432×360 | Nap on the wheel (`PIDLE.nap`) after 60 s idle | 720×834 | 3.0 s loop (breathing) | Yes | WebM+HEVC | Curled up. The app places him on the wheel's hub, so keep his visual centre at the canvas centre |
| P6 | `zz` · `pip-s-zz` | 88×90 | Floating z's while asleep | 180×180 (1:1) | 2.4 s loop | Yes | WebM or WebP | Three z's rising and fading |
| P7 | `pip.eat-{0..100}` (from ASSETS A7) | Rig: squash 360 ms plus cheek pop 260 ms | **Feeding** (every pack) | 720×834 | 0.7 s one-shot ×5 tiers | Yes | WebM+HEVC | Timing contract: the seed lands at **340 ms** after the tap. Gulp from 340 to 700 ms; cheeks pop at 700 ms. Must also read with the lower 20 % hidden (see Framing) |
| P8 | `face` · `face.webp` | 720×372 | Pip peeking over the active tab, and the speech toast | 720×372 (1.94:1) | Still | Yes | WebP | Head and cheeks only; the bottom edge is cut flat (he peeks over a bar) |
| P9 | `paw` · `paw.webp` | 120×123 | His paws gripping the tab bar | 120×120 | Still | Yes | WebP | Pair with P8 |
| P10 | Heading out · `suitcase.webp`, `suitcase-full.webp` | 370×560 | Pip sitting on the suitcase | **720×1090** (0.66:1), the whole suitcase in frame | Still, or 2.4 s loop (ASSETS A12/A13) | Yes | WebP / WebM+HEVC | No crop: the stage shows the whole suitcase |
| P11 | Onboarding sprites · `pip-sprite-{idle-1,idle-2,wave,thinking,sitting,surprised,thumbs-up,jump,celebrate,sleeping}` | Production stills | Onboarding steps and celebrations | 720×834 | Stills now; loops per ASSETS A1–A5, A9, A10 | Yes | WebP → WebM+HEVC | Same baseline and scale as P1 so moving between onboarding and home doesn't jump |

## B. Environment

| # | Slot / file | Today | Size / aspect | Alpha | Format | Notes |
|---|---|---|---|---|---|---|
| E1 | `cageBack` · `cage-back.webp` | 1600×1200 | **2400×1800, 4:3** | No | WebP q85, under 300 KB | Back wall, grid, bottle, bedding floor, bowl. The floor sits in the bottom 22 %; Pip's feet go behind the sheet below it |
| E2 | `cageFront` · `cage-wheel.webp` | 1600×1200 | 2400×1800, 4:3, registered to E1 | Yes | WebP / optional 4 s WebM loop (wheel spin) | A separate layer for parallax. The wheel hub is where the nap pose sits (`.581 × .616` of the layer) |
| E3 | Splash · `splash.webp` | 752×1344 | 1290×2796 (iPhone portrait) | No | WebP | Unchanged; optional repaint in the teal palette |
| E4 | Welcome · `welcome(.mp4/.jpg/-dark)` | 720×786 video | 1080×1180 | No | MP4 H.264 + poster JPG, light and dark | Kept as is. A replacement should match the Burrow palette |

## Delivery checklist

- [ ] All Pip poses on one **720×834** canvas with one baseline, so slot swaps don't jump.
- [ ] Rig layers registered to each other (P1); cheeks padded for 1.42×.
- [ ] Walk and wave start and end on the idle pose.
- [ ] The feed clip matches the 340 / 700 ms timing.
- [ ] Every clip has a WebM (VP9 alpha) **and** an HEVC-alpha `.mov`, plus a WebP still fallback for Reduce Motion.
- [ ] Cage art at 4:3 with key props inside the middle 78 %; floor in the bottom 22 %.
- [ ] Light and dark variants where the art has a background (E3, E4).
