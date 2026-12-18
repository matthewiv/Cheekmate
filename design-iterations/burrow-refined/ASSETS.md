# Pip asset production checklist (Higgsfield brief)

Final character, environment and animation assets for the refined Burrow. Today every slot holds a **temporary** asset (the app's existing sprites, rig and cage art). Nothing below changes Pip's design: same proportions, palette, cheek shape and line style as the current artwork.

## How assets plug in

All character art is addressed by **slot name** in one registry (`shared/pip-stage.js`, `ASSETS`). To swap a placeholder, change its `kind` and `src`; no layout or game code changes.

```js
'pip.eat-50': { kind: 'video', src: 'pip-eat-50.webm', srcAlt: 'pip-eat-50.mov', loop: false, ms: 700 },
'pip.hello':  { kind: 'sprite', src: 'pip-hello.webp' },
```

## Rules for every character asset

| Rule | Value |
|---|---|
| Canvas | **720 × 834 px** (aspect **0.864**, the same as the current 640 × 741 rig) for every full-body Pip. One canvas size for every pose means poses can swap in the same slot with no jump. |
| Baseline | Feet on the same line in every file: **36 px above the bottom edge**, body centred horizontally. |
| Scale | Pip's head is the same size in every pose (match `pip-base.webp`). Only the pose changes. |
| Display size | 58 pt (compact bar) to 240 pt (welcome). The 720 px master covers 240 pt at 3×. |
| Background | **Transparent** (alpha), no baked shadow. The UI draws the floor and shadows. |
| Still formats | **WebP with alpha** (lossless or q90) for delivery, plus a PNG master. |
| Motion formats | **WebM (VP9 with alpha)** plus **HEVC with alpha (.mov, `hvc1`)** for iOS and Safari. Keep a PNG-sequence master at 24 fps. Keep each clip under 400 KB where possible. |
| Animation style | **Snappy, not floaty.** Animate on twos (12 drawings a second at 24 fps) with held key poses, quick anticipation, short overshoot and no long ease-outs. Typical moves are 120–300 ms. |
| Loops | Loops must be seamless: first frame equals last. One-shots start and end on the neutral idle pose, so they can cut back to idle without a jump. |
| Cheeks | Cheek size is a game value (0–100 % fullness). Supply eating clips at **5 fullness tiers: 0, 25, 50, 75, 100 %**. The slot will pick the nearest tier, and the cheeks can still scale a little between tiers. Today the layered rig does all of this. |

## A. Character: Pip

| # | Slot / file | Purpose | Where it appears | Size and aspect | Duration and loop | Alpha | Format | Pose, expression, movement |
|---|---|---|---|---|---|---|---|---|
| A1 | `pip.hello` · `pip-hello` | First impression | Onboarding 1 (Welcome) | 720×834 | 2.0 s **loop** | Yes | WebM+HEVC (WebP still) | Standing, big open smile, waves with the right paw: 3 waves, then a held beat. Small ear flick on the second wave. |
| A2 | `pip.where` · `pip-where` | Thinking about the destination | Onboarding 2, beside the postcard prop | 720×834 | 2.4 s loop | Yes | WebM+HEVC | Paw on chin, eyes up-left towards the postcard (screen left). Mouth pursed. One head tilt per loop. |
| A3 | `pip.when` · `pip-when` | Counting the nights | Onboarding 3, beside the calendar | 720×834 | 2.4 s loop | Yes | WebM+HEVC | Sitting, counting on his paw, glancing up-right to the calendar (screen right). |
| A4 | `pip.type` · `pip-type` | Excited about the trip type | Onboarding 4, beside the luggage tag | 720×834 | 1.6 s loop | Yes | WebM+HEVC | Surprised-happy: eyes wide, paws up near the cheeks, small bounce. |
| A5 | `pip.who` · `pip-who` | Welcoming companions | Onboarding 5, under the name bunting | 720×834 | 2.0 s loop | Yes | WebM+HEVC | Two-paw wave towards the viewer, a happy squint. |
| A6 | `pip.live` idle · `pip-idle-{0,25,50,75,100}` | Alive while waiting | Trip room (full and compact), cheek lesson | 720×834 | 3.4 s loop | Yes | WebM+HEVC, 5 tiers | Neutral stand. A blink at about 1.2 s, a whisker twitch, a tiny double bob at 2.9 s; otherwise still. The cheeks match the tier. |
| A7 | `pip.eat` · `pip-eat-{0,25,50,75,100}` | **Signature: being fed** | Every pack (tap or swipe), the cheek lesson, Heading out | 720×834 | **0.7 s one-shot** | Yes | WebM+HEVC, 5 tiers | 0–120 ms: mouth opens and he leans towards the incoming item (anticipation). 120–240 ms: gulp, squash (body 90 % tall). 240–480 ms: two quick chews, cheeks **pop** one tier bigger with an overshoot. 480–700 ms: satisfied blink back to idle. The item reaches his mouth at 340 ms, so the clip starts 220 ms before impact. |
| A8 | `pip.poke` · `pip-poke` | Reacts when tapped | Tap Pip on the Trip screen | 720×834 | 0.35 s one-shot | Yes | WebM+HEVC | Startled hop (+8 % height), both ears flick out, back to idle. |
| A9 | `pip.hop` · `pip-hop` | Small milestone | Group finished, halfway (Character first) | 720×834 | 0.6 s one-shot | Yes | WebM+HEVC | Jump with fists up, a wink, landing squash. |
| A10 | `pip.cheer` · `pip-cheer` | Big milestone | Main list done, everything packed | 720×834 | 0.9 s one-shot | Yes | WebM+HEVC | Arms up, eyes closed in joy, a little spin or shimmy, cheeks at 100 %. |
| A11 | `pip.full` idle · `pip-full-idle` | Stuffed state | Trip room at 100 % | 720×834 | 3.0 s loop | Yes | WebM+HEVC | Very round cheeks, content half-closed eyes, a slow pat on the belly. One small "hic" bounce per loop. |
| A12 | `pip.out` · `pip-out` | Waiting by the door | Heading out (not done) | 720×834 incl. suitcase | 2.4 s loop | Yes | WebM+HEVC | Sitting on the closed suitcase, sunglasses pushed up, tapping a foot, looking at the list. |
| A13 | `pip.out-full` · `pip-out-full` | Ready to go | Heading out (all packed) | 720×834 incl. suitcase | 2.0 s loop | Yes | WebM+HEVC | Cheeks full, sunglasses down, thumbs up, suitcase straps buckled. |
| A14 | `pip.lockup` · `pip-lockup` | Trip complete | "Lock up" button | 720×834 | 1.2 s one-shot | Yes | WebM+HEVC | Hops off the suitcase, grabs the handle, rolls it off-screen right. |
| A15 | `pip.explorer` · `pip-explorer` | Empty state | Past trips (no trips) | 720×834 | Still (optional 3 s loop) | Yes | WebP | Current explorer outfit (pith helmet, map, backpack), reading the map. Optional loop: turns the map. |
| A16 | `pip.face-*` · `pip-face-{happy,stuffed,wow}` | Avatar in toasts and speech | Toast, milestone speech | 360×186 (1.94:1, like `face.webp`) | Still | Yes | WebP | Head and cheeks only: happy (default), stuffed (milestones), wow (all packed). |
| A17 | `pip.mini` · `pip-mini-{tier}` (optional) | Legible at 58–74 pt | Compact room bar | 360×360 (1:1) bust | Matches A6 and A7 | Yes | WebM+HEVC | A bust crop with a slightly bigger head and simpler whiskers, so the cheek size still reads when small. If skipped, the full-body clips are used. |
| A18 | `pip.skip` · `pip-skip` (optional) | Light reaction to Skip | Swipe left or "Not needed" | 720×834 | 0.4 s one-shot | Yes | WebM+HEVC | A small shrug, eyebrows up, not sad. |

## B. Environment (the burrow)

| # | Slot / file | Purpose | Where it appears | Size and aspect | Duration and loop | Alpha | Format | Notes |
|---|---|---|---|---|---|---|---|---|
| B1 | `room.back` · `room-back` | Room interior (wall, cage, bedding) | Onboarding rooms, Trip room | **1290 × 1400** (0.92:1) | Still | No | WebP q85, under 250 KB | The room **collapses from the top**, so keep the floor and bedding in the bottom 30 % and nothing important in the top 25 %. Pip stands at about 63 % across and 88 % down. Leave the wall area left and top-right clear for props and the speech bubble. |
| B2 | `room.front` · `room-front` | Wheel and foreground objects | Over the back wall, behind Pip | 1290 × 1400 | Still (optional 4 s loop: the wheel turns when Pip is full) | Yes | WebP / WebM | A separate layer, so it can move a little on scroll. |
| B3 | `room.fore` · `room-fore` (optional) | Bedding in front of his feet | In front of Pip | 1290 × 300 strip | Still | Yes | WebP | Gives depth. Must not cover his feet for more than 10 %. |
| B4 | `prop.postcard` · `prop-postcard` | Destination | Onboarding 2 onward, Character-first Trip room | 300 × 300, card ~240 × 200 | 0.28 s pin-in pop | Yes | WebP (+ optional WebM) | A blank postcard pinned with a red pin. **Leave a clear text area**: the app writes the destination live. |
| B5 | `prop.calendar` · `prop-calendar` | Nights | Onboarding 3 onward | 200 × 240 | Pop-in | Yes | WebP | A small wall calendar with a red header strip and a blank number area (the app writes "3 nights"). |
| B6 | `prop.luggage-tag` · `prop-tag` | Trip type | Onboarding 4 onward (Character first) | 260 × 140 | Pop-in | Yes | WebP | A gold luggage tag with a string and a blank area for the icon and label. |
| B7 | `prop.bunting` · `prop-bunting` | People on the trip | Onboarding 5 onward (Character first) | 600 × 140, a 3-flag repeat | Gentle 2 s sway loop (optional) | Yes | WebP / WebM | Pennant flags on a string, alternating gold, coral and white, each with a blank area for an initial. |
| B8 | `out.backdrop` · `out-doormat` | Heading out stage | Behind the suitcase Pip | 900 × 500 | Still | Yes | WebP | A doormat and the bottom of a front door. Replaces the gold disc and ellipse shadow. |

## C. Effects

| # | Slot / file | Purpose | Where it appears | Size | Duration | Alpha | Format | Notes |
|---|---|---|---|---|---|---|---|---|
| C1 | `fx.seed` · `fx-seed-{group}` (optional) | The flying item | Item → Pip's mouth on every pack | 108 × 108 (1:1) | The arc is code-driven (340 ms); optional 4-frame spin | Yes | WebP | One "food-ified" token per group (clothes, toiletries, tech…), styled as a seed or nibble with the group icon. Today it's a gold disc with the item icon. |
| C2 | `fx.crumbs` · `fx-crumbs` | Gulp sparkle | At the mouth on gulp (Character first) | 240 × 240 | 0.38 s one-shot | Yes | WebM / WebP sequence | 4–6 crumbs burst outwards and fall. Today these are CSS dots. |
| C3 | `fx.confetti` · `fx-confetti` | All packed | Heading out → all packed | 1170 × 1170 | 1.2 s one-shot | Yes | WebM+HEVC | Seed-shaped confetti in gold, coral and teal. |

## Production order (highest impact first)
1. **A7 eat** (5 tiers) and **A6 idle** (5 tiers): the signature loop.
2. **B1 / B2** room layers, art-directed for the collapsing crop.
3. **A1–A5** onboarding poses and **B4–B7** props.
4. **A10 cheer**, **A12–A14** Heading out.
5. Others as time allows.
