# Tucked In: the Trip board as Pip's sleeping bag

## 1. Name and thesis

**Tucked In.** The board is Pip's sleeping bag, pulled up to his waist. The turned-down **lining** (a warm band) holds the trip status, and a **zipper** in it is the progress bar: the bag zips shut as things go into his cheeks. Below the lining is the quilted teal **shell**. Every list row is one stitched **baffle**, and woven **name tapes** (like the ones sewn into children's clothes) serve as the people filter and the category labels.

A sleeping bag is bedding and luggage at once. You tuck a pet into it, and you pack it for a trip. That makes it one object that serves both halves of the product. It also explains the rule that Pip's lower body is hidden behind the board, because he is in bed.

The design uses three materials (lining, shell, tape), one seam (a running stitch), and two fasteners: the zipper for progress and a sewn-on button for the checkbox. It has no rotations, no floating cards, and no type outside the scale.

### Assumptions
- `--bw-seed` (`#fff1d6` light, `#4a3a1c` dark) counts as part of the existing palette. It is already the badge colour in both modes, and it becomes the lining.
- The room already shows the destination three times: in the switcher, on the postcard prop, and in the board section's `aria-label`. So the board itself does not repeat "Orlando". The switcher stays visible when the room is collapsed.
- The zipper shows the same value and words as the app's meter and the room's `.v-mini`: main items only, "19 / 38 in Pip's cheeks". The room's compact meter and the zipper can then never disagree.

---

## 2. Composition at 390 × 844 (half state, light)

The board starts at y 380, directly under the room's teal rounded lip (`.scenebar.v-room::after`, y 358–380). The board's base stays `--bw-teal`, so the lip reads as the bag's **piping**. Everything is full-bleed horizontal bands. There are no inset cards.

