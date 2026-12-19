# Pip's Duffel

## 1. Name and thesis

**Pip's Duffel.** The board stops being a panel of cards and becomes a soft travel bag sitting at the bottom of the cage, with Pip tucked into its open mouth. The outside of the bag is teal duck canvas. It carries the things you glance at: a zipper that closes as you pack, an embroidered trip patch, sewn-in name labels for each person, a care label for the weather and a mesh pocket for things to buy. Scroll down and the bag opens. The packing list sits on the cream ripstop lining inside, and each category is held down by an elastic strap.

This suits a pet plus a packing tool because it is the one metaphor where the pet, the progress and the task are the same object. Pip fills his cheeks, and the bag he sits in zips itself shut. It is made of fabric, not paper, so it has its own material language (weave, stitching, satin, webbing, mesh, zipper teeth). It uses no rotations and keeps the list on one continuous surface, so it scans better than Pinboard.

## Assumptions

- The room is 380px tall on load, collapses to 120px over the first 260px of scroll, and the board's top edge meets the room's bottom edge at every scroll position. I read the collapsed height from the same value the room uses and fall back to 120px.
- "Preserve the color palette" means the Burrow tokens. Every colour below is a token, or a `color-mix()` of tokens with transparent, white or black.
- The existing `.v-meter` and its "19 / 38 in Pip's cheeks" text can be replaced in the board, as Pinboard does, because the room keeps its own `.v-mini` meter.
- Per-person counts come from the `.ppl` line the app already renders (`P.ppl`). If that line is absent, the labels show names only.

## 2. Composition at 390 × 844

The board keeps `margin-top: 380px`, its current top corner radius and side padding of 16px. All y values are on load.

| y (px) | Element | Size |
|---|---|---|
| 380–392 | **Hem.** A rolled piping edge in `--bw-teal-d` with a 1px highlight. Opaque. It hides Pip's lower body as the board does today, so he appears to sit in the bag's mouth. | full width × 12 |
| 398 | **Hem stitch.** A row of 6px stitches with 4px gaps, 10px in from each side. | 2px line |
| 408–440 | **The zipper** (progress). The track runs from x 16 to 374. To the left of the pull, the gold teeth are closed. To the right they are open, with a gap that shows a sliver of cream lining. | 358 × 32 |
| 444–462 | **Zipper caption.** "**19 of 38** in Pip's cheeks" on the left, a state word ("Half zipped") on the right. | 18 tall |
| 476–588 | **Trip block.** On the left, the embroidered patch, a 112px circle (trip icon, "19", "TO GO"). On the right, a text column from x 144 to 374: "Orlando" (28px), "In 3 days · 5 nights · Flight" (16px), "From Chicago" (14px), and the forecast line "71–86°F, rain likely" with an umbrella icon (14px). | 358 × 112 |
| 600–648 | **Remind strap.** A cream webbing strap with a gold snap at its left end: "Remind me the night before" (`ics`). | 358 × 48 |
| 660–704 | **Name labels.** Woven labels in a row that scrolls sideways: Everyone · Matt 7/10 · Danielle 6/10 · Ava 6/15 · Shared 0/12 (`pf`). | 44 tall |
| 716–774+ | **Care label** (weather ideas) begins and is cut off by the tab bar at 774. | — |

**As the room collapses (scroll 0 to 260):** the board slides up under the room. At scroll 260 the hem sits exactly against the room's 120px bottom edge, so the bag looks docked under the shrunken cage. The zipper and caption have just passed under the room, where the room's own `.v-mini` meter takes over. That is why I do not duplicate a meter. Nothing is added to the room.

**The scrolled list**, below the label row:
1. **Care label** (`.wxp`). A satin label inset 12px on each side, so it reads as a label rather than a full-width card. Height about 112: a heading row ("For the weather", umbrella icon), the suggested items as stitched outline buttons in one row that scrolls sideways (`wxadd`), then "Add all" and "Not now" (`wxno`).
2. **Mesh pocket** (Buy or prep, `details.sec[data-fold=get]`). Full width inside the padding. It has a 14px gold elastic band across the top, then a darker mesh body. Inside: the summary ("Buy or prep · 5"), the note line "Buy by Dec 21 · Copy shopping list" (`shop`), and the rows at 56px each.
3. **The mouth.** A full-bleed strip 22px tall: an upper row of teeth on teal, an 8px gap in `--bw-edge` (the dark inside of the bag), then a lower row of teeth that belongs to the lining.
4. **The lining** (full bleed, cream ripstop, top corners 24px, runs to the bottom of the board under the tab bar). Inside it:
   - the heading "19 things left to pack" with "+ 4 on the way out" (`P.hd`);
   - the **Add an item** field (`additem`), kept at the top of the list, which fixes Pinboard's end-of-list placement;
   - the category sections (Clothes, Toiletries, Tech, Documents, Health, Kids, Beach, Theme park). Each has an elastic strap header that sticks under the collapsed room while you are inside that category;
   - the **Top pocket** (Pack last, `[data-fold=last]`), a small zipped pocket;
   - **Heading out** (`leave`) when it applies (see Soon in section 8);
   - **Packed** (`[data-fold=packed]`), folded by default;
   - **Buy next time** (`[data-fold=buynext]`, `addwish`);
   - anything left over from `ARENA.rest()`, such as the install banner.

