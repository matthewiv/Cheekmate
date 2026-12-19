# Task: design the Pipsqueak Trip screen

Write one detailed design concept for the **Trip screen** of Pipsqueak, a mobile app, together with a
concrete implementation strategy. Do not build an interactive app. After this tournament, the three
strongest distinct concepts will be built as isolated interactive mockups. Your document must be detailed
and concrete enough for someone to build it from it without guessing.

## The request, in the user's own words

> Discover an exceptional, visually distinctive Trip screen that could surpass Pinboard in craftsmanship,
> originality, character experience, and usability.
>
> Pipsqueak should feel like a thoughtfully art-directed, premium consumer application that combines a
> virtual pet experience with a practical travel packing utility.
>
> Avoid generic Apple system styling, conventional dashboard layouts, repetitive rounded cards, and
> recognizable AI-generated design patterns.
>
> Give competitors independent creative freedom. Do not prescribe specific design metaphors or require
> them to follow Pinboard's aesthetic.
>
> Explore new approaches to composition, textures, surfaces, layering, typography hierarchy, progress
> indicators, packing categories, trip information, and the visual relationship between Pip's cage and the
> interface.

**Preserve** (user's list):
- The established Pipsqueak brand identity and color palette.
- Nunito and Nunito Sans typography.
- Pip's artwork, proportions, positioning, and animations.
- Existing cage artwork, dimensions, cropping, and composition.
- Feeding interactions and cheek progression.
- Traditional checklist functionality.
- Existing application features and navigation.

> Do not generate new character or environmental artwork. Final assets will be produced separately using
> Higgsfield. Existing foreground interface styling and composition may be creatively reinterpreted.

**How the user will evaluate** (their weights):
- Visual craftsmanship: 30%
- Character and brand experience: 25%
- Usability and functionality: 20%
- Creative originality: 15%
- Information density: 10%

> Do not overprioritize above-the-fold packing visibility. The existing scroll-driven cage collapse already
> helps users access the packing list. Reward genuinely original, cohesive design solutions rather than
> minor variations of existing concepts.

> During the tournament, competitors should develop detailed design concepts and implementation strategies
> rather than each building a complete interactive application.

If no new concept surpasses Pinboard (described below), the user keeps Pinboard. A new concept wins only on
its merits.

## What the product is

Pipsqueak is a family trip-packing app with a hamster mascot, Pip. It is a single-file vanilla
HTML/CSS/JS PWA (no framework, no build step) that stores data on the device and will later be wrapped
with Capacitor. Read `/home/user/Cheekmate/CLAUDE.md` first: it is the project guide and holds the
binding rules. The rules that matter most here:
- Stay in vanilla HTML/CSS/JS. No React, React Native, Expo or any framework.
- Do not change Pip's artwork, scale, positioning, animations or interactions. Keep his waving animation
  and tilt-controlled walking. Keep Pip's lower body partly hidden behind the foreground card (the board).
- Do not move, resize, crop or modify the cage background or environmental artwork. Keep character
  artwork and environmental backgrounds independently positioned.
- Do not generate replacement artwork. Only CSS (shapes, gradients, borders, masks, shadows, patterns),
  the existing icon sprite and existing files in `/home/user/Cheekmate/media/` may be used.
- Light and dark mode are both supported (CSS `light-dark()` with the Burrow tokens).

## The Trip screen today

Reference images (390 × 844 viewport, iPhone 14 profile). Look at them:
- Current approved screen: `/home/user/Cheekmate/design-iterations/arena-trip/arena-iii/context/current-light-on-load.png`,
  `current-dark-on-load.png`, `current-light-scrolled-260-room-collapsed.png`, `current-light-scrolled-700.png`,
  `current-light-away-on-trip.png` (same folder).
- Pinboard, the benchmark: `pinboard-light-on-load.png`, `pinboard-dark-on-load.png`,
  `pinboard-light-scrolled-700.png`, `pinboard-light-away-on-trip.png` (same folder).
- Earlier explorations: `history-earlier-finalists.png` and `history-arena2-round1-concepts.png` (same folder).
- Live code: `/home/user/Cheekmate/index.html` (about 3330 lines, the whole app),
  `/home/user/Cheekmate/burrow.css` (generated skin, read only),
  `/home/user/Cheekmate/design-iterations/integration/skin.css` (skin source).

Screen structure from top to bottom:
1. **The room** (`.scenebar.v-room`, fixed, 380px tall, top of the screen). It holds the cage artwork,
   Pip (rig at x 146, y 162, 200 × 232, scale 1.16279), his speech bubble (`.v-bubble`), the postcard and
   calendar props (`.v-prop`), the trip switcher and Settings button. Over the first 260px of scroll it
   collapses to 120px (CSS variable `--v-k` from 0 to 1) and shows a compact meter (`.v-mini`,
   "19 / 38 in Pip's cheeks"). **The room is out of scope: its art, crop, size, position and collapse
   stay as they are.** When the app re-renders, only `.v-bubble`, `.v-mini` and `.v-prop` are carried into
   the existing room, so anything else added there is lost.
2. **The board** (`.v-board`, starts at y 380 with `margin-top: 380px`). This is the part to redesign.
   Its top edge must stay at 380px and stay opaque where it covers Pip's lower body.
3. **The tab bar** (Trip, Closet, Past trips), fixed at the bottom. Its top is at y 774. Out of scope.

What the board renders today, in order:
- **Quest card** (`section.hero.v-quest`): trip icon, "Orlando · In 3 days", "5 nights · Flight", the
  cheek meter ("19 / 38 in Pip's cheeks", `role=progressbar`), the forecast line
  ("71–86°F, rain likely"), a per-person line ("Matt 7/10 · Danielle 6/10 · Ava 6/15 · Shared 0/12",
  usually hidden), and "Remind me the night before" (`data-act="ics"`). On the trip ("away"), it also holds
  Day bag (`ckday`), Checkout sweep (`cksweep`) and a Packing / Review toggle (`phase`).
- **Heading** (`.v-lefthd`): "19 things left to pack" and "+ 4 on the way out".
- **People filter** (`.pf`): Everyone, Matt, Danielle, Ava, Shared (`data-act="pf"`).
- **Weather ideas** (`.wxp`): suggested items with add and dismiss buttons (`wxadd`, `wxno`).
- **Buy or prep** (`details.sec[data-fold=get]`): things to buy, "Buy by Dec 21" and "Copy shopping list" (`shop`).
- **To pack** (`details.sec[data-fold=pack]`): the "Add an item" field (`additem`), then one collapsible
  section per category (`details.sec[data-fold^=trip-kit-]`: Clothes, Toiletries, Tech, Documents,
  Health, ...).
- **Pack last** (`[data-fold=last]`), **Packed** (`[data-fold=packed]`) and **Buy next time** (`[data-fold=buynext]`, with `addwish`).
- **Heading out** button (`data-act="leave"`), only when the trip starts within about a day.
- In the review phase after a trip: "What didn't you use?" with `verdict`, `verdict1` and `finish`.

**Each item row** is `li.it[data-id][data-ids]` holding:
- `button.main` (`data-act="opt"`): icon badge, name, the people under it, an optional quantity;
- `button.ringb` (`data-act="adv"`, holding `span.ring`): the pack checkbox;
- `button.more` (`data-act="more"`): options.

**The feeding interaction:** pressing `adv` moves the item to the next stage. A seed flies from the
element's `.ring` into Pip's mouth and his cheeks grow. The row collapses, and a toast offers Undo. The
click handler finds the item with `closest('[data-id]')`, so rows can be cloned, moved or reshaped
freely, as long as an element carrying `data-id` contains the `data-act` button.

**Every one of these board actions must stay reachable** in the states where it appears today:
- `additem`, `addwish`, `adv`, `opt`, `more`, `pf`, `shop`, `ics`, `wxadd`, `wxno`, `leave`;
- on the trip: `ckday`, `cksweep`, `phase`;
- in review: `verdict`, `verdict1`, `finish`.

**Demo data** used for all mockups:
- **Trip:** Orlando, flying from Chicago, starting in 3 days, 5 nights.
- **Forecast:** 71–86°F, rain likely.
- **People:** Matt, Danielle, Ava (a toddler) and Shared items.
- **Counts:** 38 things to pack, 19 packed, 5 to buy or prep, 4 to pack last.
- **States to design for:**
  - `half` (the default above);
  - `zero` (nothing packed);
  - `soon` (leaving tomorrow, Heading out shown);
  - `empty` (no items yet);
  - `away` (on the trip, Day bag, Checkout sweep, Packing / Review);
  - `review` (after the trip);
  - `lastleft` (only pack-last items remain);
  - dark mode.

## Brand system (keep)

- **Fonts:** Nunito (headlines, 700/800/900) and Nunito Sans (body, 400/600/700).
- **Type sizes in use:** 13, 14, 16, 18, 22, 27.3, 28 and 32px. Earlier concepts that used larger display
  numerals flagged them as exceptions to the scale.
- **Palette tokens** (`light-dark()`, see `burrow.css` around line 346):
  - teal page `--bw-teal` / `--bw-teal-d` / `--bw-teal-l`;
  - cream sheets `--bw-cream`, `--bw-sheet`;
  - cards `--bw-card`, `--bw-tile`, `--bw-sand`;
  - gold primary `--bw-gold` / `--bw-gold-d` with brown text `--bw-brown`;
  - ink `--bw-cink`, `--bw-cmute`, and on-teal text `--bw-on`;
  - rules `--bw-rule`, `--bw-edge`;
  - danger `--bw-danger`; chosen state `--bw-pick`, `--bw-pick-ink`, `--bw-pick-edge`.
- **Spacing and motion:** spacing `--bw-s1/2/3/4/6`; motion `--bw-t-press/ui/sheet`, `--bw-ease`, `--bw-spring`.
- **Dark-mode pitfall:** in dark mode `--bw-cream` becomes a dark teal (#123a3e), so it is not a safe
  text colour on teal.
- **Icons:** from the sprite `media/icons.svg` as `<svg class="mi"><use href="#m-NAME"/></svg>`. Names include:
  group, favorite, add, arrow_forward, backpack, badge, bed, bedtime, cable, camping, check, checkroom,
  chevron_right, child_care, close, confirmation_number, content_cut, cookie, delete, dentistry,
  directions_car, edit, event, expand_more, eyeglasses, face, flag, flight, footprint, headphones,
  history, id_card, key, laptop_mac, laundry, luggage, medical_services, medication, more_horiz,
  north_east, photo_camera, pill, pool, restart_alt, sanitizer, search, sell, settings, shower,
  smartphone, soap, steps, toys, train, umbrella, undo, wallet, watch, water_bottle, wb_sunny, work,
  partly_cloudy_day, lock, kitchen, travel, light_mode, pets, hiking.
- **Accessibility:** WCAG 2.1 AA contrast in light and dark, 44 × 44px minimum targets, no hidden focus
  stops, `role=progressbar` with a text value for any progress indicator.

## How mockups are built (so your implementation strategy is concrete)

Isolated mockups live in `/home/user/Cheekmate/design-iterations/arena-trip/<id>/` and never touch the
production files. `tools/build.py` makes `<id>/index.html` from the real `index.html`:
- `concept.css` loads after `burrow.css`, and `concept.js` loads before the app script.
- A hook lets `concept.js` wrap the app's `tripHTML()` (the function that returns the Trip screen HTML string).

Helpers in `shared/arena.js`:
- `ARENA.dom(html, fn)` parses the HTML, lets `fn` rearrange the real nodes, and serialises it back.
- `ARENA.split(R)` returns the named parts of the board:
  - nodes: `B` board, `q` quest card, `top`, `seed` trip icon, `wx` forecast, `meter`, `remind`, `hd`
    heading, `pf` people filter, `wxp` weather ideas, `vleave` Heading out, `add` add form, `kits` category
    sections, `toPackRows`;
  - sections: `sec.get`, `sec.pack`, `sec.last`, `sec.packed`, `sec.buynext`;
  - lists: `stubs`, `tripActs` (the on-trip buttons);
  - text: `title`, `sub`, `dest`, `when`, `left`, `later`;
  - numbers: `md` / `mt` packed and total, `pct`, `nLeft`, `days`;
  - data: `ppl` per-person counts, `from`, `t` the trip object, `people`, `review`.
- `ARENA.rest(P)` returns everything not placed, so nothing can go missing.
- `ARENA.unwrap(sec)` turns a section into an always-open block.
- `ARENA.icon(name)` returns sprite icon markup.
- `ARENA.api` exposes `cur`, `people`, `esc`, `fmt`, `daysTo`, `code` (city to airport code), `render` and others.

Concept CSS usually needs `body[data-view=trip] #app ...` specificity to win over the polish layer.

## Already explored (do not resubmit these)

- **Arena I** (8 concepts). Finalists: a tighter quest card, a room dashboard (Pip's bubble holds the
  meter), and a pull-up list sheet. The user's verdict, in their words: "They feel too visually similar to
  the existing design and to one another. I was expecting a more ambitious creative exploration, not
  primarily a compression and reorganization of existing components."
- **Arena II** (12 concepts):
  - Explored: pinboard, underground soil strata, a swipe "Feed Pip" card deck, a boarding pass, a bento
    dashboard, family progress rings, a journey timeline, editorial big type, an open suitcase with
    packing cubes, Pip chatting, and an itinerary (boarding pass plus timeline).
  - Finalists: the Feed Pip deck, Pinboard and the Itinerary.
  - The user chose to keep Pinboard.

**Pinboard, the benchmark the user likes** (frozen at
`/home/user/Cheekmate/design-iterations/arena-trip/benchmark-pinboard/`; code in its `concept.css` and
`concept.js`):
- The cage mesh continues behind the board as a teal grid, and everything is paper pinned to it.
- The trip is a cream note, slightly rotated, with a red pin:
  - "19 to go" in a large numeral;
  - a dashed "Remind me" stamp;
  - a punched-seed strip with one hole per thing, gold when packed;
  - a caption line with "19 of 38 in Pip's cheeks", nights, mode and forecast.
- People are paper slips tucked under the note's bottom edge.
- Each category is its own taped note with dashed row dividers and a gold strike-through when packed.
- Buy or prep is a yellow sticky; weather ideas are a postcard.
- Known weaknesses:
  - the rotations make scanning busier;
  - the count numeral (44px) is outside the type scale;
  - Add an item moves to the end of the list.

Do not copy Pinboard, and you are not required to follow its aesthetic.

## What your solution must contain

Write it as a design document for the person who asked:

1. **Name and thesis**: the idea in two or three sentences, and why it suits a virtual pet plus a packing utility.
2. **Composition at 390 × 844**: the board from y 380 down, element by element, with approximate sizes.
   Cover what is visible on load, what happens as the room collapses, and the scrolled list.
3. **Surfaces, textures, layering and shapes**: exactly how each is made with CSS only, with no new artwork.
4. **Typography hierarchy**: every text role with its font, weight, size and token colour.
5. **Progress indicator, trip information, people filter and categories**: how each looks and works.
6. **The relationship between Pip's cage and the interface**: how the board connects to the room without
   touching the room's art.
7. **The feeding interaction and the checklist**: how packing an item looks and feels. The seed flight and
   the cheek growth stay as they are.
8. **Every state**: zero, soon, empty, away, review, lastleft, and dark mode with its colour choices.
9. **Accessibility**: contrast, targets, focus order and progress semantics.
10. **Implementation strategy**: which `ARENA.split` parts go where, the DOM structure you build, key CSS
    rules or snippets, what is reused unchanged, and where every board action ends up.
11. **Risks and trade-offs**, including anything that changes layout, character interaction or
    functionality, or any exception to the type scale.