| y (px) | Element | Notes |
|---|---|---|
| 380–588 | **Lining cuff** (the existing `section.hero.v-quest`, restyled) | Opaque `--bw-seed`. Covers Pip's lower body. |
|  ·  398–418 | Status line | "**In 3 days** · 5 nights · Flight" |
|  ·  420–450 | Count heading (the app's `.v-lefthd`, moved in) | "19 things left to pack" + "+ 4 on the way out" on one line (222 + 16 + 115 = 353 of 358px) |
|  ·  460–488 | **Zipper** (`role=progressbar`) | 358 × 28. The gold closed teeth run from the left to 50%, and the pull tab sits at 50%. |
|  ·  496–516 | Caption | Left: "**19 / 38** in Pip's cheeks". Right: umbrella icon + "71–86°F, rain likely". |
|  ·  528–572 | **Action slot** | "Remind me the night before" (event icon, 44px tall). Other states put their buttons here (section 8). |
| 588–652 | **Name tapes baffle** | Everyone · Matt 7/10 · Danielle 6/10 · Ava 6/15 · Shared 0/12. Scrolls sideways. |
| 652–758 | **Weather baffle** | "For the weather" row, then tapes "+ Rain jacket", "+ Umbrella" and the text links "Add all" and "Not now". |
| 758– | **Buy or prep** label baffle (gold tape) | Starts at the fold, under the tab bar (top 774). |

**As the room collapses (scroll 0–260):** the room's height and the board's top both move 1:1 with scroll, so the piping lip stays welded to the cuff's top edge. The cuff looks like it is sliding up under the piping. At `--v-k > .5` the room shows `.v-mini` "19 / 38 in Pip's cheeks", the same words as the zipper caption. The status hands over from the cuff to the room without changing language. At scroll 260 the board top is at y 120: cuff 120–328, tapes 328–392, weather 392–498, Buy or prep label 498–554, its note 554–598, and rows from 598.

**Scrolled list (scroll ≈ 700):** under the compact room (120px) runs a continuous quilt of 64px baffles:
- the Add strip (lining, 64px), with the input and a gold 44px "+";
- a category label baffle (56px) with the woven tape "Toiletries 4" sewn into the left edge;
- row baffles (64px each);
- the next label;
- and so on.

Seams, not gaps, separate every band, so the list reads as one soft object rather than a stack of cards.

**Each row (64px):**
- badge 40px at x 16;
- name and people at x 68, Nunito Sans 16 white, sub-line 13;
- quantity;
- pack button: a 30px visible disc in a 44 × 44 target at x 286–330;
- options: 44 × 44 at x 330–374.

---

## 3. Surfaces, textures, layering and shapes (CSS only)

| Part | How it is made |
|---|---|
| **Shell** (board) | `--bw-teal`. Each band paints its own puff: `linear-gradient(180deg,#ffffff14,#fff0 40%,#0000 60%,#00000024)`. Under it runs a stitched seam, `repeating-linear-gradient(90deg, stitch 0 6px, transparent 6px 11px)`, sized `100% 2px` and placed 5px above the band's bottom, plus a crease `box-shadow: inset 0 -1px 0 #0003`. Because the texture belongs to the band and not to a page grid, tall rows (two-line names, open options) simply become taller baffles. Nothing misaligns. |
| **Lining** (cuff, Add strips, open-options panel, "untaken" banner) | `--bw-seed`, plus a brushed-flannel twill: `repeating-linear-gradient(135deg, cink 5% 0 1px, transparent 1px 5px)`. A running stitch sits 7px inside the top and bottom edges. The top has a soft 9px inner shade, so it looks tucked under the piping. The bottom fold casts `box-shadow: 0 12px 14px -12px #000a` onto the shell. |
| **Tape** (name tapes, category labels, weather suggestions, Day bag / Checkout sweep, review person buttons) | `--tk-tape` (`#fff` light, `#1d4d52` dark) with a 1px woven rib, `repeating-linear-gradient(90deg, cink 4% 0 1px, transparent 1px 3px)`. Two short vertical stitches (2 × 18px dashes) sit 5px in from each end. Radius is 3px, and `drop-shadow(0 2px 0 #00000026)` lifts it. The visible tape is 34px tall inside a 44px target (`border: 5px solid transparent` top and bottom, `background-clip: padding-box`). Category labels have square left ends that touch x 0: they are **sewn into the side seam**, like a garment label. |
| **Zipper** | The tape is a 20px band. The open part shows two offset rows of `--bw-cmute` teeth (3px on, 3px off, each row 5px tall) with a gap between them. The closed part shows one 10px row of interlocked teeth, alternating `--bw-gold` and `--bw-gold-d`. The pull is a 22 × 26 gold slider with an inset shade. A 10 × 18 tab hangs from it, and a mask cuts a ring hole into the tab. |
| **Button** (pack control) | **Unpacked:** a 30px circle with a 2.5px `--bw-on` ring and a 7% white fill, an empty spot where a button goes. **Packed:** a gold disc with a gold-d rim and a `1.5px dashed` brown outline at `outline-offset: -7px`, which reads as stitching through a sewn-on button, with the app's brown check on top. |

**Layering:** room (z 30, out of scope) › cuff (z 2, its shadow falls onto the shell) › baffles (static).

No rotations anywhere. Depth comes only from puff gradients, seams and one fold shadow, so scanning stays calm.

---

## 4. Typography hierarchy

Every size is on the scale (13 / 14 / 16 / 22). There is **no exception**.

| Role | Font | Weight | Size / line | Colour |
|---|---|---|---|---|
| Count heading ("19 things left to pack") | Nunito | 900 | 22 / 30 | `--bw-cink` |
| "+ 4 on the way out" | Nunito Sans | 600 | 14 | `--bw-cmute` |
| Status line | Nunito Sans | 600 | 14 / 20 | `--bw-cmute`. "In 3 days" in Nunito 800 `--tk-accent` |
| Zipper caption, numbers | Nunito | 900 | 14 | `--bw-cink` |
| Zipper caption, words; weather | Nunito Sans | 600 | 14 | `--bw-cmute`, icon `--tk-accent` |
| Action text button (Remind me) | Nunito | 800 | 16 | `--tk-accent` |
| Category / section tape | Nunito | 900 | 16 | `--bw-cink`. Buy or prep: `--bw-brown` on gold |
| Name tape | Nunito | 800 | 14 | `--bw-cink`. Selected: `--bw-brown` on gold |
| Name tape count ("7/10") | Nunito Sans | 700 | 13 | `--bw-cmute`. Selected: `#6b4a26` |
| Weather heading | Nunito | 800 | 16 | `#fff`, icon `--bw-gold` |
| Row name | Nunito Sans | 700 | 16 / 20 | `#fff` |
| Row people / quantity | Nunito Sans | 600 / 700 | 13 | `--bw-on` |
| Section notes ("Buy by Dec 21") | Nunito Sans | 600 | 14 | `--bw-on`. "Copy shopping list" in Nunito 800 `#fff`, underlined |
| Section count (`.cnt`) | app default | | 14 | unchanged |

`--tk-accent` = `light-dark(#13656d, #8fd6d2)`.

---

## 5. Progress, trip information, people filter, categories

- **Progress: the zipper.**
  - Width tracks `aria-valuenow` (the app's `vp`). Zipped teeth mean "in Pip's cheeks", and open teeth mean "still out".
  - On each re-render the zipper animates from the previous value to the new one (420 ms, `--bw-ease`). Packing a row visibly zips the bag a notch, and Undo visibly unzips it.
  - At 100% the pull sits at the right stop: the bag is zipped shut, and Pip's bubble already says "Cheeks full. Let's go."
  - The caption repeats the value as text.
- **Trip information (cuff), top to bottom:**
  - when · nights · mode;
  - the count;
  - the zipper;
  - packed count + forecast;
  - the stateful action.

  Where and how long are already on the room's postcard and calendar, so the cuff carries only *status*.
- **People filter: name tapes.**
  - Each tape shows the person's packed/total count, taken from the app's per-person line (`.ppl`), which is currently hidden. This adds density without adding a row.
  - "Everyone" has no count, because the zipper is its count.
  - The selected tape turns gold.
  - Counts are omitted when a person has no items.
- **Categories: woven labels sewn into the side seam.**
  - Each label holds the category's badge at 26px and its name.
  - The app's `.cnt` count and chevron stay on the shell to the right.
  - The whole 56px label baffle is the `<summary>` tap target, and folding works as before.
  - Buy or prep uses a gold tape, so "go and get it" stands apart from "put it in".
  - Pack last, Packed and Buy next time use the same white tape.

---

## 6. The relationship between Pip's cage and the interface

The room is untouched. The connection comes from three things the room already does:
1. **The teal piping.** The room's own rounded teal lip at its bottom edge becomes the rim of the bag's opening. Directly under it the lining begins with a stitch line 7px down. It reads as Pip sitting in an open sleeping bag in his cage.
2. **The tuck.** The board must cover Pip's lower body. Here it covers him *because he is tucked in*: the opaque cream cuff sits exactly at his waist. Nothing about Pip's rig, scale, wave, walk or position changes.
3. **One vocabulary across the collapse.** The zipper caption, the room's compact meter and the bubble use the same words. As the room shrinks, the lining slides under the piping like a blanket being pulled up.

---

## 7. The feeding interaction and the checklist

- Tapping the button (`adv`) works exactly as today. The row gets `.packing`, and the disc **sews on**: it turns gold with its stitch ring, scaling .55 → 1.12 → 1 over 260 ms on `--bw-spring`.
- The app's seed leaves from the `.ring`, which is the disc, and flies to Pip's mouth. His cheeks grow, the baffle collapses (`leaveRow`, 260 ms), and the toast offers Undo.
- On the re-render the zipper advances a notch. That makes one gesture with three rewards: the button sewn, the cheeks fuller, the bag more zipped.
- Packed rows (in the Packed section) keep the gold button. The name turns `--bw-on` with a 2px gold strike, and the badge dims as the app does now.
- Tapping the row (`opt`) and options (`more`) are unchanged. An open options panel renders as a lining strip under the row, an inner pocket, so the app's existing dark-ink option buttons need no restyle.
- The Add strip sits at the **top** of To pack, where the app puts it, so you can add first and then pack.

---

## 8. Every state

| State | Cuff | Board |
|---|---|---|
| **half** | As in section 2, at 50%. | As in section 2. |
| **zero** | Pull at the far left, every tooth open. Caption "0 / 38 in Pip's cheeks". Remind is hidden (the app shows it only after 3 are packed), so the empty action slot collapses (`:has()`) and the cuff shortens to about 150px. | Rows show empty button spots. |
| **soon** | Status "Tomorrow · 5 nights · Flight". The zipper is about 70% shut. Action slot: the gold **Heading out** button (full width, 52px) first, then Remind, which the app still shows the day before. | Unchanged otherwise. |
| **empty** | Heading "Nothing on the list yet". The zipper is open. The caption reads the app's own "Add things to fill Pip's cheeks". | Name tapes without counts. The Add strip leads To pack, followed by the app's own sleeping-hamster empty row on a baffle. |
| **away** | Status "Away · 4 nights · Flight". Action slot: the Packing / Review toggle (two tapes in a 9% ink track, the chosen one gold), then **Day bag** and **Checkout sweep** as two tapes side by side (175px each). "Home? Review trip" appears here near the end of the trip. | To pack is **not** unwrapped: it stays the app's collapsed "Left behind" section, with a white tape label. |
| **review** | Status "Back home · …". The zipper is fully shut with the app's caption. The Packing / Review toggle sits in the slot when the app shows it. | The app's review hamster and message sit on a shell baffle. The "untaken" banner is a lining strip. Item rows are baffles, and their "Used / Didn't use" chip is a small tape (Nunito 800 13). "Didn't use" turns into an unstitched dashed outline. Per-person `verdict1` buttons are name tapes, and the pressed one is gold. **Finish trip** stays the app's gold primary button, 16px from each edge. |
| **lastleft** | Heading "Main list done" + "+ 4 on the way out". The zipper is fully shut, matching the app's main-list value. | **Pack last** is the first section with open buttons, under a white tape label. |
| **dark** | The lining becomes `#4a3a1c` (brushed brown flannel). Ink is `#e9f5f5`, mute `#a9c8ca`, accent `#8fd6d2`. | The shell becomes `#0b3236`. Tapes become `#1d4d52` with `#e9f5f5` ink. Gold, the buttons and the zipper are identical in both modes. Stitches use colour-mixes of ink or white, so they adapt on their own. |

---

## 9. Accessibility

**Contrast, light / dark:**

| Pair | Light | Dark |
|---|---|---|
| Row names `#fff` on shell | 6.8:1 | 13:1 |
| `--bw-on` on shell | 5.9:1 | |
| Cuff ink on lining | 12:1 | 11:1 |
| Mute on lining | 5.1:1 | 6.2:1 |
| Accent on lining | 6.1:1 | 6.5:1 |
| Tape ink | 12.3:1 | 8.6:1 |
| Tape counts | 5.7:1 | 5.5:1 |
| Brown on gold | 8.6:1 | |
| `#6b4a26` on gold | 4.6:1 | |

- Gold is never used as text on teal.
- The unpacked button ring (`--bw-on` on teal) is 5.9:1, and the zipper teeth on lining are 5:1, both above the 3:1 non-text minimum.
- Stitches and puff shading are decorative only.

**Targets:**
- pack button, options and the Add "+": 44 × 44;
- tapes: 44px tall (34 visible);
- label `<summary>`: 56px;
- rows: 64px;
- weather text links: 44px.

**Focus order** follows the visual order:
1. action slot;
2. name tapes;
3. weather;
4. Buy or prep (summary, Copy, rows);
5. Add;
6. category summaries and rows;
7. Pack last;
8. Packed;
9. Buy next time.

No hidden focus stops are added: the hidden `.ppl` paragraph is text only, and an empty slot is `display:none`. The focus ring is `--focus` (`#0c4a50` on lining in light mode, `#ffd28a` elsewhere).

**Progress semantics:** the zipper is the only progressbar on the board. It carries `role=progressbar`, `aria-label="Packed"`, `aria-valuemin=0`, `aria-valuemax=100`, `aria-valuenow`, and `aria-valuetext="19 / 38 in Pip's cheeks"`. It replaces the old `.v-meter` node, so there is no duplicate. The cuff keeps its `aria-label` ("Flight to Orlando"), so the destination is still announced. The heading stays an `h2`. Reduced motion turns off the zip and sew animations.

---

## 10. Implementation strategy

Files: `design-iterations/arena-trip/tucked-in/` with `TITLE`, `concept.js` and `concept.css`. Build with `python3 design-iterations/arena-trip/tools/build.py tucked-in`. Production files are not touched.

**Reused unchanged:**
- the room, Pip, `pipFeed`, `leaveRow`, the toast and Undo;
- every `data-act` button node;
- the existing quest `section` (restyled, not rebuilt, so the app's `.hero` rules for `.remind`, `.phase`, `.awayb` and `.stubrow` keep working);
- the `.stubrow` as the action slot;
- the app's strings, `.cnt`, chevrons, badges and empty rows.

**Where the parts go:**

| `ARENA.split` part | Destination |
|---|---|
| `q` | Becomes `.tk-cuff` (kept in place) |
| `top` | Replaced by the status line (`when` · `sub`) |
| `hd` | Moved into the cuff under the status line |
| `meter` | Replaced by the zipper + caption |
| `wx` | Into the caption |
| `stubs` (one `.stubrow`: `ics` / `phase` / `ckday` / `cksweep` / strip `leave`) | Stays in the cuff as the action slot |
| `vleave` | Into the cuff, before the slot |
| `pf` | `.tk-names` (+ counts from `ppl`) |
| `.turn`, `.kidgo` | Right after the tapes |
| `wxp` | `.tk-wxp` |
| `sec.get` | `.tk-buy` |
| `sec.pack` | `ARENA.unwrap` (kept as `<details>` when away) |
| `sec.last`, `sec.packed` | In order |
| `rest` (`buynext` + `addwish`, install, all review content) | After, in app order |

**Where every action ends up:**

| Action | Location |
|---|---|
| `ics`, `leave`, `phase`, `ckday`, `cksweep` | Cuff action slot |
| `pf` | Name tapes |
| `wxadd`, `wxno` | Weather baffle |
| `shop` | Buy or prep note |
| `additem` | Add strip at the top of To pack |
| `adv`, `opt`, `more` | Every row |
| `addwish` | Buy next time (lining Add strip) |
| `verdict`, `verdict1`, `finish` | Review rows and the button (in rest) |
| "All in" `leave` | Inside the pack list, as today |

**`concept.js`**
```js
/* Tucked In: the board is Pip's sleeping bag. Lining = trip status, zipper = progress, baffles = rows, tapes = labels. */
(function(){
  const zPrev = {};                                         // last zipper value per trip, for the zip animation
  ARENA.concept = {
    tripHTML: orig => function(){ return ARENA.dom(orig(), R => {
      const P = ARENA.split(R); if (!P.B || !P.q) return;
      const esc = ARENA.api.esc, q = P.q, id = P.t.id, z = Math.max(0, Math.min(100, P.pct || 0));
      const z0 = id in zPrev ? zPrev[id] : z; zPrev[id] = z;
      const cap = P.meter ? P.meter.textContent.trim() : '';
      q.classList.add('tk-cuff');
      const meta = ARENA.el(`<p class="tk-meta"><b>${esc(P.when || '')}</b> · ${esc(P.sub)}</p>`);
      if (P.top) P.top.replaceWith(meta); else q.prepend(meta);
      if (P.hd) meta.after(P.hd);
      const zip = ARENA.el(`<div class="tk-zip" role="progressbar" aria-label="Packed" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${z}" aria-valuetext="${esc(cap)}" style="--z:${z}%;--z0:${z0}%"><i class="tk-zip-open"></i><i class="tk-zip-shut"></i><i class="tk-zip-pull"></i></div>`);
      const capP = ARENA.el(`<p class="tk-cap"><span>${esc(cap).replace(/^(\d+ \/ \d+)/, '<b>$1</b>')}</span></p>`);
      if (P.meter) P.meter.replaceWith(zip, capP); else (P.hd || meta).after(zip, capP);
      if (P.wx) capP.append(P.wx);
      if (P.vleave){ const s = q.querySelector('.stubrow'); s ? s.before(P.vleave) : q.append(P.vleave); }
      if (P.pf){ P.pf.classList.add('tk-names');
        P.pf.querySelectorAll('button').forEach(b => { const p = P.ppl.find(x => x.name === b.textContent.trim());
          if (p && p.n) b.insertAdjacentHTML('beforeend', ` <small>${p.d}/${p.n}</small>`); }); }
      if (P.wxp) P.wxp.classList.add('tk-wxp');
      if (P.sec.get) P.sec.get.classList.add('tk-buy');
      const gone = P.days < 0 || !!P.t.outAt;               // away: keep the app's collapsed "Left behind" section
      const pack = P.sec.pack && (gone ? P.sec.pack : ARENA.unwrap(P.sec.pack));
      if (pack) pack.classList.add('tk-pack');
      const box = document.createElement('div'); box.className = 'tk';
      box.append(...[q, P.pf, ...P.B.querySelectorAll(':scope > .turn, :scope > .kidgo'), P.wxp, P.sec.get, pack, P.sec.last, P.sec.packed].filter(Boolean));
      P.q = null;                                           // rest() would drop a quest card it thinks is empty (zero state)
      const rest = ARENA.rest(P); P.B.classList.add('tk-board'); P.B.append(box, rest);
      P.B.querySelectorAll('details.sec').forEach(d => d.classList.add('tk-sec'));
    }); }
  };
})();
```

**`concept.css`** (key rules; `X` below stands for `body[data-view=trip] #app`, write it out in full)
```css
@property --z { syntax: '<percentage>'; inherits: true; initial-value: 0%; }

X .v-board.tk-board {
  --tk-lining: var(--bw-seed); --tk-tape: light-dark(#ffffff, #1d4d52); --tk-accent: light-dark(#13656d, #8fd6d2);
  --tk-st: color-mix(in srgb, #fff 24%, transparent); --tk-st-in: color-mix(in srgb, var(--bw-cink) 30%, transparent);
  --tk-seam: repeating-linear-gradient(90deg, var(--tk-st) 0 6px, transparent 6px 11px) 0 calc(100% - 5px) / 100% 2px no-repeat;
  --tk-puff: linear-gradient(180deg, #ffffff14, #fff0 40%, #0000 60%, #00000024);
  --tk-line: repeating-linear-gradient(90deg, var(--tk-st-in) 0 6px, transparent 6px 11px);
  padding: 0 0 calc(var(--v-tabbar-h) + 28px + var(--v-safe-b)); }
X .tk-board :is(.tk, .arena-rest) > :not(.tk-cuff, .pf, .wxp, details.sec, .tk-pack) { margin-left: 16px; margin-right: 16px; }
X .tk-pack > :not(form.add, .list, details.sec) { margin-left: 16px; margin-right: 16px; }

/* baffle: the one shell primitive */
X .tk-board :is(.tk-names, .tk-wxp, details.tk-sec > summary, .list .it, .tk-sec > .note, .hamb) {
  background: var(--tk-seam), var(--tk-puff); box-shadow: inset 0 -1px 0 #00000033; }

/* lining cuff: the existing quest section, restyled */
X .hero.v-quest.tk-cuff { --ink: var(--bw-cink); --mute: var(--bw-cmute); --tc: var(--tk-accent); --focus: light-dark(#0c4a50, #ffd28a);
  color: var(--bw-cink); margin: 0; border-radius: 0; gap: 0; padding: 18px 16px 16px; position: relative; z-index: 2;
  background: var(--tk-line) 0 7px / 100% 2px no-repeat, var(--tk-line) 0 calc(100% - 7px) / 100% 2px no-repeat,
    linear-gradient(180deg, #00000014, #0000 9px, #0000 calc(100% - 14px), #0000001f),
    repeating-linear-gradient(135deg, color-mix(in srgb, var(--bw-cink) 5%, transparent) 0 1px, transparent 1px 5px), var(--tk-lining);
  box-shadow: 0 12px 14px -12px #000a; }
X .tk-cuff :focus-visible { outline-color: var(--focus); }
X .tk-cuff .tk-meta { margin: 0; font: 600 var(--v-t14)/20px var(--bw-body); color: var(--bw-cmute); }
X .tk-cuff .tk-meta b { font: 800 var(--v-t14) var(--bw-head); color: var(--tk-accent); }
X .tk-cuff .v-lefthd { margin: 2px 0 0; }
X .tk-cuff .v-lefthd h2 { color: var(--bw-cink); font: 900 var(--v-t22)/30px var(--bw-head); }
X .tk-cuff .v-lefthd small { color: var(--bw-cmute); font: 600 var(--v-t14) var(--bw-body); }

/* zipper */
X .tk-zip { position: relative; height: 28px; margin: 10px 0 8px; animation: tk-zip .42s var(--bw-ease) both; }
@keyframes tk-zip { from { --z: var(--z0); } }
X .tk-zip > i { position: absolute; left: 0; top: 4px; height: 20px; border-radius: 3px; }
X .tk-zip-open { right: 0; background:
  repeating-linear-gradient(90deg, var(--bw-cmute) 0 3px, transparent 3px 6px) 0 0 / 100% 5px no-repeat,
  repeating-linear-gradient(90deg, transparent 0 3px, var(--bw-cmute) 3px 6px) 0 100% / 100% 5px no-repeat,
  color-mix(in srgb, var(--bw-cink) 8%, transparent); }
X .tk-zip-shut { width: var(--z); background:
  repeating-linear-gradient(90deg, var(--bw-gold) 0 3px, var(--bw-gold-d) 3px 6px) 0 50% / 100% 10px no-repeat,
  color-mix(in srgb, var(--bw-cink) 8%, var(--tk-lining)); }
X .tk-zip > .tk-zip-pull { top: 1px; height: 26px; width: 22px; left: clamp(0px, calc(var(--z) - 11px), calc(100% - 22px));
  border-radius: 6px 6px 9px 9px; background: var(--bw-gold); box-shadow: inset 0 -3px 0 var(--bw-gold-d), 0 2px 0 #0000002e; }
X .tk-zip-pull::after { content: ""; position: absolute; left: 6px; top: 16px; width: 10px; height: 18px; border-radius: 3px 3px 6px 6px;
  background: var(--bw-gold-d); -webkit-mask: radial-gradient(circle at 50% 12px, #0000 2.5px, #000 3px); mask: radial-gradient(circle at 50% 12px, #0000 2.5px, #000 3px); }
X .tk-cap { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 12px; margin: 0;
  font: 600 var(--v-t14)/20px var(--bw-body); color: var(--bw-cmute); }
X .tk-cap b { font: 900 var(--v-t14) var(--bw-head); color: var(--bw-cink); }
X .tk-cuff .wxl { display: inline-flex; align-items: center; gap: 4px; color: var(--bw-cmute); font-size: var(--v-t14); }
X .tk-cuff .wxl .ic { width: 16px; height: 16px; color: var(--tk-accent); }

/* action slot */
X .tk-cuff .stubrow { margin: 12px 0 0; gap: 8px; }
X .tk-cuff .stubrow:not(:has(button, .remind, .strip)), X .tk-cuff .ppl { display: none; }
X .tk-cuff .remind { margin: 0; width: 100%; min-height: 44px; justify-content: flex-start; padding: 0; border: 0; background: none;
  color: var(--tk-accent); font: 800 var(--v-t16) var(--bw-head); }
X .tk-cuff p.remind.on { color: var(--bw-cmute); font: 600 var(--v-t14) var(--bw-body); }
X .tk-cuff .v-outcta { width: 100%; margin: 12px 0 0; }
X .tk-cuff .phase { background: color-mix(in srgb, var(--bw-cink) 9%, transparent); border-radius: 6px; padding: 3px; }
X .tk-cuff .phase button { min-height: 44px; border-radius: 4px; color: var(--bw-cink); font: 800 var(--v-t14) var(--bw-head); }
X .tk-cuff .phase button[aria-pressed=true] { background: var(--bw-gold); color: var(--bw-brown); box-shadow: 0 2px 0 var(--bw-gold-d); }
X .tk-cuff .awayb { flex-basis: 100%; margin: 0; grid-template-columns: 1fr 1fr; }

/* tape: the one label/chip primitive */
X .tk-board :is(.pf button, .wxb button:not(.txt), .tk-cuff .awayb button, .pvd button) {
  min-height: 44px; padding: 0 14px; border: 5px solid transparent; border-inline-width: 0; border-radius: 3px; background-clip: padding-box;
  background-color: var(--tk-tape); color: var(--bw-cink); font: 800 var(--v-t14) var(--bw-head); box-shadow: none;
  background-image: repeating-linear-gradient(180deg, var(--tk-st-in) 0 3px, transparent 3px 6px), repeating-linear-gradient(180deg, var(--tk-st-in) 0 3px, transparent 3px 6px),
    repeating-linear-gradient(90deg, color-mix(in srgb, var(--bw-cink) 4%, transparent) 0 1px, transparent 1px 3px);
  background-size: 2px 18px, 2px 18px, auto; background-position: 5px 50%, calc(100% - 5px) 50%, 0 0; background-repeat: no-repeat, no-repeat, repeat;
  filter: drop-shadow(0 2px 0 #00000026); }
X .tk-board :is(.pf, .pvd) button[aria-pressed=true] { background-color: var(--bw-gold); color: var(--bw-brown); --tk-st-in: color-mix(in srgb, var(--bw-brown) 35%, transparent); }
X .tk-board .pf button small { margin-left: 4px; font: 700 var(--v-t13) var(--bw-body); color: var(--bw-cmute); }
X .tk-board .pf button[aria-pressed=true] small { color: #6b4a26; }
X .pf.tk-names { margin: 0; padding: 10px 16px; gap: 8px; overflow-x: auto; scrollbar-width: none; }
X .wxp.tk-wxp { --ink: #fff; --mute: var(--bw-on); color: #fff; margin: 0; border-radius: 0; padding: 12px 16px 16px; }
X .tk-wxp > p { font: 800 var(--v-t16) var(--bw-head); color: #fff; } X .tk-wxp > p .ic { color: var(--bw-gold); }
X .tk-wxp .wxb button.txt { min-height: 44px; opacity: 1; color: var(--bw-on); text-decoration: underline; font: 700 var(--v-t14) var(--bw-body); }

/* sections: woven labels sewn into the left seam */
X details.sec.tk-sec { margin: 0; padding: 0; background: none; border-radius: 0; box-shadow: none; }
X details.sec.tk-sec > summary { min-height: 56px; padding: 0 16px 0 0; gap: 10px; }
X details.sec.tk-sec > summary .st { display: inline-flex; align-items: center; gap: 8px; min-height: 34px; padding: 0 18px 0 16px; border-radius: 0 3px 3px 0;
  background: repeating-linear-gradient(180deg, var(--tk-st-in) 0 3px, transparent 3px 6px) calc(100% - 6px) 50% / 2px 18px no-repeat, var(--tk-tape);
  color: var(--bw-cink); font: 900 var(--v-t16) var(--bw-head); filter: drop-shadow(0 2px 0 #00000026); }
X details.sec.tk-sec > summary .st .badge { width: 26px; height: 26px; }
X details.sec.tk-buy > summary .st { background-color: var(--bw-gold); color: var(--bw-brown); }
X .tk-sec > .note { margin: 0; padding: 10px 16px; min-height: 44px; color: var(--bw-on); font: 600 var(--v-t14) var(--bw-body); }
X .tk-sec .copy { min-height: 44px; background: none; color: #fff; font-weight: 800; text-decoration: underline; }

/* rows: one baffle each */
X .tk-board .list { margin: 0; background: none; box-shadow: none; border-radius: 0; overflow: visible; }
X .tk-board .list .it { --ink: #fff; --mute: var(--bw-on); color: #fff; min-height: 64px; padding: 0 16px; }
X .tk-board .list .it::before, X .tk-board .list .it::after { display: none; }
X .tk-board .list .nm { color: #fff; } X .tk-board .list :is(.sub, .qty), X .tk-board .more .ic { color: var(--bw-on); }
X .tk-board .ring { width: 30px; height: 30px; border-radius: 50%; border: 2.5px solid var(--bw-on); background: #ffffff12; box-shadow: none; }
X .tk-board :is(.done, .packing) .ring { background: var(--bw-gold); border-color: var(--bw-gold-d); box-shadow: 0 2px 0 var(--bw-gold-d);
  outline: 1.5px dashed color-mix(in srgb, var(--bw-brown) 45%, transparent); outline-offset: -7px; }
X .tk-board .it.packing .ring { animation: tk-sew .26s var(--bw-spring); }
@keyframes tk-sew { 0% { transform: scale(.55); } 60% { transform: scale(1.12); } 100% { transform: none; } }
X .tk-board .it.done .nm { color: var(--bw-on); text-decoration: line-through 2px var(--bw-gold); }
X .tk-board .it .opts, X .tk-board form.add, X .tk-board .banner { --ink: var(--bw-cink); --mute: var(--bw-cmute); color: var(--bw-cink);
  background: var(--tk-line) 0 5px / 100% 2px no-repeat, var(--tk-line) 0 calc(100% - 5px) / 100% 2px no-repeat, var(--tk-lining); border-radius: 0; box-shadow: none; }
X .tk-board .it .opts { margin: 0 -16px; padding: 10px 16px; }
X .tk-board form.add { margin: 0; border: 0; min-height: 64px; padding: 10px 16px; }
X .tk-board form.add input { background: transparent; color: var(--bw-cink); font: 600 var(--v-t16) var(--bw-body); }
X .tk-board form.add .addgo { width: 44px; height: 44px; border-radius: 50%; background: var(--bw-gold); color: var(--bw-brown); box-shadow: 0 3px 0 var(--bw-gold-d); }
X .tk-board .hamb { --ink: #fff; --mute: var(--bw-on); color: #fff; margin: 0; padding: 16px; border-radius: 0; }
X .tk-board .vd { border-radius: 3px; padding: 4px 10px; background: var(--tk-tape); color: var(--bw-cink); font: 800 var(--v-t13) var(--bw-head); }
X .tk-board .it.off .vd { background: none; color: var(--bw-on); outline: 1.5px dashed var(--bw-on); outline-offset: -2px; }
@media (prefers-reduced-motion: reduce) { X .tk-zip, X .tk-board .it.packing .ring { animation: none; } }
```