With the demo data, the lining starts about 330px below the fold. On load the screen is about character and trip, and the room collapse brings the list up within one flick. The user asked for exactly this balance.

## 3. Surfaces, textures, layering and shapes (CSS only)

Every surface below is made from gradients, borders, shadows and masks. No image files are added.

| Surface | How it is made |
|---|---|
| **Duck canvas** (board exterior) | `background-color: var(--bw-teal)`, plus three layers: `repeating-linear-gradient(0deg, #ffffff08 0 1px, transparent 1px 3px)` and the same at 90deg (the weave), then `repeating-linear-gradient(45deg, #00000008 0 1px, transparent 1px 5px)` (the twill). All are 1px lines at a 3–5px pitch and 3% opacity or less, so they do not moiré at 3x. |
| **Hem** | `.dz-hem`, height 12px, `background: linear-gradient(var(--bw-teal-d), color-mix(in srgb, var(--bw-teal-d) 70%, var(--bw-teal)))`, `box-shadow: inset 0 1px 0 #ffffff1f, 0 2px 0 #0000002e`. It inherits the board's top radius through `border-radius: inherit` on its top corners. |
| **Stitching** | Always a background, never a `dashed` border, so the dash length is the same in every browser: `--stitch: repeating-linear-gradient(90deg, var(--st) 0 6px, transparent 6px 10px)` with `background-size: 100% 2px; background-repeat: no-repeat`. Vertical stitches rotate the gradient to 0deg. On canvas `--st` is `color-mix(in srgb, var(--bw-on) 40%, transparent)`; on cream it is `color-mix(in srgb, var(--bw-teal) 35%, transparent)`. |
| **Zipper** | See section 5. Teeth are `repeating-linear-gradient(90deg, var(--bw-gold) 0 4px, transparent 4px 8px)`, with a bottom `inset 0 -1px 0 var(--bw-gold-d)` on each row. |
| **Embroidered patch** | A 112px circle with `background: var(--bw-cream)`. The satin edge is a `::after` at `inset: -7px` with `background: repeating-conic-gradient(var(--bw-gold) 0 4deg, var(--bw-gold-d) 4deg 5deg)` masked to a ring by `mask: radial-gradient(circle, transparent 55px, #000 56px)`. The radial lines read as satin stitch. An inner stitch ring is a `::before` at `inset: 8px` with a 2px dotted border in `--st` (this one decorative ring may use `dotted`). Shadow: `0 4px 0 #0000002e`. |
| **Webbing** (Remind strap, away strap) | `background: repeating-linear-gradient(90deg, #00000009 0 1px, transparent 1px 3px), var(--dz-label)`, `border-radius: 6px`, stitches 4px in along the top and bottom edges, `box-shadow: 0 3px 0 #00000026`. |
| **Woven labels** (people, category tags) | `background: var(--dz-label)`, `border-radius: 3px`. Folded ends are drawn with `linear-gradient(90deg, #0000001a 0 4px, transparent 4px calc(100% - 4px), #0000001a 0)`. A vertical stitch sits 7px in from each end. Shadow: `0 2px 0 #00000026`. |
| **Satin care label** | `--dz-label` with a light-mode sheen, `linear-gradient(100deg, transparent 30%, #ffffff59 50%, transparent 70%)` (no sheen in dark). A 10px fold band at the top, `linear-gradient(#0000001a, transparent)`. Radius 2px; inset 12px on each side. |
| **Mesh pocket** | `background-color: var(--bw-teal-d)` with `radial-gradient(circle, transparent 2.2px, #ffffff14 2.6px, #ffffff14 3.2px, transparent 3.6px) 0 0 / 9px 9px`, which draws rings like mesh holes. The 14px gold elastic band on top is `repeating-linear-gradient(90deg, #3b24121f 0 2px, transparent 2px 5px), var(--bw-gold)`, which looks ruched. Radius `4px 4px 14px 14px`. |
| **Ripstop lining** | `background-color: var(--bw-cream)` with a grid made from `repeating-linear-gradient(0deg, color-mix(in srgb, var(--bw-cink) 5%, transparent) 0 1px, transparent 1px 14px)` and the same at 90deg. Full bleed (`margin-inline: -16px`), with a 24px top radius. |
| **Elastic strap** (category header) | On the `summary` itself: background colour cream, plus `repeating-linear-gradient(90deg, var(--bw-teal) 0 3px, var(--bw-teal-d) 3px 4px)` at `background-size: 100% 12px; background-position: 0 50%; background-repeat: no-repeat`. The strap is full bleed (`margin-inline: -16px; padding-inline: 16px`), and a woven tag sits on top of it. |

**Layering (back to front):** canvas, then stitches, then hardware (zipper, patch, snaps), then labels. Where the bag opens, the lining is a separate full-bleed sheet. Depth comes from short hard drop shadows of 2–4px in `#00000026`–`#0000002e`, which match the app's existing tactile buttons. There are no soft glows and no rotations. Shapes vary: a circle (patch), long rectangles with folded ends (labels), a strap with squared ends, a rounded-bottom pocket, and the toothed zipper line. The screen is not a stack of identical rounded rectangles.

## 4. Typography hierarchy

All sizes are on the existing scale. There are no exceptions.

