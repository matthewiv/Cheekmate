# Menu craft: every sheet built like the furniture

Goal: every menu and confirmation should feel as deliberately made as the Trip screen's dresser and pinboard. This is a **preview layer, not in the app yet**. It is waiting for approval.

- Preview: `app/index.html?demo=half&theme=light` (serve the repo root). The Closet concepts in `../arena-closet/` include the layer too.
- Build: `python3 design-iterations/menu-craft/tools/build.py` (writes `menu-craft.css` and `app/index.html` from the production `index.html`, which it only reads).
- Reversible: everything is scoped by `html.mc`, which `menu-craft.js` sets. Remove the two files and nothing else changes.

## The reference
Source: the user's PDF of Animal Crossing: Pocket Camp screens (7 pages: inventory and navigation, crafting and item details, customization, collections and storage, dialogs and feedback, progress and rewards, tutorials). I studied the screenshots in that PDF. I did not open the game or the Game UI Database page (its site blocks automated access). The PDF notes that the source restricts AI asset generation and machine-learning uses. So nothing here is traced, sampled or generated from those images, and the PDF is not committed. Only general principles were taken, then rebuilt in Pipsqueak's own palette, type, motifs and furniture.

## Principles seen, and the Pipsqueak decision for each
| What the reference does | Pipsqueak's version |
|---|---|
| One panel construction everywhere: coloured title band, cream content well, coloured action tray. | Every sheet is built like the dresser's pinboard compartment (construction, not colour): a band in the app's brand teal (the dresser itself moved to oak and ivory; sheets are interface, so they stay teal), a paper well with fibre texture, and a painted tray where actions sit at the bottom. One construction for trips, new trip, Settings, the day-pack editor and confirmations. |
| The object is the hero: a large preview sits above its controls and reacts to changes. | The **day-pack editor shows the bag itself**, hanging from a peg rail, above its controls. Its colour, icon patch and name tag follow every change. A colour change makes it swing from its hook; an icon change makes the patch re-stitch. |
| Small capsule labels name each group inside the well; field labels stay small. | Group headings become **luggage tags**: a sand tag with a punched hole. Field labels (Going to, Nights) stay plain, so there are two clear levels. |
| Restrained buttons with clear roles: one warm commit colour, a dark neutral, the back/close action always in the same place. | Gold stays the only commit colour. Cancel becomes a **dark case-paint pill** (it was a bare text link). Destructive stays red. Every confirmation puts Cancel and the action **side by side in the tray**, Cancel on the left. |
| Confirmations: title band, short message on paper, both choices together. | Confirmations are one card: title band, message on paper, tray with both buttons. A confirmation with no message puts its question on the paper, so the band never sits over nothing. |
| Subtle tonal patterns of the game's own motifs on coloured grounds. | A Pipsqueak motif tile (a sunflower seed, a paw print, a luggage tag, drawn for this) at 7.5% white. It is used only on painted stages (the bag stage, the Heading out sky), never behind reading text. |
| Lists grouped into one surface with rules; items drawn as things. | Trips in the trips sheet are **ticket stubs** (a perforation and two punched notches between the icon and the details). Sheet actions (Edit trip, Share, New trip) and Settings' data actions are one ruled card each instead of separate slabs. |
| Inputs sit inside the panel, not on top of it. | Text fields are **slots cut into the paper**: a slightly darker fill, an inner top shadow and a lit lower edge, like the writing slide in the dresser. |

## What changed, by place
- **Trips sheet:** painted "Your trips" band, ticket-stub trip rows (the current trip is tinted gold), one ruled card for the three actions.
- **New / edit trip:** on iPhone, the existing top action bar (Cancel, Start packing) is the band, and the title stays on the paper. Elsewhere the title takes the band and the existing bottom action bar becomes the painted tray. Section headings are tags; fields are slots.
- **Settings:** title band with the close button, tags for each section, one ruled card for Save / Restore / Start over.
- **Day-pack editor:** a sticky header made of the editor's own grab handle, the bag stage and its own name field, moved there rather than copied, so every handler is unchanged. "Icon" and "Colour" tags are added (hidden from screen readers; the groups already have labels). The Delete pack / Done tray is painted and sticks to the bottom.
- **Confirmations (all `askSure` sheets):** one card, title band, paper message, tray with Cancel and the action side by side.
- **Heading out:** the motif on its sky.
- **Motion:** sheets slide up out of the bottom with no fade: 380 ms easing out. They go back faster (240 ms, accelerating). Confirmations rise 28 px and settle 2 px. All of it is off with reduced motion.

## Flags: changes to approved styling or behaviour (please check)
1. Sheet headers change from cream to a painted band. This is the largest visual change.
2. Cancel in the trip sheet changes from a text link to a pill.
3. Confirmations change from stacked (action card, then a separate Cancel slab) to side by side in one card. Visually Cancel now comes first, while in the DOM the action still comes first. Focus still starts on Cancel.
4. Trip rows, the sheet actions and Settings' data buttons change from separate slabs to grouped cards.
5. The day-pack editor gains a 260 px sticky header, so its list scrolls in less space.
6. Sheets no longer fade in.
Nothing moves position: iPhone actions stay at the top, other platforms' stay at the bottom, and no copy or function changes. Onboarding is untouched.

## Sound (silent until recorded)
New cue slots, called by `menu-craft.js` at these sync points: `sheet-open` (the sheet starts to rise), `sheet-close` (it starts to go back), `confirm-open`, `swatch-pick` (the bag starts to swing), `pack-pick` (the patch re-stitches). See `../craft-pass/FOLEY-SPEC.md`. The preview exposes the app's Foley engine as `window.__FOLEY`. Integration would add that one line, or call the engine directly.

## Not done yet, and known weaknesses
- **Not reached by this pass:** the Day bag and kid checklist (`#ckl`), the Cheeks-full celebration, the toast, the item long-press menu (`#ctx`), the Closet's inline item options, the Past trips cards. They should get the same band, paper and tray rules next.
- **Art placeholders:** the bag, the peg rail and the motif are CSS and SVG drawn for the preview. Final versions are a Higgsfield job, as for the dresser: a bag set per colour (or a neutral bag tinted in code), a wooden rail with a hook, and a hand-drawn motif tile.
- **Dark mode:** the band and the paper are close in value. The band still reads through its shadow and edge, but a painted texture would separate them better.
- **Grouped cards** lose the per-button press lip. They press as one surface.

## Integrating (needs your go-ahead)
Either add `menu-craft.css` and `menu-craft.js` to the app (and to the copy step in `.github/workflows/pages.yml`), or move the CSS into `skin.css` behind the same `html.mc` scope and the JS into `index.html`. Then run the full test suite and the review-package capture.
