# Pipsqueak · Direction 2 "The Burrow" · Design Review Package

> **What this is.** A self-contained description of one of five exploratory design directions for *Pipsqueak*, a packing-list PWA with a hamster mascot named Pip. It is written so a designer or an AI assistant can evaluate the design **without opening the prototype or the original Claude artifact**.
>
> **Status.** Exploration only. Nothing in the production app (`index.html`, `sw.js`, `media/`, etc.) was changed. The prototype is vanilla HTML/CSS/JS in `design-iterations/2-burrow/` and shares an engine (`design-iterations/shared/`) with the other four directions.
>
> **Contents of this folder**
>
> | Path | What it is |
> |---|---|
> | `REVIEW.md` | This document |
> | `overview-onboarding.png`, `overview-app.png`, `overview-states.png` | Contact sheets (all screens at a glance) |
> | `screens/*.png` | 22 individual screenshots, 390 × 844 CSS px at 2× (780 × 1688 px) |
> | `source/2-burrow-index.html`, `source/core.js`, `source/core.css` | Snapshots of the exact source reviewed (≈ 51 KB total) |
>
> **How the screenshots were made.** Headless Chromium, iPhone-sized viewport (390 × 844, 2× DPR, touch), fonts loaded from Google Fonts, each state reached through the prototype's hash seeds (`#hello`, `#trip`, …) or by real clicks and pointer drags. Console errors: none.

---

## 0. One-paragraph summary

The Burrow turns the Trip screen into a small game. Pip lives in an illustrated cage-room (powder-blue wall, wire cage, wheel) at the top of every screen and speaks through a speech bubble. Below it, a deep-teal "quest board" holds a goldenrod progress meter ("0 / 18 in Pip's cheeks") and the checklist as chunky white tiles with 3D "pressable" check buttons. Everything is rounded, tactile, and high-contrast on teal; goldenrod is reserved for primary actions and progress. Pip's cheeks physically grow as items are packed. It is the most *game-like* and most Pip-centric of the five directions (design dials: expression 7, motion 6, density 6).

**Concept in one line:** *"Pip lives in his room at the top of every screen; the checklist below is a cozy game board."*

---

## 1. Context a reviewer needs

### 1.1 The product
- **Pipsqueak**: a trip-packing PWA (single-file vanilla HTML/CSS/JS, installable on iPhone, to be wrapped later with Capacitor). A mascot, **Pip** (a cartoon hamster), "keeps the list in his cheeks": cheeks visibly fill as you pack.
- **Core model.** A trip has a destination, leave date, nights, trip type (flight / road trip / camping / train / cruise), and people (you + adults + kids). A starter list is generated per trip. Each item is in one **stage**: `pack` (to pack), `packed`, `get` (needs buying/prep), or `skip` (not needed). An item may be flagged **pack last** (grab it on the way out the door: toothbrush, charger, keys, ID).
- **Existing production navigation** (kept unchanged by this direction): three tabs, **Trip · Closet · Past trips**. Heading out is a full-screen overlay. Packing gestures: *tap the ring to pack*, *swipe right to pack*, *swipe left to skip*, tap the row for options.

### 1.2 Constraints the design had to respect
- Vanilla HTML/CSS/JS only. No framework, no build step, no React Native.
- **Nunito for headlines, Nunito Sans for body**, loaded from Google Fonts.
- Pip's artwork reused as-is. Gameplay mechanics and functionality preserved.
- Production app untouched; the prototype is isolated.

### 1.3 Same content in all five directions
All five directions render the same data and mechanics from one shared engine; only layout, visuals and component styling differ. That means any difference you see here is a *design* difference, not a content difference.

### 1.4 Sample data used in the screenshots
Trip: **Orlando**, flight, leaving **tomorrow**, **4 nights**. People: **Matt** (you), **Danielle** (adult), **Ava** (kid). That yields **28 starter items**: **18 on the main list** + **10 "pack last"** (the list screenshot, taken during onboarding with 3 nights, also says 28).

---

## 2. Screen inventory

| # | Screen | Hash seed | Screenshot |
|---|---|---|---|
| 1 | Onboarding 1 · Hello | `#hello` | `screens/01-onb-hello.png` |
| 2 | Onboarding 2 · Where | `#where` | `screens/02-onb-where.png`, `02b-…filled.png` |
| 3 | Onboarding 3 · When | `#when` | `screens/03-onb-when.png` |
| 4 | Onboarding 4 · Trip type | `#type` | `screens/04-onb-type.png`, `04b-…camp.png` |
| 5 | Onboarding 5 · Who | `#who` | `screens/05-onb-who.png` |
| 6 | Onboarding 6 · Starter list | `#list` | `screens/06-onb-list.png` |
| 7 | Trip (0%) | `#trip` | `screens/10-trip-empty.png`, `10b-trip-scrolled.png` |
| 8 | Trip (≈55%) | `#half` | `screens/11-trip-half.png` |
| 9 | Trip (main list done) | `#full` | `screens/12-trip-full.png` |
| 10 | Heading out overlay | `#out` | `screens/13-heading-out.png` |
| 11 | Closet | `#closet` | `screens/14-closet.png` |
| 12 | Past trips (empty state) | `#history` | `screens/15-past-trips.png` |
| 13 | Options sheet | (tap ⋯) | `screens/16-options-sheet.png` |
| 14 | Packing feedback (toast + undo) | (tap a row) | `screens/17-pack-flying.png`, `17b-pack-toast.png` |
| 15 | Person filter | (tap a name) | `screens/18-filter-person.png` |
| 16 | "In Pip's cheeks" drawer | (open drawer) | `screens/19-packed-drawer.png` |
| 17 | Swipe-to-pack / swipe-to-skip | (drag a row) | `screens/20-…pack-armed.png`, `21-…skip-armed.png` |

**Contact sheets:** onboarding ![onboarding](overview-onboarding.png)

![app screens](overview-app.png)

![states](overview-states.png)

---

## 3. Screen-by-screen breakdown

General layout rule used on every screen: **a fixed illustrated "room" on top, a rounded sheet that overlaps the room by 26 px below it** (`margin-top:-26px`, top corners 30 px). The sheet is **cream** during onboarding and **deep teal** on the Trip board. The bottom tab bar appears only on the three main tabs.