| Role | Font | Weight | Size | Colour token |
|---|---|---|---|---|
| Patch count "19" | Nunito | 900 | 32 (`--v-t32`) | `--bw-cink` on the patch |
| Patch unit "TO GO" (uppercase, +.06em) | Nunito | 800 | 13 | `--bw-cmute` |
| Trip name "Orlando" | Nunito | 900 | 28 | `#fff` on canvas (dark: `--bw-cink`) |
| Trip meta "In 3 days · 5 nights · Flight" | Nunito Sans | 700 | 16 | `--bw-on` |
| "From Chicago", forecast line | Nunito Sans | 600 | 14 | `--bw-on`; icon `--bw-gold` |
| Zipper caption (numbers bold) | Nunito | 800 / 900 | 13 | `--bw-on`; numbers `#fff` |
| Remind strap | Nunito | 800 | 16 | `--bw-cink` on the label |
| Name label, count | Nunito 800 / Nunito Sans 700 | — | 14 / 13 | `--bw-cink` / `--bw-cmute`; chosen: `--bw-brown` on gold |
| Section headings (care label, pocket, strap tags) | Nunito | 900 | 18 | `--bw-cink`; in the mesh pocket `#fff` |
| Lining heading "19 things left to pack" | Nunito | 900 | 22 | `--bw-cink` |
| "+ 4 on the way out", notes, "Buy by Dec 21" | Nunito Sans | 600 | 14 | `--bw-cmute` (in the pocket: `--bw-on`) |
| Row name | Nunito | 800 | 16 | `--bw-cink` (existing) |
| Row people "Danielle · Ava" | Nunito Sans | 600 | 14 | `--bw-cmute` (existing) |
| Strap count "3 left" | Nunito | 800 | 13 | `--bw-brown` on `--bw-seed` |

The hierarchy has three tiers, carried by weight and surface rather than size: the patch count and trip name, then section names, then rows and notes.

## 5. Progress, trip information, people filter and categories

**Progress: the zipper** (`.dz-zip`, `role=progressbar`).
- Structure: a track with two tape halves (each 9px of `--bw-teal-d` with the weave).
  - `.dz-shut` runs from 0 to `--zp%`. It holds one 14px band of interlocking teeth: the upper and lower tooth rows overlap, with the lower row's `background-position` offset by 4px.
  - `.dz-open` runs from `--zp%` to 100%. The upper teeth sit at `top: 3px`, the lower teeth at `bottom: 3px`, and an 8px gap between them is filled with `var(--bw-cream)`. You literally see the lining through the open zipper.
  - `.dz-pull` is a slider: a 22 × 26 gold rounded body with a 2px `--bw-gold-d` outline. From it hangs a 34 × 18 pull tab pointing right, with a hole made by `radial-gradient(circle at 26px 50%, var(--bw-teal-d) 3.5px, transparent 4px)`. The pull sits at `left: clamp(14px, calc(var(--zp) * 1%), calc(100% - 14px))` and is `aria-hidden`.
- Semantics: `aria-label="Packed" aria-valuemin=0 aria-valuemax=38 aria-valuenow=19 aria-valuetext="19 of 38 in Pip’s cheeks"`. The visible caption repeats the same text.
- The state word on the right of the caption: 0% "Wide open", 1–49% "Unzipping", 50–84% "Half zipped", 85–99% "Nearly zipped", 100% "Zipped up".
- It is continuous, not one hole per item, so it scales from 3 items to 150 without layout change. Pinboard's 38-hole strip cannot do that.

**Trip information: the patch and its text column.** The patch is the trip's badge.
- Inside it: the trip icon (`P.seed`, recoloured to `--bw-teal` with no tile, 22px), the count (32px) and the unit "TO GO".
- The text column carries `P.dest`, `P.when · P.sub`, "From " + `P.from` (only when set), and the forecast nodes moved out of `P.wx`.
- Density is higher than today: the from-city and per-person counts are visible on load, and no line is hidden.

**People filter: woven name labels** (`.pf`, unchanged buttons, `data-act="pf"`).
- Each button gets a `<small>` with its count ("7/10") from `P.ppl`, and an `aria-label` such as "Matt, 7 of 10 packed".
- Labels are at least 44px tall, with 14px horizontal padding plus the folded-end inset. The row keeps its sideways scroll, with a 16px fade mask on the right edge as today.
- The chosen label turns gold with brown ink and gets a deeper `0 3px 0 var(--bw-gold-d)` shadow. This is the "sewn in" look and matches the existing chosen language.

**Categories: elastic straps on one lining.** There is one continuous surface, and each category is a strap, not a card.
- The summary is 52px tall. The woven tag on the strap holds the category icon, the name (18/900) and the count tag ("3 left").
- At the right end, the existing expand chevron sits inside a 32px cream snap circle on the strap. The whole summary is the 52px target.
- Rows sit directly on the ripstop, separated by a 1px `color-mix(in srgb, var(--bw-cink) 10%, transparent)` rule inset 56px from the left, so the rule aligns with the name, not the icon.
- **Sticky straps:** `summary { position: sticky; top: calc(120px + var(--v-safe-t)) }`. While you are inside Toiletries, its strap stays pinned under the collapsed room, and it releases when the section ends because sticky is bounded by its `<details>`. The summary paints its own cream background so rows pass under it cleanly.