**How to verify:**
1. Build, serve, and open `?demo=half|zero|soon|empty|away|review|lastleft` with `&theme=dark`.
2. Tap a button and confirm the seed flies from the gold disc, the cheeks grow, the zipper advances and Undo reverses it.
3. Run the axe pass that `tests/test_app.py` uses against the mockup URL.

---

## 11. Risks and trade-offs

- **Rows move from white cards onto the teal shell.** This is the largest visual change, and it is intentional: it removes the "stack of rounded cards" pattern. Contrast is AA (section 9), and 64px baffles with seams keep each row distinct. If testing shows white rows are wanted after all, one rule swaps the row background to `--tk-lining` and the ink to `--bw-cink`. Everything else stays.
- **The destination is not printed on the board.** It is still in the switcher (always visible, even when the room is compact), on the postcard prop and in the section's `aria-label`. This is a deliberate removal of repetition.
- **Layout changes to flag:**
  - Heading out moves from the end of the list into the cuff's action slot, directly under the progress it depends on.
  - The count heading moves into the cuff.
  - The "To pack" header is dropped when not away, because the cuff states the count.
  - The per-person counts, now shown on the tapes, were previously hidden.

  No feature is removed, and every `data-act` stays reachable (section 10).
- **Character and room:** nothing is changed. Pip, the cage, the room size, the collapse, the bubble, the props, the seed flight and the cheeks are as they are. The board still starts at 380 and stays opaque over Pip's lower body.
- **Room meter mismatch:** the room's `.v-mini` stays a pill. It is out of scope, but it shares the zipper's value and wording.
- **Browser support:** the zip animation needs `@property` (Safari 16.4+, Chrome 85+). Without it the zipper simply jumps to the new value. The `:has()` used to hide an empty slot needs Safari 15.4+. Without it, an empty slot leaves a 12px gap.
- **Dark lining is brown** (`--bw-seed` dark). It is warm and on-brand as an existing token, but it is the only large brown surface in the app. If it is rejected, swap it for `--bw-teal-l` (dark `#1d4d52`) and keep the ink values.
- **Texture noise:** stitches appear on every seam. They are kept at 24–30% opacity, with no rotations or overlaps. If they read busy on a long list, drop the row stitch and keep only the crease (one line of CSS).
- **Type scale:** no exceptions. Every size is 13, 14, 16 or 22.