### 3.1 Onboarding

Common structure (steps 2–6): room (height `clamp(230px, 38vh, 330px)` → ≈ 321 px at 844 high) with a Pip sprite standing in the cage, **then** a cream panel containing: a 5-segment progress bar, an H1, the step's controls, and an action row pinned to the bottom (square **Back** button + full-width **Continue**). Room is `aria-hidden` on these steps.

| Step | Headline | Pip pose | Controls | Primary button |
|---|---|---|---|---|
| 1 Hello | "Hi, I'm Pip!" + teal "Your packing pal." | Wave (large, bobbing) | none; sub-copy "Tell me about the trip and I'll pack the list." | **Let's pack** |
| 2 Where | "Where are we off to?" | Thinking | Text field "Going to" (placeholder *e.g. Orlando*) | **Continue** (disabled until text is entered) |
| 3 When | "When do we leave for Orlando?" | Thinking | Chips *Tomorrow / This weekend / Pick a date*; **Nights** stepper (− 3 +) with live date range "Sat, Dec 19 to Tue, Dec 22" | Continue |
| 4 What kind | "What kind of trip?" | Thinking | 3-column tiles: Flight, Road trip, Camping, Train, Cruise | Continue |
| 5 Who | "Who's coming along?" | Wave | "You" name field (Matt), "Anyone else?" removable chips (*Danielle*, *Ava kid*), "Their name" field + **+ Adult** / **+ Kid** | Continue, or **Just me** if nobody added |
| 6 List | "28 things for Orlando." + teal "I've got room." | Thumbs-up | Read-only summary: one card per group that has main-list items (icon, group name, item names): 5 for this flight trip. *Documents* is not listed because all of its items are pack-last | **Start packing** (sticky at the bottom) |

Details per screen:

**1 · Hello** (`01-onb-hello.png`). The room is *tall*: `58vh` (≈ 490 px), with Pip at `clamp(190px, 56vw, 250px)` waving, bobbing gently. The cream panel (30 px top radius) overlaps the room, holds the centred H1 (second line teal), the one-sentence sub-copy, and one big gold button. No progress bar, no Back. Purpose: introduce the character and promise, with a single action. This restores the character introduction that the audit found missing from the current welcome (finding F-014).

**2 · Where** (`02-onb-where.png`). Progress bar 1/5 filled. Label "Going to" in teal Nunito 900; input is 58 px tall, white, rounded 18 px, with a hard inset ring and a 4 px offset bottom shadow (same "pressable" language as buttons). Continue is a flat grey-teal **disabled** state until the user types (3.15:1, WCAG-exempt as disabled). Enter key advances.

**3 · When** (`03-onb-when.png`). The headline interpolates the destination. Date chips are 56 px tall, equal width, selected = teal fill + white text + darker bottom edge. The stepper uses two 56 px **gold** square buttons with 3D edges and a 1.8 rem count. A hint line shows the computed date range. *Pick a date* is a chip only: the prototype does not open a date picker (it sets "leave in 9 days").

**4 · Trip type** (`04-onb-type.png`, `04b-onb-type-camp.png`). Five tiles, 3 per row, 92 px tall: a 44 px rounded icon well (light teal) over a label. Selected tile fills teal, icon well goes translucent white. The choice changes the starter list (Road trip adds *Car* items, Camping adds *Outdoors*, Cruise adds *Cruise* and *Beach*) and the Trip header's icon. The last row is left-aligned with two tiles (Train, Cruise), a minor visual imbalance.

**5 · Who** (`05-onb-who.png`). "You" is pre-filled. People chips are white pills with an × (44 × 44 target). A kid is tagged with a small "kid" label, and kids get the *Kids* list group. **+ Adult / + Kid** use the typed name or default to "Plus one" / "Kiddo". Pressing Enter in the name field adds an adult.

**6 · List** (`06-onb-list.png`). Headline gives the count and Pip's reassurance. 5 group rows (Clothes, Toiletries, Tech, Health, Kids): 44 px icon well, group name (Nunito 900), comma-joined item names (Nunito Sans, 13.8 px). The **Start packing** button is `position:sticky` to the bottom so it stays reachable on a long list. Tapping it builds the trip and moves to the Trip tab.

### 3.2 Trip (main screen)

Three bands, top to bottom (`screens/10-trip-empty.png`):

1. **Room** (300 px high at 844): the cage wall image, the wheel layer, **Pip's layered rig** (150 px wide), a **speech bubble** (top-left, max 58 % width) with Pip's status line, and the **room toolbar**: *trip switcher pill* ("Orlando ⌄", left) and *settings icon button* (right), both 44 px, translucent white.
2. **Quest card** on the board (dark teal `#0c4a50`, 22 px radius): gold 44 px icon tile (trip-type icon), "**Orlando · Tomorrow**", sub-line "4 nights · Flight", and a **progress meter**: a white 30 px capsule with an inset goldenrod fill and centred label "**0 / 18 in Pip's cheeks**".
3. **List area**:
   - Calendar-icon heading in white: "**18 things left to pack!**" (becomes "**Main list done!**" at 100 %).
   - **Person filter chips** (only if 2+ people): *Everyone · Matt · Danielle · Ava*, horizontally scrollable. Selected = white fill, teal text, drop edge.
   - **Group sections**: small uppercase label (e.g. `CLOTHES`) then white **tiles** (22 px radius, 4 px hard shadow). Each tile: 48 px icon well, **item name** (Nunito 800, 17 px), small "who" line ("Matt · Danielle · Ava"), optional **qty pill** ("5 each"), and a 52 × 46 **check tile**; a separate **⋯ button** opens options.
   - **Pack last · N to grab** section plus a full-width gold **Heading out** CTA (shown when anything is flagged pack-last).
   - **Buy or prep** section if any item is in `get` state.
   - **"In Pip's cheeks (N)"** collapsible drawer listing packed items (collapsed by default) so the active list stays short.
   - When the main list is empty: a dashed outline note, "Everything on the main list is in. Nice."

Measured layout on a 390 × 844 viewport: room 300 px; board starts at y = 274; quest card at y = 292; **first list row at y = 558 (66 % down the screen)**; tab bar begins at y = 768, so roughly **2½ rows are visible above the fold** before the tab bar. Page length ≈ 3,240 px at 0 % (28 rows) and shrinks as items move into the drawer (≈ 2,440 px at 55 %).