## 6. The cage and the interface

Nothing is drawn over the room. The connection comes from placement, colour and timing:
1. **Pip in the bag.** The opaque hem at y 380 is the bag's mouth. Pip's lower body is hidden exactly as today, but now he reads as riding inside the duffel rather than standing behind a panel. This is the strongest character beat, and it costs no change to the art.
2. **Docking.** At scroll 260 the hem lands against the collapsed room's edge, so the cage seems to sit on the bag.
3. **One gold.** The zipper teeth, the patch's satin edge and the chosen label all use `--bw-gold`, the colour of the seed that flies into Pip's mouth and of the room's cheek meter. Gold always means "in Pip's cheeks".
4. **Synchronised feedback.** The zipper moves when the cheeks grow (section 7), so the bag and the pet respond to the same tap.
5. **Words.** The caption keeps the brand line "in Pip's cheeks". The state word gives the bag a small voice next to Pip's speech bubble without competing with it.

## 7. The feeding interaction and the checklist

**Unchanged:**
- pressing the ring (`adv`) sends the seed from the row's `.ring` to Pip's mouth;
- the cheeks grow;
- the row collapses;
- the Undo toast appears.

The row keeps its `li.it[data-id]` with `button.main` (`opt`), `button.ringb` (`adv`) and `button.more` (`more`), so `closest('[data-id]')` still works.

**What the duffel adds:**
- **Snap ring.** `.ring` becomes a press stud: a 30px circle with a 2.5px border in `--bw-teal` (dark: `--bw-teal-l` mixed 60% with white), and an inner 10px dot (`::after`, `color-mix(in srgb, var(--bw-teal) 25%, transparent)`). On `:active` it scales to .9 over `--bw-t-press`, like pressing a snap. The 44 × 44 hit area is the existing `.ringb` button.
- **Zipper advance.** After the app re-renders, the zipper animates from the previous fraction to the new one over 650ms on `--bw-spring`, and the pull slides about 9px for one item out of 38. concept.js keeps the last value in a closure variable and writes `--zf` (from) and `--zt` (to) on the element. A registered `@property --zp` makes the custom property animatable:

```css
@property --zp { syntax: '<number>'; inherits: true; initial-value: 0; }
.dz-zip { --zp: var(--zt); animation: dz-zip .65s var(--bw-spring) both; }
@keyframes dz-zip { from { --zp: var(--zf); } to { --zp: var(--zt); } }
@media (prefers-reduced-motion: reduce) { .dz-zip { animation: none; } }
```

Where `@property` is not supported, the zipper simply shows the final value.
- **Patch press.** When the count changes, the patch gets `.dz-bump` for one render: `scale 1 → 1.06 → 1` over 220ms. There is no bump in reduced motion.
- **Packed rows** (in Packed). The snap is filled `--bw-gold` with a `--bw-gold-d` border and the existing check glyph in `--bw-brown`. The name gets `text-decoration: line-through 2px dashed var(--bw-gold-d)`, a stitch drawn through it. The name keeps full ink colour, so it stays readable.
- **Category counts** ("3 left") update on re-render as today. When a strap reaches 0 the app already removes the empty group.

The checklist keeps its traditional form: tap a ring to pack, tap a row for options, use ⋯ for more, fold sections, and add an item at the top. Only the skin changes.

## 8. Every state

- **half** (default): as described above.
- **zero:**
  - the zipper is wide open (`--zp: 0`) with the pull parked at the left, and the whole track shows the cream gap;
  - the caption reads "0 of 38 in Pip's cheeks · Wide open";
  - the patch reads "38 TO GO".
- **soon** (leaving tomorrow):
  - the patch reads "N TO GO", and the meta line starts with "Tomorrow";
  - **Heading out** (`P.vleave`, `leave`) moves to the exterior, between the trip block and the Remind strap. It is a full-width 52px gold button with a brown label and the luggage icon. Its left end is shaped as a zipper pull (a 12px circular hole made with `radial-gradient`), so the main call to action is "zip it up and go". Remind stays below it.
- **empty** (no items):
  - the zipper is open; the caption uses the app's own text, "Add things to fill Pip's cheeks";
  - the patch shows the trip icon and "0 THINGS";
  - the lining opens straight to the heading, the **Add an item** field and the app's existing empty note and hamster drawing (`.nada`, existing app markup);
  - the care label and Buy next time render only if the app renders them.
- **away** (on the trip):
  - the exterior gains an **away strap** right under the trip block: a `--bw-teal-d` ribbed webbing band holding the moved `P.tripActs` nodes;
  - the Packing / Review toggle (`phase`) is restyled as a two-part buckle: two 44px halves meeting at a 2px seam, with the chosen half on `--dz-label` and cink ink, and the other half on transparent with `--bw-on` text;
  - below it, Day bag (`ckday`) and Checkout sweep (`cksweep`) are two woven labels at 48px, side by side;
  - the lining's first section is the app's own "Left behind" (folded as today).
- **review** (after the trip):
  - the zipper is fully shut, and the caption reads "Home again · unpack and tell me what you didn't use";
  - the patch shows the flag icon and the app's review count (`P.left`, for example "34 packed" or "3 unused") in the 32px slot, with the unit word under it;
  - the lining holds the app's `.hamb` block (existing hamster drawing and line), the rows with `verdict`, `verdict1` and `finish`, then Buy next time;
  - `finish` stays the gold primary button at the lining's end.