---

## Requirements checklist

1. Name and thesis: section 1.
2. Composition from y 380, on load, during the collapse and when scrolled: section 2.
3. Surfaces, textures, layering and shapes, made with CSS only: sections 3 and 10.
4. Typography, with every role's font, weight, size and token: section 4.
5. Progress, trip information, people filter and categories: section 5.
6. The relationship between the cage and the interface, with the room untouched: section 6.
7. Feeding and checklist, with the seed flight and cheeks unchanged: section 7.
8. The states zero, soon, empty, away, review, lastleft and dark: section 8.
9. Accessibility: contrast, targets, focus order and progressbar: section 9.
10. Implementation: split parts, DOM, CSS, reuse, and where every action ends up: section 10.
11. Risks, with layout changes, interaction and type scale flagged: section 11.
12. Brand palette, Nunito and Nunito Sans, and only existing tokens and icons: sections 3, 4 and 8.
13. Pip, the cage art, the room geometry, and Pip's lower body hidden by an opaque board top at 380: sections 6 and 11.
14. No new artwork: CSS gradients, masks, outlines and the existing sprite only (section 3).
15. Vanilla JS, isolated mockup, production untouched: section 10.
16. Avoids generic system styling, dashboards and repeated rounded cards: full-bleed bands, a 3px radius on tapes, no rotations (sections 2 and 3).
17. Not a variation of earlier concepts: the sleeping bag, zipper, baffles, woven tapes and sewn buttons have not been explored before.
18. Light and dark: section 8.
19. Pinboard's known weaknesses fixed: no rotations, no off-scale numeral, Add at the top of the list.