**Trip at ≈ 55 %** (`11-trip-half.png`): the meter fill is longer, Pip's cheeks are larger, the bubble says "Halfway. Cheeks getting round.", Heading shows "8 things left to pack!", and packed rows have disappeared from the groups into the drawer. **Main list done** (`12-trip-full.png`): meter full, bubble "Full to the whiskers. Just the last-minute things now.", "Main list done!" heading and a dashed "Everything on the main list is in. Nice." note, then the Pack last section and the Heading out button become the focus.

### 3.3 Heading out (full-screen overlay) (`13-heading-out.png`)
Deep teal full-screen dialog (z-index 60, slides up over 0.4 s). Close (×) top-right. A 220 px **goldenrod disc** with Pip on his suitcase (the artwork swaps to `suitcase-full` when everything is packed), an H1 "**Heading out**", a sub-line ("Grab these on the way out · 2 of 10" or "Cheeks full. Let's go."), the **Pack last** rows (same tile component, usable to check items off), and a gold button "**Back to the list**" (or "**Lock up**" once everything is in). Purpose: a focused "last 60 seconds" checklist at the door. *Observation:* the disc's `overflow:hidden` crops the suitcase art so mostly Pip's face reads; the suitcase concept is largely lost.

### 3.4 Closet (`14-closet.png`)
A flat teal page, H1 "Closet" and ten white 20 px-radius list cards, one per item group (icon, group, "7 things · T-shirts, Underwear, Socks"). **Read-only in the prototype** (no editing or add). Production's Closet is richer; this direction only restyles the browsing view.

### 3.5 Past trips (`15-past-trips.png`)
Empty-state card: cream 26 px-radius card, Pip the explorer (`pip-empty.webp`, pith helmet, map and backpack) 160 px, "**Nothing here yet**", "Finish a trip and I'll keep it." There is no history data in the prototype.

### 3.6 Overlays and transient UI
- **Options sheet** (`16-options-sheet.png`): scrim + cream bottom sheet (28 px top radius). Header with item icon, name, and "who · qty". Three actions with leading icons: **Pack last (grab it on the way out)**, **Need to buy or prep**, **Not needed this trip**; then a teal **Cancel**. Closes on scrim tap, Cancel or Esc.
- **Toast** (`17b-pack-toast.png`): near-black teal (`#1b2a2c`), 18 px radius, above the tab bar; text "Packed T-shirts for Matt, Danielle, Ava" and a gold **Undo**. Milestone toasts add Pip's face (46 px) and use Pip's voice lines.

---

## 4. Visual design

### 4.1 Colour palette

Tokens (CSS custom properties on `:root`):

| Token | Hex | Role |
|---|---|---|
| `--wall` | `#a7d8dd` | Powder-blue room wall (also the fallback under the cage art) |
| `--teal` | `#13656d` | Main surface (board, closet), selected chips, labels |
| `--teal-d` | `#0c4a50` | Quest card, Heading out background, pressed edges, focus ring |
| `--teal-l` | `#d9efef` | Icon wells, qty pill, active-tab pill |
| `--gold` | `#ffb84e` | **Primary action + progress + "packed" state** |
| `--gold-d` | `#d98a1c` | Gold's 3D bottom edge |
| `--cream` | `#fff8ea` | Onboarding panel, tab bar, sheet, empty state |
| `--ink` | `#123a3f` | Text on light surfaces |
| `--mute` | `#4f6b6e` | Secondary text |
| `--card` | `#ffffff` | Item tiles |
| `--focus` | `#0c4a50` | Focus ring colour |

Hard-coded supporting values: button-text brown `#3b2412` (on gold), meter-label brown `#5a3a10`, cream shadows `#e3ddcf` / `#e6ddca`, light-teal text `#bfe3e3` (secondary text on teal), tile shadow `#0b3f44`, toast `#1b2a2c`, check-tile greys `#edf1f1` / `#cfdada` / `#b5c4c5`, skip-swipe `#cfe0e0`, disabled `#dfe8e8` / `#6d8587`. **37 distinct hex values in total** (incl. alpha variants), against 132 in the production app; the tokens above cover the main structure, but the supporting values are still inline and not tokenised.

**Colour logic**
- **Gold means "do / done".** Primary buttons, stepper buttons, the progress fill, the *packed* check tile, the Heading out CTA, the toast's Undo and the swipe-to-pack background. Nothing decorative is gold.
- **Teal is the world.** Board, selected states, labels and icons.
- **White tiles on teal** make every item a lit, tappable object.
- **Cream** marks "friendly, calm" surfaces (onboarding, tab bar, sheet).
- No blur/backdrop-filter anywhere (audit F-010 closed); elevation is a **solid offset shadow** (see 4.4) except the tab bar's soft lift shadow.

**Contrast (computed)**

| Pair | Ratio | Note |
|---|---|---|
| Ink `#123a3f` on cream | 11.7 : 1 | |
| Ink on white | 12.3 : 1 | |
| Muted `#4f6b6e` on white / cream | 5.7 / 5.4 : 1 | AA |
| White on teal / teal-d | 6.8 / 9.9 : 1 | |
| `#bfe3e3` on teal | 4.9 : 1 | Small uppercase group labels: passes AA, thin margin |
| `#bfe3e3` on teal-d | 7.3 : 1 | |
| Brown `#3b2412` on gold | 8.4 : 1 | Button text |
| Teal on teal-l (qty pill) | 5.6 : 1 | |
| Active tab teal-d on teal-l | 8.3 : 1 | |
| Inactive filter chip white on translucent white 12 % over teal | ≈ 5.2 : 1 | |
| Gold on teal (icons, UI) | 3.9 : 1 | Meets 3 : 1 for non-text |
| **Unchecked check icon `#b5c4c5` on `#edf1f1`** | **1.6 : 1** | **Fails 3 : 1 for a UI glyph** (the tile edge is also pale). Worth fixing. |
| Disabled button text on its fill | 3.15 : 1 | Disabled, exempt |

### 4.2 Typography