- **lastleft** (only pack-last items remain):
  - the main zipper is shut (the meter excludes pack-last items, as in the app), but the pull stays and the caption reads "38 of 38 in Pip's cheeks · 4 to pack last";
  - the patch shows "4", with the unit "LAST" and the key icon;
  - the **Top pocket** moves to the top of the lining, directly under the heading. Its gold closed-teeth top border is made more visible (2px stronger), and its background is `--bw-seed`;
  - the app's "Only pack-last things left." note stays in To pack.
- **Dark mode.** The same structure; the colours change through tokens:
  - canvas: `--bw-teal` (#0b3236), with weave lines at 3% white;
  - hem: `--bw-teal-d` (#072428);
  - labels: `--dz-label: light-dark(var(--bw-cream), var(--bw-teal-l))`, which is #1d4d52 in dark, never cream on teal, avoiding the `--bw-cream` pitfall, with `--bw-cink` (#e9f5f5) text;
  - patch: `light-dark(var(--bw-cream), var(--bw-card))` (#15403f) with cink text; the gold satin edge is unchanged;
  - lining: `--bw-cream` (#123a3e), with ripstop lines at 6% `--bw-cink`; it stays distinct from the darker canvas because of its 24px top radius and the mouth strip;
  - zipper: gold in both modes; the open gap is `--bw-cream`, so it is dark teal in dark mode and still reads as the lining;
  - mesh: `--bw-teal-d` with rings at 8% white; the gold elastic is unchanged;
  - snap: border `#8fd6d2` (the value Pinboard and the polish layer already use for dark teal accents);
  - trip name: `--bw-cink` in dark rather than `#fff`, to soften the glare.

## 9. Accessibility

- **Contrast** (computed on the token hex values):
  - `--bw-on` on `--bw-teal`, light: about 5.9:1. `#fff` on `--bw-teal`: about 6.5:1.
  - `--bw-cink` on `--bw-cream`, light: about 11:1. `--bw-cmute` on `--bw-cream`: about 5.4:1.
  - `--bw-brown` on `--bw-gold`: about 8.7:1.
  - Dark: `--bw-cink` on #1d4d52 is about 8.5:1, and on #123a3e about 11:1.
  - Mesh pocket text: `#fff` on `--bw-teal-d` with the 8% ring overlay is above 8:1. The rings are thin, so text never sits on a solid ring.
  - Graphics: the gold teeth on teal are about 3.9:1, and the snap border on cream is above 3:1.
- **Targets:** every action is at least 44 × 44:
  - labels and webbing: 44–48;
  - strap summaries: 52;
  - snaps: inside the 44px `.ringb`;
  - care-label buttons: 44;
  - Heading out: 52.
- **Focus order** follows the DOM:
  - trip switcher and Settings (room, unchanged);
  - then Remind (`ics`) or Heading out (`leave`);
  - then the away strap (`phase`, `ckday`, `cksweep`) when present, and the people labels (`pf`);
  - then weather (`wxadd`…, `wxno`) and the pocket (summary, `shop`, rows);
  - then the lining (`additem`, each strap summary followed by its rows (`opt`, `adv`, `more`), Pack last, Leave, Packed, Buy next time and `addwish`).
- Decorative layers (zipper teeth, pull, patch rings, stitches) are `aria-hidden` or pseudo-elements, so they add no focus stops. Focus rings keep the app's `#ffd28a` outline on canvas and `--focus` (#0c4a50) on cream.
- **Progress semantics:** the zipper is the one progressbar in the board, with a text `aria-valuetext`. The room's `.v-mini` stays as it is. Sticky summaries keep their native `<details>` semantics.

## 10. Implementation strategy

These files go in `design-iterations/arena-trip/dz-duffel/`: `concept.js` and `concept.css`, built with `tools/build.py` like every other mockup. Production files are not touched.

**Where every `ARENA.split` part goes**

| Part | Placement |
|---|---|
| `B` | Kept; gets class `dz-board` |
| `q` | Emptied and removed after its nodes move (as Pinboard does) |
| `seed` | Inside the patch |
| `title`/`dest`/`when`/`sub`/`from` | Trip text column |
| `wx` | Its child nodes move to the forecast line in the text column |
| `meter` | Replaced by the zipper; its numbers come from `md`/`mt` |
| `remind` | Remind strap (`ics`) |
| `tripActs` | Away strap (`phase`, `ckday`, `cksweep`) |
| `vleave` | Exterior, after the trip block (`leave`) |
| `pf` | Name-label row, counts from `ppl` |
| `wxp` | Care label (`wxadd`, `wxno`) |
| `sec.get` | Mesh pocket (`shop`, rows) |
| `hd` | Lining heading |
| `add` | Lining, directly under the heading (`additem`) |
| `sec.pack` | Unwrapped (`ARENA.unwrap`) into the lining; its kits become straps |
| `sec.last` | Lining: after the kits, or first in lastleft |
| `sec.packed`, `sec.buynext` | End of the lining (`addwish`) |
| review nodes (`.hamb`, `verdict`, `verdict1`, `finish`) | Arrive via `ARENA.rest()` into the lining |
| `ARENA.rest(P)` | Appended last inside the lining, so nothing can go missing |

**concept.js** (complete logic; markup abbreviated only where it is plain text):

```js
/* Pip's Duffel: the board is a soft travel bag; the list lives on its lining. */
(function(){
  let lastZ = null, lastN = null;
  const WORD = p => p >= 100 ? 'Zipped up' : p >= 85 ? 'Nearly zipped' : p >= 50 ? 'Half zipped' : p > 0 ? 'Unzipping' : 'Wide open';
  ARENA.concept = {
    tripHTML: orig => function(){ const h = orig(); return ARENA.dom(h, R => {
      const P = ARENA.split(R); if (!P.B) return;   // review may render no quest card
      const I = ARENA.icon, esc = ARENA.api.esc;
      const z = P.review ? 100 : P.mt ? Math.round(P.md / P.mt * 100) : 0;
      const zf = lastZ == null ? z : lastZ; lastZ = z;
      const lastN2 = P.sec.last ? P.sec.last.querySelectorAll('li.it[data-id]').length : 0;
      const onlyLast = !P.review && P.mt && P.md === P.mt && lastN2;
      const big = P.review ? P.left.match(/^\d+/)?.[0] || '' : onlyLast ? lastN2 : P.nLeft;
      const unit = P.review ? (P.left.replace(/^\d+\s*/, '') || 'home') : onlyLast ? 'last' : P.mt ? 'to go' : 'things';
      const bump = lastN != null && lastN !== big; lastN = big;
      const cap = P.review ? 'Home again · unpack and tell me what you didn’t use'
        : !P.mt ? 'Add things to fill Pip’s cheeks'
        : `<b>${P.md} of ${P.mt}</b> in Pip’s cheeks`;
      const right = P.review ? '' : onlyLast ? `${lastN2} to pack last` : P.mt ? WORD(z) : '';
      const ext = ARENA.el(`<div class="dz-ext">
        <div class="dz-hem" aria-hidden="true"></div>
        <div class="dz-zip" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt || 0}"
             aria-valuenow="${P.md || 0}" aria-valuetext="${P.mt ? `${P.md} of ${P.mt} in Pip’s cheeks` : 'Nothing to pack yet'}"
             style="--zf:${zf};--zt:${z}"><i class="dz-shut"></i><i class="dz-open"></i><i class="dz-pull"></i></div>
        <p class="dz-cap"><span>${cap}</span><span>${right}</span></p>
        <section class="dz-trip" aria-label="${esc(P.dest || '')} trip">
          <div class="dz-patch${bump ? ' dz-bump' : ''}"><span class="dz-pi"></span><b>${big}</b><small>${unit}</small></div>
          <div class="dz-tt"><h2>${esc(P.dest || P.title)}</h2>
            <p class="dz-meta">${[P.when, P.sub].filter(Boolean).join(' · ')}</p>
            ${P.from ? `<p class="dz-from">From ${esc(P.from)}</p>` : ''}<p class="dz-wx"></p></div>
        </section></div>`);
      const pi = ext.querySelector('.dz-pi');
      if (P.review) pi.innerHTML = I('flag'); else if (onlyLast) pi.innerHTML = I('key'); else if (P.seed) pi.append(P.seed);
      if (P.wx) ext.querySelector('.dz-wx').append(...P.wx.childNodes); else ext.querySelector('.dz-wx').remove();
      if (P.vleave) ext.append(P.vleave);
      if (P.remind) { P.remind.classList.add('dz-strap'); ext.append(P.remind); }
      if (P.tripActs.length) { const s = ARENA.el('<section class="dz-away" aria-label="On the trip"></section>'); s.append(...P.tripActs); ext.append(s); }
      if (P.pf) { P.pf.classList.add('dz-labels');
        P.pf.querySelectorAll('button').forEach(b => { const c = P.ppl.find(x => x.name === b.textContent.trim());
          if (c) { b.insertAdjacentHTML('beforeend', ` <small>${c.d}/${c.n}</small>`); b.setAttribute('aria-label', `${c.name}, ${c.d} of ${c.n} packed`); } });
        ext.append(P.pf); }
      if (P.wxp) { P.wxp.classList.add('dz-care'); ext.append(P.wxp); }
      if (P.sec.get) { P.sec.get.classList.add('dz-mesh'); ext.append(P.sec.get); }

      const lin = ARENA.el('<div class="dz-lining"><div class="dz-mouth" aria-hidden="true"></div></div>');
      if (P.hd) lin.append(P.hd);
      if (onlyLast && P.sec.last) { P.sec.last.classList.add('dz-pocket', 'dz-hot'); lin.append(P.sec.last); }
      if (P.add) lin.append(P.add);
      if (P.sec.pack) { const pk = ARENA.unwrap(P.sec.pack); pk.classList.add('dz-pack'); lin.append(pk);
        const add2 = pk.querySelector(':scope > form.add'); if (add2) pk.before(add2);
        pk.querySelectorAll('details.sec[data-fold^=trip-kit-] > summary').forEach(s => {
          const tag = document.createElement('span'); tag.className = 'dz-tag'; tag.append(...s.childNodes); s.append(tag); }); }
      if (!onlyLast && P.sec.last) { P.sec.last.classList.add('dz-pocket'); lin.append(P.sec.last); }
      for (const k of ['packed', 'buynext']) if (P.sec[k]) lin.append(P.sec[k]);
      if (P.q) P.q.remove();
      P.B.classList.add('dz-board');
      const rest = ARENA.rest(P);          // review blocks, install banner, anything new
      lin.append(...rest.childNodes);
      P.B.append(ext, lin);
    }); }
  };
})();
```

Notes on the script:
- In the review phase the app may not render `.v-quest`. The guard is therefore only `if (!P.B) return;`, and `P.q` is removed only when present. The exterior is still built from `P.t` and `P.left`.
- `P.add` sits inside `sec.pack`. The `pk.before(add2)` line puts it in the lining, above the kits and under the heading. It is never moved to the end.

**Key CSS** (on top of section 3; all selectors start `body[data-view=trip] #app` to win over the polish layer, shortened here to `#app`):

```css
#app .v-board.dz-board { --dz-label: light-dark(var(--bw-cream), var(--bw-teal-l));
  --st: color-mix(in srgb, var(--bw-on) 40%, transparent); padding-top: 0;
  background-color: var(--bw-teal); background-image: /* weave + twill, section 3 */; }
#app .dz-ext { display: grid; gap: 12px; }
#app .dz-hem { height: 12px; margin: 0 -16px; border-radius: inherit; /* section 3 */ }
#app .dz-zip { position: relative; height: 32px; margin-top: 16px; border-radius: 8px;
  background: var(--bw-teal-d); box-shadow: inset 0 2px 0 #00000033; overflow: visible; }
#app .dz-shut { position: absolute; inset: 9px auto 9px 0; width: calc(var(--zp) * 1%);
  background: repeating-linear-gradient(90deg, var(--bw-gold) 0 4px, var(--bw-gold-d) 4px 5px, transparent 5px 8px); }
#app .dz-open { position: absolute; top: 4px; bottom: 4px; left: calc(var(--zp) * 1%); right: 0;
  background: repeating-linear-gradient(90deg, var(--bw-gold) 0 4px, transparent 4px 8px) top / 100% 7px no-repeat,
              repeating-linear-gradient(90deg, transparent 0 4px, var(--bw-gold) 4px 8px) bottom / 100% 7px no-repeat,
              linear-gradient(var(--bw-cream), var(--bw-cream)) center / 100% 8px no-repeat; }
#app .dz-pull { position: absolute; top: 3px; left: clamp(14px, calc(var(--zp) * 1%), calc(100% - 14px)); width: 22px; height: 26px;
  translate: -50% 0; border-radius: 7px; background: var(--bw-gold); box-shadow: 0 0 0 2px var(--bw-gold-d), 0 3px 0 #0000002e; }
#app .dz-pull::after { content: ""; position: absolute; left: 14px; top: 4px; width: 34px; height: 18px; border-radius: 9px;
  background: radial-gradient(circle at 26px 50%, var(--bw-teal-d) 3.5px, transparent 4px), var(--bw-gold); box-shadow: 0 2px 0 var(--bw-gold-d); }
#app .dz-cap { display: flex; justify-content: space-between; margin: 0; font: 800 var(--v-t13) var(--bw-head); color: var(--bw-on); }
#app .dz-cap b { color: #fff; font-weight: 900; }
#app .dz-trip { display: grid; grid-template-columns: 112px 1fr; gap: 16px; align-items: center; margin-top: 2px; }
#app .dz-patch { position: relative; width: 112px; aspect-ratio: 1; border-radius: 50%; display: grid; place-content: center; justify-items: center;
  background: light-dark(var(--bw-cream), var(--bw-card)); color: var(--bw-cink); box-shadow: 0 4px 0 #0000002e; }
#app .dz-patch b { font: 900 var(--v-t32)/1 var(--bw-head); }
#app .dz-patch small { font: 800 var(--v-t13) var(--bw-head); text-transform: uppercase; letter-spacing: .06em; color: var(--bw-cmute); }
#app .dz-tt h2 { margin: 0; font: 900 var(--v-t28)/1.15 var(--bw-head); color: light-dark(#fff, var(--bw-cink)); }
#app :is(.dz-strap, .dz-labels button, .dz-away button) { background-color: var(--dz-label); color: var(--bw-cink); min-height: 44px; border-radius: 3px; }
#app .dz-labels button[aria-pressed=true] { background: var(--bw-gold); color: var(--bw-brown); box-shadow: 0 3px 0 var(--bw-gold-d); }
#app .dz-lining { position: relative; margin: 24px -16px calc(-1 * (var(--v-tabbar-h) + 28px + var(--v-safe-b)));
  padding: 34px 16px calc(var(--v-tabbar-h) + 52px + var(--v-safe-b)); border-radius: 24px 24px 0 0;
  background-color: var(--bw-cream); color: var(--bw-cink); --ink: var(--bw-cink); --mute: var(--bw-cmute);
  --st: color-mix(in srgb, var(--bw-teal) 35%, transparent); /* + ripstop grid */ }
#app .dz-lining details.sec > summary { position: sticky; top: calc(120px + var(--v-safe-t)); z-index: 2; min-height: 52px;
  margin-inline: -16px; padding-inline: 16px; background-color: var(--bw-cream); }
#app .dz-pack details.sec[data-fold^=trip-kit-] > summary { background-image: repeating-linear-gradient(90deg, var(--bw-teal) 0 3px, var(--bw-teal-d) 3px 4px);
  background-size: 100% 12px; background-position: 0 50%; background-repeat: no-repeat; }
#app .dz-lining details.sec > summary .st { color: var(--bw-cink); }
#app .dz-lining .list { background: none; box-shadow: none; }
#app .dz-lining .list .it { background: none; }
#app .dz-lining .it.done .nm { text-decoration: line-through 2px dashed var(--bw-gold-d); }
#app .dz-mesh { --ink: #fff; --mute: var(--bw-on); /* mesh + elastic, section 3 */ }
@media (prefers-reduced-motion: reduce) { #app .dz-patch.dz-bump { animation: none; } }
```

**Reused unchanged:**
- every app node, button, form, select, `details` and `data-act`;
- the room and `.v-mini`;
- the seed flight, cheek growth, row collapse and toast;
- the row markup;
- the empty-state and review illustrations (existing app markup);
- the tab bar.

**Where every board action ends up:**

| Action | Location |
|---|---|
| `ics` | Remind strap (exterior) |
| `leave` | Exterior, under the trip block (soon) |
| `phase`, `ckday`, `cksweep` | Away strap (exterior) |
| `pf` | Name labels (exterior) |
| `wxadd`, `wxno` | Care label (exterior) |
| `shop` | Mesh pocket (exterior) |
| `additem` | Top of the lining |
| `adv`, `opt`, `more` | Every row: pocket, straps, Top pocket, Packed |
| `addwish` | Buy next time (lining) |
| `verdict`, `verdict1`, `finish` | Lining, in review |

**Build order** (about half a day):
1. Write concept.js as above, then check that every `data-act` count matches the unmodified build with `document.querySelectorAll('[data-act]')` per demo scenario.
2. Add the canvas, hem, zipper, caption and patch, then screenshot half, zero and lastleft.
3. Add the labels, strap, care label and mesh pocket.
4. Add the lining, straps (sticky) and snaps, then screenshot scrolled to 700 and 1200.
5. Do the dark pass and the away and review passes, then run the axe walk-through from `tests/test_app.py` against the mockup.

## Acceptance checks

These were written first and the design was checked against each one. All pass on paper; the builder re-runs them in the browser.

| # | Check | Result |
|---|---|---|
| 1 | Board top stays at y 380, is opaque over Pip's lower body and keeps its top radius | Pass: the hem is opaque teal-d and `margin-top` is untouched |
| 2 | Nothing is added to the room; no element is drawn above y 380 | Pass: no negative offsets; the pull tab stays inside the 32px track |
| 3 | No new image files; only CSS, the sprite and existing app markup | Pass |
| 4 | Every type size is on the scale | Pass: the largest is 32 |
| 5 | All 17 board actions are reachable in their states | Pass: see the action table |
| 6 | Exactly one progressbar in the board, with a text value | Pass |
| 7 | Text contrast is at least 4.5:1 and graphics at least 3:1, light and dark | Pass: see section 9 |
| 8 | No `--bw-cream` text on teal in dark mode | Pass: labels use `--dz-label`, and trip text uses `--bw-on`/cink |
| 9 | Every target is at least 44 × 44 | Pass |
| 10 | Add an item stays at the top of the list | Pass |
| 11 | No rotations; scanning stays on a straight grid | Pass |
| 12 | The seed flight, cheeks, collapse and Undo are unchanged | Pass: the `li[data-id]` structure is untouched |
| 13 | Reduced motion removes the zipper and patch animations | Pass |
| 14 | `ARENA.rest` output is placed, so nothing rendered can go missing | Pass |

## 11. Risks and trade-offs

- **"It's still a card stack with fabric textures."** The exterior has one circle, labels, a strap and a pocket, each a different shape. The list is one full-bleed lining with straps instead of one card per category. That is the structural break from both today's board and Pinboard.
- **The list starts lower than today** (about 330px below the fold with the demo data, because the care label and mesh pocket come first). This is accepted under the user's instruction not to over-weight above-the-fold packing. If the build shows it feels slow, the cheapest fix is to move the mesh pocket into the lining after Pack last. That changes section order, so it needs approval.
- **Texture noise at 3x.** The weave lines are 1px at 3% opacity. If screenshots show moiré, drop the 0deg weave layer and keep only the twill.
- **Sticky straps** depend on the collapsed room being 120px plus the safe area. If the room's minimum height differs, read it from the same variable the room uses. Sticky is bounded by each `<details>`, so straps never pile up.
- **`@property` support.** Older Safari shows the final zipper position without the slide. The function is unchanged.
- **Layout changes to flag:**
  - The people filter gains visible counts. This is more information, from existing data.
  - Heading out moves from the end of the list to the exterior.
  - In lastleft, the Pack last section moves to the top of the lining.
  - The `.v-quest` card, the 44px count numeral and the punched strip are not used.
  - No character interaction or functionality changes.
- **Copy additions:** the zipper state words ("Half zipped" and so on), "From Chicago" and the review caption are new strings. They are short and kept in the app's voice, but they are new.
- **Dark mode lining vs canvas:** #123a3e against #0b3236 is a quiet step. The mouth strip and the 24px radius carry the separation. If it is too quiet, raise the ripstop lines to 8%.
