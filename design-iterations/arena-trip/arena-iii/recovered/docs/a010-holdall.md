# Holdall: the Trip board as Pip's travel bag

## 1. Name and thesis

**Holdall.** The board is the front panel of a soft canvas travel bag, and Pip is sitting inside it. A brass zipper runs edge to edge along the board's top seam, just under Pip's tummy. Every item you pack slides the zipper pull a little further, so a finished list means a zipped bag with Pip peeking out of the top. Each section is a different part of the bag: the trip is a sewn-in label, people are name tapes, categories are patch pockets, pack-last things go in the zipped front pocket, packed things sit in the lining, and Buy or prep is a little errand pouch.

**Why it suits a virtual pet and a packing utility.** It starts from the person using it. Picture Matt at the dresser at 9 pm with a toddler asleep down the hall, holding the phone in one hand and a pair of shorts in the other. He packs in bursts over three evenings. Each time he opens the app he needs to know three things: how far he has got, whose things are behind, and what to put in next. He is also filling a real bag while he does it. The current board shows the list as generic cards. Holdall makes the screen the same object as the one in his hands, so the progress indicator (a zipper closing), the categories (pockets) and the people filter (the name tapes parents really sew into children's clothes) all explain themselves without labels. The pet layer still works the same way: each packed item feeds Pip a seed, and the bag he is sitting in closes around him.

### Where it came from (first principles)

These facts can't be argued with, and the design is built only from them:

1. **The board is physically in front of Pip.** Its top edge hides his lower body, so it already reads as an object in the cage foreground. It should be a real object, not an abstract panel.
2. **A packing session ends with a closed bag.** That is the honest finish line, and it is more meaningful than a filled bar.
3. **The item is the progress unit and the seed is the reward unit.** Both already exist and stay unchanged.
4. **The user is a parent working one-handed in short bursts.** Resuming at a glance and making big, calm tap targets matter more than showing the whole list above the fold.
5. **Generic containers carry no meaning.** Each surface below exists because the bag really has that part, and each part does a job.

I kept conventions only where they earned their place again. The progress bar stays, but as the zipper. Chips stay, but as name tapes with counts. The rounded card is dropped as a default container. Rows on a light surface stay, because the existing rows are readable and accessible.

### How it differs from the earlier open-suitcase exploration

That concept put a vertical fill gauge inside the same teal card stack. Holdall changes the material of the whole board, from paper and card to canvas, stitching and brass. It puts the progress on the seam that physically meets Pip. It also gives every section a construction that means something: the front pocket is for last things, the lining is for things already packed, and the errand pouch is for things to buy.

## Assumptions

- The room (cage art, Pip, bubble, props, switcher, Settings, the 22px rounded teal lip drawn by `.scenebar.v-room::after`, and the `.v-mini` meter) is untouched. The lip reads as the bag's rolled top edge.
- Per-person counts come from the app's own hidden `.ppl` line (`Matt 7/10 …`). Those totals include pack-last and buy items, so they do not add up to the cheek count (19 / 38). For that reason the Everyone tape carries no number.
- There are two small copy additions. The review label headline is "Time to unpack", and the unwrapped To pack list gets a plain "To pack" heading. All other text is the app's own.
- The viewport is 390 × 844, the demo data is the Orlando trip, and the mockup harness is used as described (`concept.css`, `concept.js`, `ARENA.split`).

## 2. Composition at 390 × 844

Board coordinates are measured from the top of the viewport when the page is not scrolled. The board starts at y 380. The room's lip covers y 359–381.

### Visible on load (state `half`)

| y (px) | Element | Size | Notes |
|---|---|---|---|
| 386–416 | **Zipper** `.hz-zip` | 390 × 30, full bleed (`margin: 0 -16px`) | Brass teeth on a darker teal tape, with a stitch row above and below. Left of the pull the teeth are interlocked (closed). Right of the pull they part to show the dark inside of the bag. At 19/38 the pull sits at x 195, straight under Pip. |
| 406–432 | Zipper **pull tab** | slider 26 × 22, hanging seed-shaped tab 18 × 26 | The tab hangs over the label's top edge by about 8px, so the two layers overlap. |
| 424–646 | **Sewn-in label** `.hz-label` | 358 × ~222, x 16–374 | White woven label with 12px folded ends at left and right, each with a vertical stitch. Square corners (3px). |
| 438–454 | · kicker | 13px caps | `ORLANDO · IN 3 DAYS` |
| 458–490 | · headline | 32px numeral + 22px words | **19** left to pack |
| 500–574 | · care symbols | 2 × 2 grid, cells about 150 × 28 | Like a garment care label: [flight] 5 nights · Flight / [umbrella] 71–86°F, rain likely / [seed] **19 of 38** in Pip's cheeks / [luggage] + 4 on the way out. A dashed stitch line sits above the grid. |
| 586–630 | · action slot | 310 × 44 | "Remind me the night before" as a stitched strip (dashed border). In `soon` the gold Heading out button takes this slot. |
| 662–706 | **Name tapes** `.pf.hz-tapes` | 44px tall, scroll sideways, bleeds off the right edge | `Everyone` · `Matt 7/10` · `Danielle 6/10` · `Ava 6/15` · `Shared 0/12`. "Ava 6/15" lets a parent see at once who is behind. |
| 722–750 | Weather heading | 18px on canvas | umbrella icon + "For the weather" |
| 756–800 | Weather patches | 44px patches | Their tops show above the tab bar (774). |

The page does not try to show a packing row above the fold, as the brief asked. On load the screen shows the bag, how full it is, whose things are behind, and when you leave.

### As the room collapses (scroll 0 → 260)

The room's height is `380 − scroll` and the board's top is `379 − scroll`, so **the zipper stays glued under the room's lip for the whole collapse**. As Pip shrinks into the compact bar, the bag's seam travels up with him. After 260px the room stops at 120px and the board slides beneath it. The zipper goes under the room at that point, and the room's own `.v-mini` meter (already fading in over the second half of the collapse) takes over as the progress display. No progress display is lost and none is duplicated.

At scroll 260 the zipper sits at y 126–156, the label at 164–386, the tapes at 402–446, the weather patches at 462–538, and the errand pouch starts at 554.

### The scrolled list (top to bottom, 16px gaps)

1. **Weather patches** (`.wxp`): round embroidered patches on bare canvas. Height about 100.
2. **Errand pouch** (Buy or prep): mustard canvas with a closed mini zipper across its top. Header 56, note line 44, rows 64 each.
3. **"To pack"** heading on canvas (18px), then **Add an item**: a stitched-in white field, 52 tall, **at the top of the list** (this fixes a known Pinboard weakness).
4. **Patch pockets**, one per category (Clothes, Toiletries, Tech, Documents, Health, Kids, Beach, Theme park). Each pocket has:
   - a 56px hem header with the category title, a count, and a row of stitches (one per item in the category, gold when packed);
   - a fabric loop tab in the category's own colour sticking out 8px from the pocket's left edge;
   - straight edges with rounded bottom corners (6 / 22px), like a real patch pocket;
   - rows of 64px separated by stitched lines.

   Down the left margin the loop tabs make a coloured index you can scan quickly.
5. **Front pocket** (Pack last): a pocket with a closed brass zipper across its top edge.
6. **Heading out** (only if it also appears in the "All in" state inside To pack).
7. **Lining** (Packed, collapsed by default): a recessed darker teal panel with a fine diagonal twill. It holds the packed rows.
8. **Ghost pocket** (Buy next time): only a dashed outline sewn on the canvas, a pocket that hasn't been made yet, with the addwish field inside.

## 3. Surfaces, textures, layering and shapes (CSS only)

One stitch weight (2px) and one stitch rhythm (6px on, about 5px off) are used everywhere. Each surface has one texture at most, with 3–5% contrast. Nothing floats on a blurred shadow: soft goods sit flat, with a 2px seam shadow (`0 2px 0 var(--bw-edge)`).

| Surface | Construction |
|---|---|
| **Canvas** (board) | `--bw-teal` plus two `repeating-linear-gradient`s 1px wide on a 4px period, horizontal light at 4% and vertical dark at 6%. This gives a plain weave, opaque everywhere, so Pip's lower body stays hidden. |
| **Zipper tape** | A `::before` band 16px tall in `--bw-teal-d`. The two stitch rows are `::after` gradients (2px tall, `--hz-thread`). |
| **Closed teeth** | `.hz-shut`, width `calc(var(--p) * 1%)`. Two stacked repeating gradients, gold on a 6px period on top and gold-d offset by half a period underneath, overlapping by 2px. Together they read as an interlocked chain. |
| **Open teeth** | `.hz-open` runs from `--p` to the right edge. It has two separate tooth rows and an 8px "mouth" band (`--hz-mouth`, the dark inside of the bag). A `clip-path` V makes the teeth converge into the pull. |
| **Pull** | A gold slider with an inset highlight, plus a hanging tab in the brand's **seed shape** (`border-radius: 50% 50% 46% 46% / 58% 58% 42% 42%`, the same shape as `.pseed` and the row badges) with a punched hole. |
| **Label** | `--bw-card` (light) or `#1b4a48` (dark), with fine horizontal ribbing on a 3px period. `::before` and `::after` draw 12px folded ends, slightly darker and each with a vertical stitch. |
| **Name tape** | White ribbon with square corners (2px). Thin sewn lines run 6px in from each end, drawn as a background gradient so they never clip a focus ring. |
| **Patch (weather)** | A pill with a 2px dashed gold-d inner stitch (`border`), then a 4px fill-coloured ring and a 2px teal-d edge (`box-shadow` stack). Together these look like a merrowed embroidered edge. |
| **Pocket** | `--bw-cream` (light) or `--bw-card` (dark), with a faint vertical weave. `::after` is an inset dashed perimeter stitch. `::before` is the coloured loop tab. The summary hem gets a stitch line and a 2px fold shade. |
| **Errand pouch** | `--bw-gold` (light) or `#4a3a1c` (dark), with a horizontal weave. `::before` is a closed zipper 6px tall across the top. |
| **Front pocket** | A pocket whose `::after` is a brass zipper strip instead of the perimeter stitch. |
| **Lining** | `--bw-teal-d` with a 45° twill and an inset top shadow, so it reads as recessed inside the bag. |
| **Ghost pocket** | No fill, with a 2px dashed `--bw-on` outline at 45% opacity. |
| **Strap** (on the trip) | A full-bleed band of `--bw-teal-d` with vertical webbing ribs (1px on a 3px period) and stitch rows top and bottom. It crosses the bag from edge to edge like a luggage strap. |

**Layering (back to front):** canvas → lining (recessed) → pockets, pouch and label (flat, 2px seam) → zipper tape → zipper pull tab (`z-index: 2`, overlapping the label) → room (fixed, `z-index: 30`) → tab bar.

**Composition rhythm:** full-bleed elements (zipper, strap, the tapes bleeding off the right edge) alternate with inset elements (label, pockets), so the page stops reading as a column of identical cards. The pocket shape (square top, rounded bottom), the label shape (square with folded ends) and the patch shape (pill) are all different.

## 4. Typography hierarchy

Every size is on the existing scale (13/14/16/18/22/32). **There are no exceptions**, so Pinboard's 44px numeral problem does not come back.

| Role | Font | Weight | Size | Colour token |
|---|---|---|---|---|
| Label kicker (`ORLANDO · IN 3 DAYS`) | Nunito | 800, caps, +0.08em | 13 | `--bw-cmute` |
| Count numeral (**19**) | Nunito | 900, tabular | 32 | `light-dark(--bw-teal, #8fd6d2)` |
| Count words ("left to pack") | Nunito | 900 | 22 | `--bw-cink` |
| Care-symbol text | Nunito Sans | 700 (bold value 800) | 13 | `--bw-cink` |
| Remind strip | Nunito | 800 | 16 | `light-dark(--bw-teal, #8fd6d2)` |
| Reminder saved note | Nunito Sans | 600 | 14 | `light-dark(--bw-teal-d, --bw-cink)` on `--bw-teal-l` |
| Heading out | Nunito | 900 | 18 | `--bw-brown` on `--bw-gold` (existing `.v-btn`) |
| Name tape name | Nunito | 800 | 16 | `light-dark(--bw-teal-d, --bw-cink)` |
| Name tape count | Nunito Sans | 700, tabular | 13 | `--bw-cmute`; `#5a3a10` when selected (gold) |
| Canvas headings ("For the weather", "To pack") | Nunito | 900 | 18 | `#fff` |
| Pocket / pouch / lining title | Nunito | 900 | 18 | `--bw-cink`, pouch `--ink`, lining `--bw-on` |
| Pocket count ("3 left") | Nunito | 800 | 13 | `light-dark(--bw-teal-d, --bw-cink)` on `--bw-teal-l` |
| Row name | Nunito Sans (existing) | 700 | 16 | `--ink` of its surface |
| Row people line | Nunito Sans | 600 | 13 | `--mute` of its surface |
| Pouch note / Copy shopping list | Nunito Sans 600 / Nunito 800 | | 14 | pouch `--mute` / `--ink` |
| Patch labels | Nunito | 800 | 16 | `--bw-cink`, Add all `--bw-brown` |

## 5. Progress, trip information, people filter and categories

**Progress: the zipper.** The pull's position is the app's own percentage (`P.pct`, the same number as the cheek meter). It is a real `role="progressbar"` with `aria-valuenow="19" aria-valuemax="38" aria-valuetext="19 of 38 in Pip's cheeks"`, and the same value is printed in the label's seed care cell. At 0% the bag is wide open and the pull sits at the far left. At 100% the teeth are interlocked all the way across and the pull sits at the right edge. The pull slides with a spring, timed to the cheek pop (see section 7).

**Trip information: the label.** There are three tiers:
1. **Kicker:** where and when.
2. **Headline:** the single number that matters ("19 left to pack").
3. **Care symbols:** four facts in boxed line icons, like a garment care tag: trip length and mode, forecast, cheek count, and things for the way out.

The label has one action slot. It holds Remind (3+ days out), Heading out (leaving within a day) or nothing.

**People filter: name tapes.** These are the same `.pf` buttons with `data-act="pf"`, restyled as woven name tapes, each with a per-person count. Selecting one turns it gold, the brand's chosen colour. The row scrolls sideways with scroll-snap and bleeds off the right edge to hint that there are more tapes.

**Categories: patch pockets.** Each `details.sec[data-fold^=trip-kit-]` stays a real collapsible `<details>`. What changes:
- **Loop tab:** in the kit's colour (`--k`, read from the summary's own `.badge`), so categories can be told apart by colour from the left margin.
- **Stitch meter:** in the hem, one 3px stitch per item in that category for the current people filter, gold when packed. For example, Toiletries shows 12 stitches, of which 3 are gold, beside "9 left". This gives each category its own progress without another bar.
- **Count chip:** reads "9 left" (the app's number plus the word "left").

## 6. The relationship between Pip's cage and the interface

- **The seam is the meeting point.** The room's existing rounded lip becomes the bag's rolled top edge. The zipper sits directly under it, across Pip's waist. Pip appears to sit in the open bag, and the board edge that already hides his lower body is now the bag's front panel. Nothing in the room moves or changes.
- **Packing visibly closes the bag around him.** The seed flies into his mouth and his cheeks grow (unchanged), and in the same moment the zipper creeps across in front of him. This joins the character reward and the utility progress in one gesture.
- **The pull lives under Pip.** At 50% the pull hangs right under his belly, so the most-watched point of the screen sits between the character and the list.
- **The seed is the shared atom.** The seed shape already appears in the seed that flies, the row badges and `.pseed`. Holdall repeats it in the zipper pull and the care cell's cheek symbol, so the interface and Pip's world share one visual vocabulary.
- **The handoff on scroll** (section 2) keeps the seam attached to the room until the room becomes the compact bar.

## 7. The feeding interaction and the checklist

The checklist is still a checklist. Every row is the app's own `li.it` with `button.main` (`opt`), `button.ringb` (`adv`) and `button.more` (`more`). Only the styling changes.

**The checkbox is a press-stud.** It is a 30px ring with a 2.5px teal border and a faint centre dot, like the socket half of a snap fastener. Packed rows keep the existing gold fill with the brown check, so the state is still shown by the familiar check mark.

**Packing one item, step by step:**

| t (ms) | What happens | Source |
|---|---|---|
| 0 | Thumb presses the stud. `ringb` scales to 0.9 (existing). The ring fills gold with a check, and a gold ring pulse spreads out 10px (`hz-snap`, 260ms). The item name gets a dashed gold-d stitch-through. | existing `.packing` + concept CSS |
| 0–340 | A seed arcs from the ring to Pip's mouth. | `pipFeed`, unchanged |
| 340–700 | Pip gulps. | unchanged |
| 260–490 | The row folds shut (existing `leaveRow`), then the app re-renders. | unchanged |
| ~490 | `after()` re-applies the previous zipper position, then sets the new one with a `transition-delay` of `700 − elapsed`. | `concept.js` |
| 700–960 | **The cheeks pop and the zipper pull slides to its new place at the same moment** (`--p` transition, 600ms `--bw-spring`). The tab swings on arrival (`hz-swing`). The pocket's newest gold stitch sews itself in (`hz-sew`, scaleX 0 → 1). | unchanged cheeks + concept |
| — | Toast with Undo (unchanged). Undo re-renders and the pull slides back with no delay. | unchanged |
| last item | The pull reaches the end and does a small hop (`hz-zipped`). Pip's line becomes "Not one more seed." and the app's all-packed celebration runs. | concept + existing |

When reduced motion is on, the seed flight, the slide, the swing and the stitch animation are all skipped (`pipFeed` already skips the seed), and the zipper simply shows its final position.

Group rows (one row for Danielle and Ava's toothbrushes), quantities, options (`opts` panel), Pack last, Unpack and Need to buy work exactly as now, because the rows are the app's own markup.

## 8. Every state

| State | What changes |
|---|---|
| **half** (default) | As described above. Pull at 50%. Slot = Remind. |
| **zero** | Pull at the far left and the whole zipper is open, showing the dark mouth. Headline "38 left to pack". Tapes read 0/10, 0/10, 0/15, 0/12. Remind is hidden (the app needs 3+ packed). Pip's bubble reads "My cheeks are empty. Tap something in." Every stitch meter is plain. |
| **soon** (leaving tomorrow) | The slot holds **Heading out** (the gold `.v-outcta`, 52px, full label width), the action that matters that evening. Kicker "ORLANDO · TOMORROW" (the app's own `when`). Remind does not render in this window. |
| **empty** | The zipper is wide open and decorative (`aria-hidden`; there is nothing to measure). Headline "Nothing on the list yet". Care cells show nights, mode and weather only. Weather patches double as starter items. Under To pack, the Add field is followed by the app's own empty message ("Nothing here yet…" with the line-drawn Pip). |
| **away** | Kicker "ORLANDO · AWAY". Headline "8 left to pack". Pull at about 79%. Under the label, the **strap** runs full width holding Packing / Review (segmented), then Day bag and Checkout sweep (`ckday`, `cksweep`, `phase`, and "Home? Review trip" when the app shows it). The pocket for unpacked items stays a collapsed `<details>` titled "Left behind" (the app's behaviour). There are no weather patches (the app does not show them while away). |
| **review** | The zipper is **unzipped**: pull at the left, aria-hidden. You are home and the bag is open again. Kicker "ORLANDO · BACK HOME", headline "Time to unpack". There are no care cells for weather or cheeks, only nights and mode. The app's own review block follows: Pip's "What didn't you use?" with `verdict` and `verdict1` rows inside a cream pocket (`rv-items` gets `.hz-pocket`), then `finish`, then Buy next time as the ghost pocket. |
| **lastleft** | The main list is done, so the zipper is fully closed with the pull at the right. Headline "Main list done". The care cell reads "+ 4 on the way out". The **front pocket (Pack last) moves up to sit right under the name tapes**, because on the morning you leave the only job is chargers, wallet, ID and medication. To pack shows the Add field and "Only pack-last things left." |
| **Dark mode** | The surfaces lighten in order of importance: label `#1b4a48` (lightest) > pockets `--bw-card #15403f` > canvas `--bw-teal #0b3236` > lining `--bw-teal-d #072428` (darkest, recessed). The brass zipper keeps gold `#ffb84e`/`#d98a1c` and becomes the brightest thing on the board, a warm glow under Pip. The weave drops to 3% light and 9% dark. Stitches become `#ffffff33` on canvas and `--bw-cink` at 22% on surfaces. The errand pouch becomes `#4a3a1c` (the dark `--bw-seed`) with `#ffcf7a` ink, not a loud gold slab. Teal accents switch to `#8fd6d2`. `--bw-cream` is never used as text on teal. |

## 9. Accessibility

**Contrast** (WCAG 2.1 AA, ratios computed from the tokens):

| Pair | Light | Dark |
|---|---|---|
| Label ink / label | `#123a3f` on `#fff` 12.3 | `#e9f5f5` on `#1b4a48` 8.9 |
| Kicker, care, tape counts (`--bw-cmute`) | `#4f6b6e` on `#fff` 5.7 | `#a9c8ca` on `#1b4a48` 5.6 |
| Count numeral | `#13656d` on `#fff` 6.8 | `#8fd6d2` on `#1b4a48` 6.0 |
| Pocket ink / mute | 11.7 / 5.4 on `#fff8ea` | 10.3 / 6.4 on `#15403f` |
| Pouch ink / mute | 8.4 / 6.0 on `#ffb84e` | 7.6 / 6.6 on `#4a3a1c` |
| Canvas headings `#fff` | 6.8 on `#13656d` | 13.8 on `#0b3236` |
| Ghost pocket mute `#cfe7e7` | 5.2 on `#13656d` | `#a9c8ca` 7.7 on `#0b3236` |
| Lining ink / mute | `#e2f3f3` 8.7 / `#b9dcdc` 6.8 on `#0c4a50` | 14.2 / 9.1 on `#072428` |
| Reminder saved note | `#0c4a50` on `#d9efef` 8.3 | `#e9f5f5` on `#1d4d52` 8.4 |
| Snap ring (non-text, 3:1) | teal on cream 6.4 | `#8fd6d2` on `#15403f` 6.9 |
| Focus ring on canvas | `#ffd28a` on teal 4.8 | higher |

**Targets.** Stud `ringb` 48 × 52 (existing). Options `more` 44 × 44. Name tapes, Remind, patches, Not now, Copy shopping list and strap buttons are all at least 44px tall. Heading out is 52. The Add field is 52 with a 44 × 44 add button. The zipper is not interactive, so it does not need a target.

**Focus order.** This is DOM order, which matches what you see: room controls (unchanged) → label slot (Remind or Heading out) → strap (Packing, Review, Home? Review trip, Day bag, Checkout sweep) → name tapes → Quick turnaround and Let Ava pack (when the app shows them) → weather patches, Add all, Not now → Buy or prep summary, Copy shopping list, rows → Add field, category, who, Add → each pocket summary and its rows → Pack last → Packed → Buy next time. In `lastleft`, Pack last comes straight after the tapes. No focusable element is hidden. Decorative pseudo-elements, the stitch meters and the zipper parts are `aria-hidden` or are pseudo-elements. Focus rings use `--focus`: gold on canvas, dark teal `#0c4a50` on light surfaces. No decorative `outline` is used anywhere, so focus rings are never overridden or clipped.

**Progress semantics.** There is one progressbar (the zipper) with a numeric value and text, and the same figure is visible as text in the label. When there is nothing to measure (empty, review) the zipper is `aria-hidden` and the headline carries the meaning. Name tapes read as "Matt, packed 7/10" because of a visually hidden "packed".

## 10. Implementation strategy

**Folder:** `design-iterations/arena-trip/iii-holdall/` with `TITLE` ("Holdall"), `concept.css` and `concept.js`. Build with `python3 design-iterations/arena-trip/tools/build.py iii-holdall`. Production files are never touched.

### Where every `ARENA.split` part goes

| Part | Destination |
|---|---|
| `B` | Gets class `hz-board` (the canvas). Its children are rebuilt as `div.hz` plus `ARENA.rest()`. |
| `q` | Read for `title`, `sub`, `seed`, `wx` and `aria-label`, then removed, like Pinboard. Its `.v-meter` is replaced by the zipper progressbar. |
| `seed`, `wx` | Their icon and text are copied into care cells. |
| `meter`, `md`/`mt`/`pct` | Zipper position and aria values, plus the seed care cell. |
| `remind` | Label slot. |
| `vleave` | Label slot (takes priority over remind). |
| `tripActs` | Wrapped in `section.hero.v-quest.hz-strap` (keeps the existing `.hero .phase` and `.awayb` control styles). |
| `hd`, `left`, `later`, `nLeft` | Headline and the "on the way out" care cell. `hd` is removed. |
| `pf`, `ppl` | Name tapes with counts. |
| `.turn`, `.kidgo` (board children) | Placed right after the tapes (Pinboard let them drop to the end). |
| `wxp` | `.hz-patches`. |
| `sec.get` | `.hz-pouch`. |
| `sec.pack` | Unwrapped into `div.hz-main` with a "To pack" `h2` when not away. While away it stays a `<details>` pocket. |
| `add` | Stays first inside To pack. |
| `kits` | `.hz-pocket`, with `--k`, a stitch meter and "left" added to the count. |
| `sec.last` | `.hz-pocket.hz-outer`, moved up in `lastleft`. |
| `sec.packed` | `.hz-lining`. |
| `sec.buynext` | `.hz-ghost`. |
| review `details.sec[data-fold^=rv-]` | `.hz-pocket`. |
| everything else | `ARENA.rest(P)`, appended in order (review block, install banner, and so on). |

### Where every board action ends up

| Action | Location |
|---|---|
| `additem` | Add field, top of To pack |
| `addwish` | Inside the ghost pocket (Buy next time) |
| `adv`, `opt`, `more` | Every row in pockets, pouch, front pocket, lining and review pocket |
| `pf` | Name tapes |
| `shop` | Errand pouch note line |
| `ics` | Label slot |
| `wxadd`, `wxno` | Weather patches |
| `leave` | Label slot in `soon` (plus the app's own "All in" button inside To pack) |
| `ckday`, `cksweep`, `phase` | Strap |
| `verdict`, `verdict1`, `finish` | Review block (app markup, styled pocket) |

The click handler finds items with `closest('[data-id]')`, and every row is still the app's own `li.it[data-id]`, so nothing in the event code changes.

### `concept.js` (complete)

```js
/* Holdall · the Trip board is the front of Pip's travel bag: canvas, stitching, a brass zipper (CSS only). */
(function(){
  let shownP = null, shownTrip = null, tapAt = -1e9; const kitDone = {};
  addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-act=adv]')) tapAt = performance.now(); }, true);
  const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mine = (i, pf) => pf === 'all' || (pf === 'shared' ? !i.who : i.who === pf);   /* same rule as the app's forWho */

  const tripHTML = orig => function(){ return ARENA.dom(orig(), R => {
    const P = ARENA.split(R); if (!P.B || !P.q) return;
    const A = ARENA.api, t = P.t, esc = A.esc, away = !P.review && (P.days < 0 || !!t.outAt);
    const hz = ARENA.el('<div class="hz"></div>');

    /* 1 · zipper = the board's top seam and the progressbar */
    const live = !!P.mt && !P.review, p = live ? Math.max(0, Math.min(100, P.pct)) : 0;
    hz.append(ARENA.el(`<div class="hz-zip" data-p="${p}" style="--p:${p}" ${live
      ? `role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="${P.mt}" aria-valuenow="${P.md}" aria-valuetext="${P.md} of ${P.mt} in Pip’s cheeks"`
      : 'aria-hidden="true"'}><span class="hz-shut"></span><span class="hz-open"></span><span class="hz-pull"><i></i></span></div>`));

    /* 2 · sewn-in label */
    const cell = (icon, text) => `<li><span class="hz-care-ic" aria-hidden="true">${icon}</span><span>${text}</span></li>`;
    const care = [cell(P.seed ? P.seed.innerHTML : ARENA.icon('luggage'), esc(P.sub))];
    if (P.wx && !P.review) { const i = P.wx.querySelector('.ic'); care.push(cell(i ? i.outerHTML : '', esc(P.wx.textContent.trim()))); }
    if (live) care.push(cell('<span class="hz-seedic"></span>', `<b>${P.md} of ${P.mt}</b> in Pip’s cheeks`));
    if (P.later && !P.review) care.push(cell(ARENA.icon('luggage'), esc(P.later)));
    const head = P.review ? 'Time to unpack' : P.nLeft ? `<span class="hz-num">${P.nLeft}</span> left to pack` : esc(P.left);
    const label = ARENA.el(`<section class="hz-label" aria-label="${esc(P.q.getAttribute('aria-label') || P.title)}">
      <p class="hz-kick">${esc(P.title)}</p><h2 class="hz-head">${head}</h2><ul class="hz-care">${care.join('')}</ul><div class="hz-slot"></div></section>`);
    const slot = label.querySelector('.hz-slot');
    if (P.vleave) slot.append(P.vleave); else if (P.remind) slot.append(P.remind);
    if (!slot.firstChild) slot.remove();
    hz.append(label);

    /* 3 · on the trip: a webbing strap */
    P.q.querySelectorAll('.ppl').forEach(n => n.remove());
    const acts = P.tripActs.filter(s => s.querySelector('button'));
    if (acts.length) { const s = ARENA.el('<section class="hero v-quest hz-strap" aria-label="On the trip"></section>'); acts.forEach(x => s.append(x)); hz.append(s); }

    /* 4 · name tapes with per-person counts */
    if (P.pf) { P.pf.classList.add('hz-tapes');
      P.pf.querySelectorAll('button').forEach(b => { const c = P.ppl.find(x => x.name === b.textContent.trim());
        if (c) b.insertAdjacentHTML('beforeend', ` <span class="hz-tc"><span class="vh">packed </span>${c.d}/${c.n}</span>`); });
      hz.append(P.pf); }
    hz.append(...P.B.querySelectorAll(':scope > .turn, :scope > .kidgo'));

    /* 5 · the bag's parts */
    const lastFirst = !away && !P.toPackRows.length && P.sec.last;
    if (lastFirst) { P.sec.last.classList.add('hz-pocket', 'hz-outer'); hz.append(P.sec.last); }
    if (P.wxp) { P.wxp.classList.add('hz-patches'); hz.append(P.wxp); }
    if (P.sec.get) { P.sec.get.classList.add('hz-pouch'); hz.append(P.sec.get); }
    if (P.sec.pack) {
      let pk = P.sec.pack;
      if (!away) { pk = ARENA.unwrap(pk); pk.classList.add('hz-main'); pk.prepend(ARENA.el('<h2 class="hz-sec">To pack</h2>')); }
      else pk.classList.add('hz-pocket');
      const pf = A.getPf();
      P.kits.forEach(d => {
        const k = d.dataset.fold.slice(9), b = d.querySelector('summary .badge');
        d.classList.add('hz-pocket'); if (b) d.style.setProperty('--k', b.style.getPropertyValue('--k'));
        const all = t.items.filter(i => i.kit === k && !i.last && i.stage !== 'get' && mine(i, pf)), dn = all.filter(i => i.stage === 'packed').length;
        d.dataset.dn = dn;
        d.querySelector('summary').insertAdjacentHTML('beforeend',
          `<span class="hz-stitch" aria-hidden="true">${all.map((_, n) => `<i${n < dn ? ' class="on"' : ''}></i>`).join('')}</span>`);
        const c = d.querySelector('summary .cnt'); if (c && !c.classList.contains('done')) c.insertAdjacentHTML('beforeend', '<span class="hz-cl"> left</span>');
      });
      if (!P.kits.length) pk.querySelectorAll(':scope > ul.list').forEach(u => { if (u.querySelector('li.it[data-id]')) u.classList.add('hz-flat'); });
      hz.append(pk);
    }
    if (P.sec.last && !lastFirst) { P.sec.last.classList.add('hz-pocket', 'hz-outer'); hz.append(P.sec.last); }
    if (P.sec.packed) { P.sec.packed.classList.add('hz-lining'); hz.append(P.sec.packed); }
    if (P.sec.buynext) { P.sec.buynext.classList.add('hz-ghost'); hz.append(P.sec.buynext); }
    P.B.querySelectorAll(':scope > details.sec[data-fold^=rv-]').forEach(d => d.classList.add('hz-pocket'));

    P.q.remove(); if (P.hd) P.hd.remove();
    P.B.classList.add('hz-board'); const rest = ARENA.rest(P); P.B.append(hz, rest);
  }); };

  /* after each render: slide the pull from where it was, landing with the cheek pop (~700ms after the tap) */
  function after(app){
    const z = app.querySelector('.hz-zip'); if (!z) return;
    const p = +z.dataset.p, id = (ARENA.api.cur() || {}).id, since = performance.now() - tapAt;
    if (RM() || shownP === null || id !== shownTrip || p === shownP) z.style.setProperty('--p', p);
    else {
      z.style.transition = 'none'; z.style.setProperty('--p', shownP); void z.offsetWidth; z.style.transition = '';
      z.style.transitionDelay = (p > shownP && since < 1500 ? Math.max(0, 700 - since) : 0) + 'ms';
      requestAnimationFrame(() => z.style.setProperty('--p', p));
      z.addEventListener('transitionend', () => z.classList.add(p >= 100 ? 'hz-zipped' : 'hz-swing'), { once: true });
    }
    app.querySelectorAll('details.hz-pocket[data-dn]').forEach(d => { const k = d.dataset.fold, n = +d.dataset.dn;
      if (!RM() && kitDone[k] != null && n > kitDone[k] && since < 1500) { const on = d.querySelectorAll('.hz-stitch i.on'); if (on.length) on[on.length - 1].classList.add('hz-new'); }
      kitDone[k] = n; });
    shownP = p; shownTrip = id;
  }
  ARENA.concept = { tripHTML, after };
})();
```

### `concept.css` (complete)

```css
/* Holdall · the board is the front panel of Pip's travel bag. Canvas = --bw-teal, brass = --bw-gold, paper/fabric = card/cream. */
@property --p { syntax: '<number>'; inherits: true; initial-value: 0; }

body[data-view=trip] #app .v-board.hz-board {
  --hz-thread: light-dark(#ffffff52, #ffffff33);
  --hz-seam: color-mix(in srgb, var(--bw-cink) 22%, transparent);
  --hz-mouth: light-dark(#06303a, #010d0f);
  --hz-paper: light-dark(var(--bw-card), #1b4a48);
  --hz-pocket: light-dark(var(--bw-cream), var(--bw-card));
  padding-top: 0; background-color: var(--bw-teal);
  background-image: repeating-linear-gradient(0deg, light-dark(#ffffff0a, #ffffff08) 0 1px, transparent 1px 4px),
                    repeating-linear-gradient(90deg, light-dark(#0000000f, #00000017) 0 1px, transparent 1px 4px); }
body[data-view=trip] #app .hz { display: grid; gap: var(--bw-s4); }

/* zipper */
.hz-zip { position: relative; height: 30px; margin: 6px -16px 0; transition: --p .6s var(--bw-spring); }
.hz-zip::before { content: ""; position: absolute; inset: 7px 0; background: var(--bw-teal-d); }
.hz-zip::after { content: ""; position: absolute; inset: 3px 0; pointer-events: none;
  background: repeating-linear-gradient(90deg, var(--hz-thread) 0 6px, transparent 6px 11px) 0 0 / 100% 2px no-repeat,
              repeating-linear-gradient(90deg, var(--hz-thread) 0 6px, transparent 6px 11px) 0 100% / 100% 2px no-repeat; }
.hz-shut { position: absolute; left: 0; top: 10px; height: 10px; width: calc(var(--p) * 1%);
  background: repeating-linear-gradient(90deg, var(--bw-gold) 0 3px, transparent 3px 6px) 0 0 / 100% 6px no-repeat,
              repeating-linear-gradient(90deg, transparent 0 3px, var(--bw-gold-d) 3px 6px) 0 100% / 100% 6px no-repeat; }
.hz-open { position: absolute; left: calc(var(--p) * 1%); right: 0; top: 7px; height: 16px;
  background: repeating-linear-gradient(90deg, var(--bw-gold) 0 3px, transparent 3px 6px) 0 0 / 100% 4px no-repeat,
              repeating-linear-gradient(90deg, var(--bw-gold-d) 0 3px, transparent 3px 6px) 0 100% / 100% 4px no-repeat,
              linear-gradient(var(--hz-mouth), var(--hz-mouth)) 0 50% / 100% 8px no-repeat;
  clip-path: polygon(0 38%, 28px 0, 100% 0, 100% 100%, 28px 100%, 0 62%); }
.hz-pull { position: absolute; z-index: 2; top: 4px; left: clamp(16px, calc(var(--p) * 1%), calc(100% - 16px)); width: 26px; height: 22px; translate: -50% 0;
  border-radius: 7px 7px 10px 10px; background: linear-gradient(var(--bw-gold), var(--bw-gold-d)); box-shadow: inset 0 2px 0 #ffffff80, 0 2px 0 #00000040; }
.hz-pull i { position: absolute; left: 50%; top: 16px; width: 18px; height: 26px; margin-left: -9px; transform-origin: 50% 2px;
  border-radius: 50% 50% 46% 46% / 58% 58% 42% 42%; background: var(--bw-gold); box-shadow: inset 0 -3px 0 var(--bw-gold-d), 0 2px 0 #00000040; }
.hz-pull i::after { content: ""; position: absolute; left: 50%; top: 5px; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: var(--hz-mouth); }
.hz-swing .hz-pull i { animation: hz-swing .8s var(--bw-ease); }
.hz-zipped .hz-pull { animation: hz-hop .5s var(--bw-spring); }
@keyframes hz-swing { 0% { rotate: -14deg } 35% { rotate: 9deg } 65% { rotate: -4deg } 100% { rotate: 0deg } }
@keyframes hz-hop { 40% { translate: -50% -5px } 100% { translate: -50% 0 } }

/* sewn-in label */
body[data-view=trip] #app .hz-label { position: relative; z-index: 1; margin-top: -8px; padding: 14px 26px 16px; border-radius: 3px;
  background-color: var(--hz-paper); color: var(--bw-cink); --ink: var(--bw-cink); --mute: var(--bw-cmute); --focus: light-dark(#0c4a50, #ffd28a);
  background-image: repeating-linear-gradient(0deg, color-mix(in srgb, var(--bw-cink) 4%, transparent) 0 1px, transparent 1px 3px); box-shadow: 0 2px 0 var(--bw-edge); }
.hz-label::before, .hz-label::after { content: ""; position: absolute; top: 0; bottom: 0; width: 12px;
  background-color: color-mix(in srgb, var(--hz-paper) 88%, var(--bw-cink));
  background-image: repeating-linear-gradient(180deg, var(--hz-seam) 0 5px, transparent 5px 9px); background-size: 2px 100%; background-position: 5px 0; background-repeat: no-repeat; }
.hz-label::before { left: 0; border-radius: 3px 0 0 3px; } .hz-label::after { right: 0; border-radius: 0 3px 3px 0; }
.hz-kick { margin: 0; font: 800 var(--v-t13)/1.2 var(--bw-head); letter-spacing: .08em; text-transform: uppercase; color: var(--bw-cmute); }
body[data-view=trip] #app .hz-head { margin: 4px 0 10px; display: flex; align-items: baseline; gap: 8px; font: 900 var(--v-t22)/1.1 var(--bw-head); color: var(--bw-cink); }
.hz-num { font-size: var(--v-t32); line-height: 1; color: light-dark(var(--bw-teal), #8fd6d2); font-variant-numeric: tabular-nums; }
.hz-care { list-style: none; margin: 0; padding: 12px 0 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 12px;
  background: repeating-linear-gradient(90deg, var(--hz-seam) 0 6px, transparent 6px 11px) 0 0 / 100% 2px no-repeat; }
.hz-care li { display: flex; align-items: center; gap: 8px; min-height: 28px; font: 700 var(--v-t13)/1.25 var(--bw-body); color: var(--bw-cink); }
.hz-care b { font-weight: 800; }
.hz-care-ic { flex: none; width: 24px; height: 24px; display: grid; place-items: center; border: 1.5px solid currentColor; border-radius: 6px; color: light-dark(var(--bw-teal), #8fd6d2); }
.hz-care-ic :is(.ic, svg) { width: 16px; height: 16px; }
.hz-seedic { width: 10px; height: 13px; border-radius: 50% 50% 46% 46% / 58% 58% 42% 42%; background: var(--bw-gold); box-shadow: inset 0 -2px 0 var(--bw-gold-d); }
.hz-slot { margin-top: 12px; }
body[data-view=trip] #app .hz-slot button.remind { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 44px; margin: 0; padding: 0 14px;
  border: 2px dashed color-mix(in srgb, light-dark(var(--bw-teal), #8fd6d2) 70%, transparent); border-radius: 10px; background: none; box-shadow: none;
  color: light-dark(var(--bw-teal), #8fd6d2); font: 800 var(--v-t16) var(--bw-head); }
body[data-view=trip] #app .hz-slot button.remind .ic { width: 20px; height: 20px; color: var(--bw-gold-d); }
body[data-view=trip] #app .hz-slot p.remind.on { display: flex; gap: 8px; margin: 0; padding: 10px 12px; border-radius: 10px; background: var(--bw-teal-l);
  color: light-dark(var(--bw-teal-d), var(--bw-cink)); font: 600 var(--v-t14)/1.35 var(--bw-body); }
body[data-view=trip] #app .hz-slot .v-outcta { width: 100%; min-height: 52px; margin: 0; }

/* on the trip: webbing strap */
body[data-view=trip] #app .hz-strap.hero.v-quest { position: relative; margin: 0 -16px; padding: 16px; border-radius: 0; display: grid; gap: 10px;
  background-color: var(--bw-teal-d); background-image: repeating-linear-gradient(90deg, #ffffff0d 0 1px, transparent 1px 3px); box-shadow: 0 2px 0 var(--bw-edge); }
body[data-view=trip] #app .hz-strap::before { content: ""; position: absolute; inset: 5px 0; pointer-events: none;
  background: repeating-linear-gradient(90deg, var(--hz-thread) 0 6px, transparent 6px 11px) 0 0 / 100% 2px no-repeat,
              repeating-linear-gradient(90deg, var(--hz-thread) 0 6px, transparent 6px 11px) 0 100% / 100% 2px no-repeat; }
body[data-view=trip] #app .hz-strap .stubrow { margin: 0; position: relative; }

/* name tapes */
body[data-view=trip] #app .pf.hz-tapes { margin: 0 -16px; padding: 0 16px 4px; gap: 8px; scroll-snap-type: x proximity; scroll-padding-inline: 16px; }
body[data-view=trip] #app .pf.hz-tapes button { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 18px; border-radius: 2px; scroll-snap-align: start;
  background-color: var(--hz-paper); color: light-dark(var(--bw-teal-d), var(--bw-cink)); font: 800 var(--v-t16)/1 var(--bw-head); box-shadow: 0 2px 0 var(--bw-edge);
  background-image: linear-gradient(90deg, transparent 6px, var(--hz-seam) 6px 8px, transparent 8px calc(100% - 8px), var(--hz-seam) calc(100% - 8px) calc(100% - 6px), transparent calc(100% - 6px)); }
body[data-view=trip] #app .pf.hz-tapes button[aria-pressed=true] { background-color: var(--bw-gold); color: var(--bw-brown); --hz-seam: #3b241240; box-shadow: 0 2px 0 var(--bw-gold-d); }
.hz-tc { font: 700 var(--v-t13) var(--bw-body); color: var(--bw-cmute); font-variant-numeric: tabular-nums; }
.hz-tapes [aria-pressed=true] .hz-tc { color: #5a3a10; }

/* weather patches */
body[data-view=trip] #app .wxp.hz-patches { margin: 0; padding: 0; background: none; box-shadow: none; color: var(--bw-on); --ink: var(--bw-on); --mute: var(--bw-on); --focus: #ffd28a; }
body[data-view=trip] #app .hz-patches > p { margin: 0 0 14px; display: flex; gap: 8px; align-items: center; font: 900 var(--v-t18) var(--bw-head); color: #fff; }
body[data-view=trip] #app .hz-patches > p .ic { color: var(--bw-gold); }
body[data-view=trip] #app .hz-patches .wxb { display: flex; flex-wrap: wrap; gap: 16px 14px; padding: 0 6px 6px; }
body[data-view=trip] #app .hz-patches .wxb [data-act=wxadd] { min-height: 44px; padding: 0 16px 0 12px; border-radius: 999px; border: 2px dashed color-mix(in srgb, var(--bw-gold-d) 75%, transparent);
  background: var(--hz-paper); color: var(--bw-cink); font: 800 var(--v-t16) var(--bw-head); box-shadow: 0 0 0 4px var(--hz-paper), 0 0 0 6px var(--bw-teal-d), 0 3px 0 6px var(--bw-edge); }
body[data-view=trip] #app .hz-patches .wxb [data-v="*"] { padding: 0 18px; background: var(--bw-gold); color: var(--bw-brown); border-color: #3b241255;
  box-shadow: 0 0 0 4px var(--bw-gold), 0 0 0 6px var(--bw-gold-d), 0 3px 0 6px var(--bw-edge); }
body[data-view=trip] #app .hz-patches .wxb [data-act=wxno] { min-height: 44px; background: none; box-shadow: none; color: var(--bw-on); font: 800 var(--v-t16) var(--bw-head); text-decoration: underline 2px; text-underline-offset: 4px; }

/* rows (shared) */
body[data-view=trip] #app .hz .list { margin: 0; background: none; box-shadow: none; border-radius: 0; }
body[data-view=trip] #app .hz .list .it { min-height: 64px; background: none; flex-wrap: nowrap; }
body[data-view=trip] #app .hz .list .it::before, body[data-view=trip] #app .hz .list .it::after { display: none; }
body[data-view=trip] #app .hz .list .it + .it { background: repeating-linear-gradient(90deg, var(--hz-seam) 0 6px, transparent 6px 11px) 52px 0 / calc(100% - 52px) 2px no-repeat; }
body[data-view=trip] #app .hz .list .it > .main { min-width: 0; overflow: hidden; }
body[data-view=trip] #app .hz .list .it .nm { min-width: 0; flex: 1 1 auto; overflow: hidden; }
body[data-view=trip] #app .hz .list .it .nm .sub { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
body[data-view=trip] #app .hz .it:not(.done):not(.packing) .ring { width: 30px; height: 30px; border: 2.5px solid var(--hz-snap, light-dark(var(--bw-teal), #8fd6d2));
  background: radial-gradient(circle, color-mix(in srgb, var(--hz-snap, light-dark(var(--bw-teal), #8fd6d2)) 30%, transparent) 0 4px, transparent 4.5px); box-shadow: inset 0 2px 0 #0000001f; }
body[data-view=trip] #app .hz .it.packing .ring { animation: hz-snap .26s var(--bw-spring); }
body[data-view=trip] #app .hz .it.packing .nm { text-decoration: line-through dashed var(--bw-gold-d) 2px; }
body[data-view=trip] #app .hz .it.packing .nm .sub { display: inline-block; width: 100%; text-decoration: none; }
@keyframes hz-snap { 0% { scale: .82; box-shadow: 0 0 0 0 color-mix(in srgb, var(--bw-gold) 70%, transparent) } 100% { scale: 1; box-shadow: 0 0 0 10px transparent } }

/* To pack: heading + stitched-in add field */
body[data-view=trip] #app .hz-main { display: grid; gap: var(--bw-s4); }
body[data-view=trip] #app .hz-sec { margin: 8px 0 0; font: 900 var(--v-t18) var(--bw-head); color: #fff; }
body[data-view=trip] #app .hz form.add { margin: 0; border-radius: 10px; background: var(--hz-paper); border: 2px dashed var(--hz-seam); box-shadow: 0 2px 0 var(--bw-edge); --ink: var(--bw-cink); }
body[data-view=trip] #app .hz form.add .addgo { background: var(--bw-gold); color: var(--bw-brown); border-radius: 50%; box-shadow: 0 3px 0 var(--bw-gold-d); }

/* patch pockets (categories, flat list, away "Left behind", review items) */
body[data-view=trip] #app .hz details.sec.hz-pocket, body[data-view=trip] #app .hz ul.list.hz-flat { position: relative; margin: 0; padding: 0 12px 8px; border-radius: 6px 6px 22px 22px;
  background-color: var(--hz-pocket); color: var(--bw-cink); --ink: var(--bw-cink); --mute: var(--bw-cmute); --focus: light-dark(#0c4a50, #ffd28a);
  background-image: repeating-linear-gradient(90deg, color-mix(in srgb, var(--bw-cink) 3%, transparent) 0 1px, transparent 1px 4px); box-shadow: 0 2px 0 var(--bw-edge); }
body[data-view=trip] #app .hz ul.list.hz-flat { padding-top: 8px; }
body[data-view=trip] #app .hz details.sec.hz-pocket::after, body[data-view=trip] #app .hz ul.list.hz-flat::after { content: ""; position: absolute; inset: 6px; border: 2px dashed var(--hz-seam); border-radius: 3px 3px 17px 17px; pointer-events: none; }
body[data-view=trip] #app .hz details.sec.hz-pocket::before { content: ""; position: absolute; left: -8px; top: 16px; width: 10px; height: 26px; border-radius: 4px 0 0 4px;
  background: var(--k, var(--bw-gold)); box-shadow: inset 3px 0 0 #ffffff47, inset -2px 0 0 #00000030; }
body[data-view=trip] #app .hz details.sec.hz-pocket > summary { display: grid; grid-template-columns: 1fr auto auto; align-items: center; column-gap: 8px; min-height: 56px; padding: 8px 4px 0;
  background: repeating-linear-gradient(90deg, var(--hz-seam) 0 6px, transparent 6px 11px) 0 calc(100% - 4px) / 100% 2px no-repeat,
              linear-gradient(color-mix(in srgb, var(--bw-cink) 10%, transparent), color-mix(in srgb, var(--bw-cink) 10%, transparent)) 0 100% / 100% 2px no-repeat; }
body[data-view=trip] #app .hz details.sec.hz-pocket > summary .st { color: var(--bw-cink); font: 900 var(--v-t18) var(--bw-head); }
body[data-view=trip] #app .hz details.sec.hz-pocket > summary .cnt { background: var(--bw-teal-l); color: light-dark(var(--bw-teal-d), var(--bw-cink)); font: 800 var(--v-t13) var(--bw-head); }
body[data-view=trip] #app .hz details.sec.hz-pocket > summary::after { grid-row: 1; grid-column: 3; filter: none; background-color: color-mix(in srgb, var(--bw-cink) 8%, transparent); }
.hz-stitch { grid-row: 2; grid-column: 1 / -1; display: flex; gap: 3px; padding: 4px 0 12px 52px; }
.hz-stitch i { flex: 1 1 0; max-width: 9px; height: 3px; border-radius: 2px; background: color-mix(in srgb, var(--bw-cink) 18%, transparent); }
.hz-stitch i.on { background: light-dark(var(--bw-gold-d), var(--bw-gold)); }
.hz-stitch i.hz-new { animation: hz-sew .45s var(--bw-ease) .55s both; transform-origin: 0 50%; }
@keyframes hz-sew { from { scale: 0 1 } }

/* front pocket = Pack last */
body[data-view=trip] #app .hz details.sec.hz-outer { padding-top: 14px; }
body[data-view=trip] #app .hz details.sec.hz-outer::after { inset: 6px 22px auto; height: 8px; border: 0; border-radius: 0;
  background: repeating-linear-gradient(90deg, var(--bw-gold) 0 3px, transparent 3px 6px) 0 0 / 100% 5px no-repeat,
              repeating-linear-gradient(90deg, transparent 0 3px, var(--bw-gold-d) 3px 6px) 0 100% / 100% 5px no-repeat; }

/* errand pouch = Buy or prep */
body[data-view=trip] #app .hz details.sec.hz-pouch { position: relative; margin: 0; padding: 18px 12px 8px; border-radius: 12px 12px 22px 22px;
  background-color: light-dark(var(--bw-gold), #4a3a1c); --ink: light-dark(#3b2412, #ffcf7a); --mute: light-dark(#5a3a10, #e8c48a);
  --hz-seam: color-mix(in srgb, var(--ink) 30%, transparent); --hz-snap: var(--mute); --focus: light-dark(#3b2412, #ffd28a); color: var(--ink);
  background-image: repeating-linear-gradient(0deg, #ffffff14 0 1px, transparent 1px 4px); box-shadow: 0 2px 0 light-dark(var(--bw-gold-d), #2a200f); }
body[data-view=trip] #app .hz details.sec.hz-pouch::before { content: ""; position: absolute; left: 18px; right: 18px; top: 7px; height: 6px; border-radius: 3px; opacity: .6;
  background: repeating-linear-gradient(90deg, var(--ink) 0 3px, transparent 3px 5px); }
body[data-view=trip] #app .hz .hz-pouch :is(> summary .st, .nm) { color: var(--ink); }
body[data-view=trip] #app .hz .hz-pouch :is(.note, .nm .sub) { color: var(--mute); }
body[data-view=trip] #app .hz .hz-pouch .copy { min-height: 44px; background: none; color: var(--ink); font: 800 var(--v-t14) var(--bw-head); text-decoration: underline 2px; text-underline-offset: 4px; }
body[data-view=trip] #app .hz .hz-pouch > summary .cnt { background: color-mix(in srgb, var(--ink) 14%, transparent); color: var(--ink); }
body[data-view=trip] #app .hz .hz-pouch > summary::after { filter: none; background-color: color-mix(in srgb, var(--ink) 12%, transparent); }

/* lining = Packed */
body[data-view=trip] #app .hz details.sec.hz-lining { margin: 0; padding: 4px 12px 8px; border-radius: 18px; background-color: var(--bw-teal-d);
  background-image: repeating-linear-gradient(45deg, #ffffff08 0 2px, transparent 2px 6px); box-shadow: inset 0 3px 0 #00000038;
  --ink: var(--bw-on); --mute: light-dark(#b9dcdc, #a9c8ca); --hz-seam: #ffffff2e; --focus: #ffd28a; color: var(--ink); }
body[data-view=trip] #app .hz .hz-lining > summary .st { color: var(--bw-on); }
body[data-view=trip] #app .hz .hz-lining .it.done .nm { color: var(--ink); text-decoration: line-through dashed var(--bw-gold) 2px; }

/* ghost pocket = Buy next time */
body[data-view=trip] #app .hz details.sec.hz-ghost { margin: 0; padding: 4px 12px 12px; border-radius: 6px 6px 22px 22px; background: none;
  border: 2px dashed color-mix(in srgb, var(--bw-on) 45%, transparent); --ink: var(--bw-on); --mute: light-dark(#cfe7e7, #a9c8ca); --hz-seam: #ffffff2e; --focus: #ffd28a; color: var(--ink); }
body[data-view=trip] #app .hz .hz-ghost > summary .st { color: var(--bw-on); }

@media (prefers-reduced-motion: reduce) {
  .hz-zip { transition: none; } .hz-swing .hz-pull i, .hz-zipped .hz-pull, .hz-stitch i.hz-new, body[data-view=trip] #app .hz .it.packing .ring { animation: none; } }
```

### Reused unchanged

The room and everything in it, the tab bar, all row markup and handlers, `pipFeed` (seed flight and cheek growth), `leaveRow`, the toast and Undo, the `opts` panel, the Add form's fields and selects, the review block, the Day bag, Checkout sweep, Heading out sheets, and the icon sprite. No new image files are used.

### Build checks

Open `iii-holdall/?demo=half|zero|soon|empty|away|review|lastleft` with `&theme=dark`, at 390 × 844, DPR 3. For each state:
- every action in the table above can be reached by tab and by tap;
- the zipper's `aria-valuetext` matches the care cell;
- the stitch meters match the pocket counts;
- packing a row slides the pull, landing as the cheeks pop;
- Undo slides it back;
- run `tests/test_app.py`'s axe pass against the mockup URL.

## 11. Risks and trade-offs

- **Leans on a known theme.** A bag is a familiar packing idea, and an earlier suitcase concept was eliminated. The answer is the material change (canvas, stitches and brass across the whole board), progress placed on the seam that touches Pip, and parts of the bag that each mean something. If reviewers still read it as "the suitcase again", the zipper and name tapes are the two ideas worth carrying into another concept.
- **Too much skeuomorphism.** Stitching everywhere can look busy. The rules above cap it: one stitch weight, one rhythm, one texture per surface at 3–5% contrast, and no drop shadows. Rows themselves carry only a stitched divider.
- **Texture rendering.** 1px gradients on a 4px period can shimmer during scroll on some displays. If they do, raise the period to 5px or drop the weave from `.hz-board` alone. Pocket ribbing is optional.
- **`@property` support.** It needs Safari 16.4+ and current Chrome. Older engines put the zipper in the right place but skip the slide. Nothing breaks.
- **Layout change.** The board keeps its 380px top, stays opaque, and still hides Pip's lower body. The order of sections is the app's order. There are two deliberate moves: Heading out goes into the label slot in `soon`, and Pack last moves up in `lastleft`. The Add field stays at the top of To pack. People counts are new information shown on the tapes. These are the only layout departures to flag.
- **Character interaction.** The seed flight, gulp, cheek growth, waving and tilt walking are untouched. The zipper only listens to renders. Its slide is timed to land with the cheek pop, so it never competes with Pip.
- **Number mismatch.** Per-person tape counts include pack-last and buy items (they come from the app's own `.ppl` line), so Matt + Danielle + Ava + Shared make 19/47, not 19/38. That is why the Everyone tape has no number. If this confuses people, the tapes could compute main-list-only counts the same way the stitch meters do.
- **Two progress displays after collapse.** No. The zipper goes under the room only once the room is compact, and only then does `.v-mini` take over. During the collapse they briefly overlap while `.v-mini` fades in. That overlap is intentional, to make the handoff visible.
- **New copy.** There are two new strings: "Time to unpack" (review headline) and the "To pack" heading over the unwrapped list. Both can be swapped for existing strings if preferred.
- **`allPacked()`'s `.hero.cheer`** has no visible target here (Pinboard had the same gap). The zipper's end hop and the existing `#cheers` celebration take its place.
- **Type scale.** There are no exceptions: the hero numeral is 32px.