Fixed by brief: **Nunito → headlines and UI labels; Nunito Sans → body copy.** Loaded from Google Fonts as variable fonts (`wght` 200–1000, Nunito Sans also `opsz`). Verified loaded in the browser (`Nunito 200 1000`, `Nunito Sans 200 1000`).

```css
--font-head: 'Nunito', ui-rounded, system-ui, sans-serif;
--font-body: 'Nunito Sans', system-ui, -apple-system, sans-serif;
h1,h2,h3,h4,.head { font-family: var(--font-head); line-height: 1.08 }
body { font-family: var(--font-body); font-size: 1rem; line-height: 1.45 }
```

| Role | Font | Weight | Size (px at 16 root) |
|---|---|---|---|
| Onboarding H1 | Nunito | 900 | `clamp(1.8rem, 7.6vw, 2.2rem)` → 28.8–35.2 (≈ 29.6 at 390 w), `text-wrap: balance` |
| Closet / Heading-out H1 | Nunito | 900 | 32 / 35.2 |
| Section heading ("18 things left…") | Nunito | 900 | 20.8 |
| Primary button | Nunito | 900 | 19.2 |
| Item name | Nunito | 800 | 17.3 |
| Quest title / group name | Nunito | 900 | 18.4 / 16.8 |
| Stepper value | Nunito | 900 | 28.8 |
| Bubble / toast | Nunito 800 / Nunito Sans 700 | | 15.7 / 16 |
| Body copy, field text | Nunito Sans | 400–700 | 16–17.6 (inputs are 17.6, so iOS won't zoom on focus) |
| Secondary line (who, hints) | Nunito Sans | 400–600 | 13.8–14.7 |
| Group label (uppercase, 0.1em tracking) | Nunito | 900 | 12.8 |
| Tab label | Nunito | 900 | 12.5 |

Distinct font sizes in the rendered Trip screen: **13** (production: 17). Two sizes are below 13 px (12.5 tab labels, 12.8 uppercase group labels). *Observation:* Nunito (the headline face) is also used for UI labels (item names, chips, tabs); Nunito Sans appears mainly for sub-copy, inputs and meta lines. That's a deliberate "rounded for emphasis, calmer for detail" split, but it means the headline face carries a lot of the UI.

### 4.3 Spacing and shape

- **Page gutters**: 16 px on the board; 20 px in the onboarding panel; 14 px for room toolbar.
- **Gaps**: 10 px between tiles; 12 px inside a tile; 16–18 px between onboarding blocks; section label has 16 px above, 8 px below.
- **Radii scale**: 14 (small buttons, filter chips, icon wells), 16 (row icon, people chips), 18 (inputs, chips, list cards), 20 (primary buttons, type tiles, closet cards), 22 (item tiles, quest card), 26 (empty card), 28 (sheet), 30 (room-overlapping panels). A single "friendly roundness" system; larger objects get larger radii.
- **Safe areas**: `env(safe-area-inset-top/bottom)` used for the room toolbar, the tab bar, and bottom padding.

### 4.4 The "pressable" 3D component language

All primary controls share one construction: **a flat fill plus a solid, un-blurred bottom shadow in a darker shade of the fill.** On `:active` the control moves down by (shadow height − 2 px) and the shadow shrinks, so it looks pushed in.

```css
.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:60px;
  border-radius:20px;background:var(--gold);color:#3b2412;font:900 1.2rem var(--font-head);
  box-shadow:0 6px 0 var(--gold-d)}
.press{transition:transform .12s var(--ease),box-shadow .12s var(--ease)}
.press:active{transform:translateY(4px)}
.btn:active{box-shadow:0 2px 0 var(--gold-d)}
```

### 4.5 Components

| Component | Spec |
|---|---|
| **Primary button** `.btn` | 60 px tall, full width, 20 px radius, gold, brown text, 6 px gold-d edge. Variants: `.alt` (white), `:disabled` (pale grey-teal) |
| **Icon button** `.iconbtn` | 44 × 44 (60 × 60 for onboarding Back), 14 px radius, white at 80 %, teal icon, 3 px edge |
| **Trip switcher** `.tsw` | 44 px tall pill, white 80 %, trip name + chevron |
| **Chip** `.chip` | min 56 px tall, 94 px wide, 18 px radius, white, 5 px sand edge; `aria-pressed` = teal fill, white text |
| **Stepper** | 56 px gold square buttons with 5 px edge, centred 1.8 rem output |
| **Type tile** `.type` | 92 px tall, 3-up grid, icon well 44 px |
| **Text input** `.f-input` | 58 px tall, white, 18 px radius, inset 2 px sand ring + 4 px edge; focus ring becomes 3 px teal |
| **Quest card** `.quest` | teal-d panel, gold seed tile, white 30 px meter |
| **Meter** | `role="progressbar"`, `aria-valuenow`; fill width = % (min 22 px), `transition: width .6s spring` |
| **Item tile** `.row` | 72 px+ tall, white, 22 px radius, 4 px dark-teal edge; icon well 48 px; name + who line; optional qty pill; check tile 52 × 46; separate ⋯ button |
| **Check tile** | pale grey tile with pale tick when unpacked; **solid gold with brown tick when packed**; pushes in on press |
| **Section label** `.gh` | 12.8 px uppercase, 0.1em tracking, `#bfe3e3` |
| **Filter chip** `.flt-b` | 44 px tall, translucent white; selected = solid white with teal text |
| **Tab bar** `.tabs` | fixed, cream, 24 px top radius, soft top shadow, 3 tabs × 60 px; active = light-teal pill + inset bottom edge + `aria-current="page"` |
| **Options sheet** | cream, 28 px radius, white 52 px action buttons with 4 px edge, teal Cancel |
| **Toast** | `#1b2a2c`, 18 px radius, 6 px hard shadow, gold Undo |
| **Empty state** `.empty` | cream card, Pip artwork, headline, one line of copy |
| **Packed drawer** | native `<details>`; summary shows a gold count pill |

---

## 5. Onboarding in depth

**Intended experience.** A short, six-screen "Pip asks, you answer" conversation. Pip is present on every screen in a pose that matches the beat (waving → thinking while he asks → waving for people → thumbs-up when the list is ready). Questions are one at a time, phrased in Pip's voice, and each screen's headline reuses the user's last answer ("When do we leave for **Orlando**?") so the app feels like it is listening. The result is a prepared list of ~28 things and a promise ("I've got room").

**Flow rules**
1. **Hello** → one button. No back, no progress bar (the intro is not a "step").
2. **Where** → Continue enabled only when the field is not empty (also Enter).
3. **When** → defaults to Tomorrow, 3 nights; dates are shown as a range, which doubles as confirmation.
4. **Type** → defaults to Flight; choosing changes what the list includes.
5. **Who** → defaults to "You" only; the button text changes to **Just me** when nobody else is added (explicit, not a vague "Continue").
6. **List** → generated now; **Start packing** opens the Trip tab.

**Progress.** A 5-segment bar (`role="img"`, label "Step n of 5"); filled segments are gold, the rest sand `#e3ddcf`. Back always returns one step.

**Why this design.** The reference screens in the supplied style pack have exactly this question sequence (name Pip → "Where are we off to?" → "When do we leave…" → "What kind of trip?"). The Burrow keeps that sequence and wording, then adds a persistent room scene so the questions have a *place*. Trade-off: the room takes ≈ 38 % of every onboarding screen, leaving ≈ 60 % for the controls; on small phones with the keyboard open the top is clipped by the browser, not by a design rule.

---

## 6. Navigation

```
App
├─ Onboarding (linear, no tab bar)  Hello → Where → When → Type → Who → List ──► Trip
└─ Tabs (bottom bar, always visible after onboarding)
   ├─ Trip         (default)  ── Heading out (full-screen overlay)
   │                         ── Options sheet (bottom sheet, per item)
   │                         ── Person filter (in-page, chips)
   │                         ── "In Pip's cheeks" drawer (in-page <details>)
   ├─ Closet       (read-only group list)
   └─ Past trips   (empty state)
```

- **Tab bar:** Trip (luggage icon) · Closet (hanger) · Past trips (history). Same three tabs, same order and names as production. Fixed bottom, cream, 60 px targets, active tab = light-teal pill with `aria-current="page"`.
- **Overlays stack by z-index:** tab bar 40 → Heading out 60 → toast 65 → scrim 70 → sheet 71 → flying item 90. The toast deliberately sits *below* the sheet's scrim so it never overlaps the open sheet.
- **Back behaviour (prototype):** Onboarding has an explicit Back button. **Esc** closes the sheet first, then Heading out. Switching tabs resets any deck state. There is no browser-history integration (the real app's "Android back closes the top sheet first" is *not* reproduced here).
- **Hash seeds** (`#hello … #history`, plus `#half #full #out`) exist for preview and review only; they are not the user-facing navigation.
- **Header items present on Trip:** trip switcher pill and settings button (both **inert** in the prototype). Production's separate **+ New trip** button is **not shown** here (the audit recommended a single New-trip entry, N2, but this direction doesn't yet draw it).

---

## 7. Interactions and behaviour

### 7.1 Packing mechanics (preserved from the app)

| Action | Gesture | Result |
|---|---|---|
| Pack | Tap the row (or its check tile) *or* **swipe right > 90 px** | Item → `packed`, moves into the "In Pip's cheeks" drawer, % rises |
| Unpack | Tap a packed row (in the drawer) | Back to `pack` |
| Skip | **Swipe left > 90 px** or ⋯ → "Not needed this trip" | Item → `skip` (disappears) + toast with Undo |
| Pack last | ⋯ → "Pack last…" | Flag toggles; item moves to the Pack last section (does not count toward % but does count toward "Heading out") |
| Need to buy | ⋯ → "Need to buy or prep" | Moves to "Buy or prep"; excluded from %; toggle "I have it now" |
| Undo | Toast button | Restores the last item's previous stage |
| Filter | Tap a person | Shows items for that person plus shared items |
| Heading out | Gold button | Full-screen last-minute list |

*Behaviour change to be aware of:* in this direction **the whole row is a pack button** (the audit's F-011 proposal) while the check tile is a bigger target inside it; **options moved to a dedicated ⋯ button**. In production the row tap opens options and the small ring packs. Swipe is unchanged.

### 7.2 Feedback sequence when you pack an item (≈ 0.7 s)

1. The tile **pops** (`bw-pop`, 0.45 s, scale 1.03).
2. A **40 px gold disc with the item's icon flies** along an arc from the tile to Pip (Web Animations API, 620 ms, `cubic-bezier(.3,.7,.4,1)`).
3. Pip **hops** (0.5 s) and his **cheeks puff** (+14 % overshoot, 0.55 s spring).
4. The cheeks settle at the new size (0.7 s spring); the **meter fill** slides (0.6 s spring).
5. A **toast** appears (Undo for 4.2 s) and the item leaves the group into the drawer.

Everything respects `prefers-reduced-motion` (animations and transitions collapse to ~0 ms; the flying disc is skipped).

### 7.3 Swipe

Pointer-event based. Horizontal intent is recognised after 12 px with a 1.4× horizontal-over-vertical bias; a vertical move > 12 px cancels, so scrolling still works (`touch-action: pan-y`). While dragging, the face of the tile translates and a coloured layer is revealed: **gold with ✓ Pack** to the right, **pale teal with Skip ✕** to the left (`screens/20-…`, `21-…`). Release past ±90 px commits; otherwise the tile snaps back (0.25 s).

### 7.4 Pip's progression

Pip's progress is expressed through **five simultaneous channels**:

| Channel | Behaviour |
|---|---|
| **Cheek size** | Both cheek layers scale `1 + 0.42 × progress`, i.e. from 100 % to 142 % |
| **Speech bubble** | Status line from the app's own lines: 0 → "My cheeks are empty. Tap something in." · 1–49 % → "Nom. Keep them coming." · ≥ 50 % → "Halfway. Cheeks getting round." · ≤ 3 left → "Just a few more nibbles." · main list done → "Full to the whiskers. Just the last-minute things now." · everything incl. pack-last done → "Cheeks full. Let's go." |
| **Meter** | Gold fill plus "N / 18 in Pip's cheeks" |
| **Milestone toasts** (with Pip's face) | In priority: everything done ("Got everything. Door's that way.") → main list done ("Stuffed. Every last thing.") → a group completed ("Clothes in. Nom.") → three to go → halfway. Otherwise a plain "Packed {item} for {people}" |
| **Heading-out art** | Suitcase artwork changes to the *full* suitcase once all is packed; copy changes to "Cheeks full. Let's go." / "Lock up" |

Percent counts only **main-list** items that aren't skipped or "to buy"; **pack-last items are excluded from the %** but are required for the final "everything done" state.

*Review note:* the cheek change is the key progression signal and sits on a 150 px Pip; whether +42 % of the cheeks is legible enough at that size, inside a busy room, is something to judge on a device.

### 7.5 Keyboard and accessibility behaviour
- Every control is a real `<button>`/`<input>`; focus-visible ring is 3 px teal-d, 3 px offset.
- After each re-render the engine restores focus to the same control (by `data-act` + id).
- `aria-pressed` on chips/tiles/filters, `aria-current="page"` on tabs, `role="progressbar"` on the meter, `role="dialog" aria-modal` on the sheet and Heading out, toast in a polite live region.
- Pack/unpack buttons carry a full label: "Pack T-shirts for Matt, Danielle, Ava".
- Esc closes overlays; Enter advances on the destination field.
- **Measured targets on Trip:** all ≥ 44 px except the ⋯ button at **43 × 44** (1 px narrow due to flex shrink).
- Not tested for this direction: Dynamic Type / 130 % text, VoiceOver with the real device, dark mode.

---

## 8. Brand identity

**Pip is the interface.** The Burrow keeps the production character art untouched and uses more of it than any other direction:

| Asset | Where it appears |
|---|---|
| **Layered rig** (14 WebP layers: tuft, ears, arm, base, cheeks, paw, nose, mouth, brows, eyes, each 640 × 741 with pivots) | Trip room, animated with cheek scaling and hop |
| **Sprites** `wave`, `thinking`, `thumbs-up` | Onboarding poses per step |
| **`cage-back` + `cage-wheel`** (existing app art) | The room's background and the foreground wheel Pip stands in front of |
| **`face`** | Toasts' avatar |
| **`suitcase` / `suitcase-full`** | Heading out disc |
| **`pip-empty`** (explorer Pip) | Past trips empty state |

**Palette lineage.** Goldenrod `#ffb84e` is taken as-is from the reference palette; the teal family comes from the reference's blue/teal accents (`#90c6cf`, deep teal), pushed deeper for the board, and the wall (`#a7d8dd`) is tuned to sit with the cage artwork. Warm Pip (orange/cream) against cool teal gives maximum character pop.

**Voice.** All copy is Pip's: "Hi, I'm Pip! Your packing pal.", "I've got room.", "My cheeks are empty. Tap something in.", "N / 18 in Pip's cheeks", "Nothing here yet", "Lock up". The product metaphor (the list lives in Pip's cheeks) is the progress label itself rather than a generic "3 of 18 packed".

**Relation to the reference styles.** The brief's Finch-style cozy-room-with-tasks reference is the main inspiration: character in a room, tasks as a game board, tactile buttons. The ZIP's onboarding wording and sequence are retained. Third-party reference imagery was *not* copied into the repo.

---

## 9. Implementation details

### 9.1 Architecture
```
design-iterations/
  2-burrow/index.html   ← this direction: <style> + window.DIR templates (217 lines)
  shared/core.js        ← engine: data, state, derived stats, actions, swipe, seeds (334 lines)
  shared/core.css       ← base: font vars, Pip rig CSS, toast, sheet, reduced motion (73 lines)
  assets/*.webp, icons.svg
```
No build, no dependencies. The direction file defines `window.DIR = { onb, trip, out, closet, history, tabs, room, … }` (template functions that return HTML strings) and then loads `../shared/core.js`, which owns state, event delegation and re-rendering. The shared markup builders (`H.row`, `H.fields`, `H.filters`, `H.rig`, …) are *identical across the five directions*, so the same class names are styled differently per direction.

### 9.2 Rendering model
State object `S` → `render()` builds a string from `DIR.<view>(H)` (+ Heading-out/sheet/toast layers) and assigns `#app.innerHTML`; event delegation reads `data-act`. Focus is restored after each render.

```js
function render() {
  const D = window.DIR, a = document.activeElement,
        key = a && a.dataset ? a.dataset.act + '|' + (a.dataset.id || a.dataset.v || '') : null;
  let html = S.view === 'onb' ? D.onb(H) : D[S.view](H);
  if (S.out) html += D.out(H);
  if (S.sheet) html += sheetHTML();
  root().innerHTML = html + `<div class="pq-live" role="status" aria-live="polite">${S.toast ? toastHTML() : ''}</div>`;
  /* … restore focus to the control with the same data-act|id … */
}
```

### 9.3 The room (Burrow's signature component)
```js
room(H, o = {}) {
  return `<div class="room" aria-hidden="${o.hidden ? 'true' : 'false'}">
    <div class="wheel"></div>${o.top || ''}
    ${o.say ? `<p class="bubble">${H.esc(o.say)}</p>` : ''}
    <div class="pip">${o.pip || ''}</div></div>`;
}
```
```css
.room{position:relative;height:var(--rh,320px);
  background:var(--wall) url(../assets/cage-back.webp) center 38%/cover no-repeat;overflow:hidden}
.room .wheel{position:absolute;inset:0;background:url(../assets/cage-wheel.webp) center 38%/cover no-repeat}
.room .pip{position:absolute;left:50%;bottom:6px;width:var(--pw,170px);transform:translateX(-50%);z-index:2}
.room .bubble{position:absolute;z-index:3;left:16px;top:calc(58px + var(--safe-t));max-width:58%;
  background:#fff;border-radius:18px;padding:10px 14px;font:800 .98rem/1.3 var(--font-head)}
.room .bubble::after{content:"";position:absolute;right:26px;bottom:-9px;width:18px;height:18px;
  background:#fff;transform:rotate(45deg);border-radius:3px}   /* speech-bubble tail */
.trip .room{--rh:clamp(250px,36vh,300px)}   .s-hello .room{--rh:58vh}
.board{position:relative;z-index:5;margin-top:-26px;background:var(--teal);border-radius:30px 30px 0 0;
  padding:18px 16px calc(var(--tabbar-h) + 30px + var(--safe-b))}
```

### 9.4 Trip template (abridged)
```js
trip(H) {
  const st = H.stats(), d = H.dates(), sx = H.sections(), S = H.S;
  return `<main class="trip">
    ${this.room(H, { top, say: H.status(st), pip: H.rig() })}
    <section class="board">
      <div class="quest">…trip icon, "${dest} · ${d.when}", "${nights} nights · ${type}"…
        <div class="meter" role="progressbar" aria-valuenow="${st.pct}" style="--w:${st.pct}%">
          <i></i><span>${st.done} / ${st.total} in Pip’s cheeks</span></div></div>
      <div class="lefthd">${H.icon('event')}<h2>${st.left ? `${st.left} things left to pack!` : 'Main list done!'}</h2></div>
      ${H.filters()}
      ${sx.groups.map(g => `<h3 class="gh">${g.g}</h3><ul class="rows">${g.items.map(i => H.row(i)).join('')}</ul>`).join('')}
      ${st.lastTotal ? `…Pack last · N to grab… <button class="btn press" data-act="out">Heading out</button>` : ''}
      ${sx.get.length ? `…Buy or prep…` : ''}
      ${sx.packed.length ? `<details class="packed"><summary>In Pip’s cheeks <span>${n}</span></summary>…</details>` : ''}
    </section></main>${this.tabs(H)}`;
}
```

### 9.5 Item tile markup (shared) and its Burrow styling
```html
<li class="row is-packed? is-just?" data-row data-swipe="i12">
  <div class="sw-bg" aria-hidden="true"><span class="sw-pack">✓ Pack</span><span class="sw-skip">Skip ✕</span></div>
  <div class="sw-face">
    <button class="row-main" data-act="pack" data-id="i12" aria-label="Pack T-shirts for Matt, Danielle, Ava">
      <span class="row-ic">…</span><span class="row-txt"><b>T-shirts</b><small>Matt · Danielle · Ava</small></span>
      <span class="row-qty">5 each</span><span class="row-check" aria-hidden="true">…</span></button>
    <button class="row-more" data-act="more" data-id="i12" aria-label="Options for T-shirts">⋯</button>
  </div>
</li>
```
```css
.row .sw-face{display:flex;align-items:center;background:var(--card);border-radius:22px;box-shadow:0 4px 0 #0b3f44}
.row-check{width:52px;height:46px;border-radius:14px;background:#edf1f1;box-shadow:0 4px 0 #cfdada;color:#b5c4c5}
.row-main:active .row-check{transform:translateY(3px);box-shadow:0 1px 0 #cfdada}
.row.is-packed .row-check{background:var(--gold);color:#3b2412;box-shadow:0 4px 0 var(--gold-d)}
.row.is-packed .row-txt b{opacity:.55}
@keyframes bw-pop{30%{transform:scale(1.03)}}
```

### 9.6 Pip's progression (engine)
```js
function stats() {
  const c = countable(), done = c.filter(i => i.st === 'packed').length, total = c.length;   // main list only
  const p = total ? done / total : 0;
  return { done, total, left: total - done, p, pct: Math.round(p * 100),
           all: total > 0 && done === total && lastDone === lastAll.length, cheek: 1 + 0.42 * p };
}
const PARTS = [['tuft',42.42,9.53],['earL',19.7,19.11],['earR',64.55,15.97],['arm',69.58,58.9],['base'],
  ['cheekL',18.18,42.93],['cheekR',73.33,36.13],['paw',35.3,71.3],['nose'],['mouth'],['browL'],['browR'],['eyeL'],['eyeR']];
// rig(): every part is a full 640×741 layer, stacked; --ch scales the cheek layers
```
```css
.rig { position:relative; aspect-ratio:640/741; width:100% }
.rig .pt { position:absolute; inset:0; width:100%; height:100% }
.rig .p-cheekL, .rig .p-cheekR { transform:scale(var(--ch,1)); transition:transform .7s var(--spring) }
.rig.puff .p-cheekL, .rig.puff .p-cheekR { animation:pq-puff .55s var(--spring) }   /* +14% overshoot */
.rig.puff { animation:pq-hop .5s var(--ease) }
```

### 9.7 Packing and the flying item
```js
function setStage(id, st, src) {
  const i = S.items.find(x => x.id === id), before = stats(); undoState = { id, st: i.st };
  i.st = st; S.just = st === 'packed' ? id : null;
  if (st === 'packed') { const r = src.getBoundingClientRect(); milestone(before, stats(), i); render(); fly(r, i); bump(); }
  else render();
}
function fly(r, i) {            // 40px gold disc with the item icon arcs to Pip's cheek, 620ms
  dot.animate([{ transform:`translate(${x0}px,${y0}px) scale(1)` },
               { transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-80}px) scale(.9)`, offset:.55 },
               { transform:`translate(${x1}px,${y1}px) scale(.25)`, opacity:.2 }],
             { duration:620, easing:'cubic-bezier(.3,.7,.4,1)' });
}
```

### 9.8 Swipe thresholds
```js
if (!sw.on) { if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) { sw.on = true; … }
              else if (Math.abs(dy) > 12) { sw = null; return; } else return; }
sw.row.style.setProperty('--dx', dx + 'px'); sw.row.dataset.sw = dx > 0 ? 'pack' : 'skip';
// release:  dx > 90 → pack;  dx < -90 → skip (with Undo);  else snap back
```

### 9.9 Tab bar and Heading out (styles)
```css
.tabs{position:fixed;left:0;right:0;bottom:0;z-index:40;background:var(--cream);
  border-radius:24px 24px 0 0;padding:8px 10px calc(8px + var(--safe-b));box-shadow:0 -6px 20px #0003}
.tab{flex:1;max-width:110px;min-height:60px;border-radius:18px;font:900 .78rem var(--font-head)}
.tab[aria-current=page]{background:var(--teal-l);color:var(--teal-d);box-shadow:inset 0 -3px 0 #b9dcdc}
.out{position:fixed;inset:0;z-index:60;background:var(--teal-d);color:#fff;animation:pq-up .4s var(--ease)}
.out .door{width:220px;height:220px;border-radius:50%;background:var(--gold);overflow:hidden;box-shadow:0 8px 0 var(--gold-d)}
```

### 9.10 Starter-list rules (the data behind the screens)
Groups: Clothes, Toiletries, Tech, Documents, Health (always) + Kids (if a kid is in the party) + type kits (Road: Car; Camping: Outdoors; Cruise: Cruise + Beach). Per-person items replicate across people; clothes quantity = nights + 1 (max 7). Items flagged "pack last": Toothbrush, Deodorant, Hairbrush, Phone charger, ID/passport (or Driver's license), Wallet, Keys, Boarding pass, Medications, Comfort toy, Headlamp, Lanyard, Car charger.

### 9.11 Hash seeds for review
`#hello #where #when #type #who #list` (onboarding steps) · `#trip` (0 %) · `#half` (≈ 55 %) · `#full` (main list done) · `#out` (Heading out with 2 of 10 done) · `#closet` · `#history`. Default for any other trip state ≈ 33 %.

### 9.12 Size and performance
`2-burrow/index.html` 18.6 KB · `core.js` 27 KB · `core.css` 5 KB · Pip/room assets ≈ 0.5 MB of WebP across the 14 rig layers, sprites and cage art. No blur, no backdrop filters, no external JS. The only network dependency is Google Fonts (**needs internet**).

---

## 10. Critical review (what to evaluate)

### 10.1 Strengths
1. **Pip is the hero.** He is visible at the top of every screen and talks; progress is *felt* (cheeks, hop, speech) rather than only read.
2. **Clear hierarchy on the Trip screen.** Room → quest card → "18 things left" → grouped tiles. The packed drawer keeps the active list short, and Pack last / Heading out are visually separate.
3. **Tactile, consistent control language.** One construction (flat fill + hard edge + press-in) across buttons, chips, steppers, check tiles and sheets; very clear tap affordance, and large targets (60 px buttons, 52 × 46 check tile).
4. **Strong colour discipline.** Gold = action/progress/packed, teal = structure. High contrast on nearly all text.
5. **No blur or heavy shadow stack** (audit F-010 resolved); 37 hex values vs 132; 13 font sizes vs 17.
6. **Onboarding restores Pip's intro** (F-014) and reuses the reference wording.

### 10.2 Risks and open questions
1. **Vertical budget.** The room (300 px) plus quest card means the first list row is at y = 558 of 844 (66 %), with ≈ 2½ rows above the tab bar. Better than production, but the audit's top finding (F-001, "list starts below the fold") is only partly addressed. *Options:* collapse the room on scroll (sticky mini-Pip), or shrink it to ≈ 220 px.
2. **Card density and "game UI" feel.** Every item is a white tile with an icon well and a check tile; the board is a stack of cards (audit tells 3 and 4: *card stack* and *icon chips*). It's charming, but it is the heaviest of the five directions and may feel childish for adult users. Evaluate with the target audience (families).
3. **Unchecked check glyph is 1.6 : 1** and the tile is pale; the *unpacked* state is the one users scan most. Increase to ≥ 3 : 1 (e.g. `#7f9ea0` tick or a teal outline).
4. **Small text.** 12.5 px tab labels and 12.8 px uppercase group labels are under the 13 px floor; `#bfe3e3` on teal is only 4.9 : 1.
5. **The ⋯ button is 43 px wide** (should be 44; add `flex:none`).
6. **Skipped items disappear with no way back** except Undo: the prototype does not render a "Skipped" section, so the "Bring it after all" option can never be reached. The production app needs a recoverable place for them.
7. **Heading out art crop.** The gold disc crops the suitcase; either enlarge the disc, shift the image, or let Pip sit *on* a visible suitcase.
8. **Learned gesture change.** Row tap now packs and ⋯ opens options (production: row tap opens options, ring packs). Swipe is preserved. This needs an explicit approval and a first-run hint.
9. **Header parity.** Trip switcher and Settings are drawn but inert; **+ New trip** is missing; Closet is read-only.
10. **Pip legibility in the room.** On the Trip screen Pip is 150 px and partly overlaps the cage wheel; the speech bubble covers the top-left of the cage. Check on a device that the cheek growth is perceptible at low percentages (the cheek scale changes by +4 % per 10 % progress).
11. **Not verified:** Dynamic Type / 130 % text, VoiceOver on device, dark mode (none designed), landscape, small phones (320 pt wide), Android back, real-device scroll performance, offline fonts (needs internet).
12. **Brand fit.** The cage/wheel art is existing app art; confirm that combining it with the deeper teal board feels like Pipsqueak rather than a generic "habit app" skin.

### 10.3 Suggested next steps if this direction is chosen (not started)
1. Sticky/collapsing room to reclaim vertical space.
2. Raise the unchecked-state contrast; fix the 43 px ⋯ button; lift small type to ≥ 13 px.
3. Add a recoverable "Skipped" area, the real settings sheet, a "+ New trip" entry and a trip switcher menu.
4. Decide the row-tap behaviour and add a one-time hint for it.
5. Dark-mode palette (teal-d base, keep gold) and a 130 % text-size pass.
6. Then port tokens and components into the production `index.html` in small, reviewable steps (not before approval).

---

## 11. Scorecard (self-assessment, to be challenged)

| Category | Grade | Why |
|---|---|---|
| Brand / character use | **A** | Pip in every screen, five progression channels, existing art untouched |
| Visual hierarchy | **B+** | Clear structure; Trip screen is dense and the room costs height |
| Consistency / components | **A-** | One tactile system; a few hard-coded greys remain |
| Typography | **B+** | Fonts per brief; 13 sizes; two below 13 px |
| Colour and contrast | **B+** | Excellent overall; unchecked glyph fails; thin margin on small teal labels |
| Touch and gestures | **A-** | Large targets, preserved swipe; one 43 px button; row-tap change is a decision |
| Accessibility (static) | **B+** | Semantics and labels good; Dynamic Type and VoiceOver untested |
| Motion | **A-** | Purposeful, reduced-motion safe; tune on device |
| "Feels like a template" risk | **A-** | Distinct; a risk is that "game UI + cards" is a known pattern |
| Completeness vs. production | **C+** | Prototype only: settings, switcher, new trip, closet editing, history |

*These grades are the author's own and were not independently tested on a device.*
