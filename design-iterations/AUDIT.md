# Pipsqueak design audit

Report only. Nothing in the production app (`index.html`, `media/`, `sw.js`) was changed.

- **Date:** 18 Dec 2026
- **App audited:** `index.html` on `claude/sleepy-hamilton-btrb9d`, in a 390 × 844 phone viewport (Chromium, light mode, Reduce Motion on so screens settle), plus static code review.
- **Brand reference:** `Pipsqueak_Design_References.zip`, which holds 4 onboarding mockups and 5 style references.
- **Skills used:** `mobile-design-review`, `mobile-nav-plan`, HIG Doctor (`hig-foundations` guidance plus the `hig-doctor` CLI v2.1.0). All of them were adapted to a vanilla HTML/CSS/JS app; none of their React Native defaults were applied.

---

## 1. Headline

| | Score | What it measures |
|---|---|---|
| **Design Score** | **B** (raw mean 3.20 = B+, capped at B by one open high-impact finding) | Overall design quality, mechanical rubric |
| **AI Slop Score** | **A** (3.80) | Only template "AI tells". Low slop does not mean the app has no defects. |

Pipsqueak is well built underneath. It has proper loading skeletons, empty states, a save-failure banner, Reduce Motion support (24 media queries), safe-area insets, focus management in dialogs, and a charming, alive Pip rig.

The design problems are about **identity and hierarchy, not craft**:

1. **Two brands are fighting.** The ZIP defines a warm, rounded, orange-and-cream "packing pal" identity led by Pip. The app's own design note (top of the CSS) defines a *boarding pass in a travel wallet*: a saturated cobalt pass gradient, near-black buttons and a serif display face. On the home screen the blue pass is the loudest thing, and Pip is a guest in his own app.
2. **The core job is below the fold.** On the Trip screen the scene and pass take the first ~700 px. At default text size no packable item is visible without scrolling. At 130% text, the pass alone fills the screen.
3. **Pip's progression, the signature mechanic, is too quiet.** His cheeks do grow as you pack, but at 6 of 18 versus 18 of 18 the difference is hard to see at a glance. The real progress readout is a thin bar inside the blue pass.

---

## 2. Design review (`mobile-design-review`)

**Passes run:** static (adapted grep checklist plus code inspection) and live (Playwright, phone viewport, screenshots of 17 states, measured tap targets, 130% text test). **Not verified:** a real iOS or Android device, the system Dynamic Type setting inside an installed home-screen app, VoiceOver end to end, scroll performance on low-end hardware, and dark mode screenshots (the seeded dark run did not switch theme, so dark mode was read from code only).

### First-impression narration (live)

- **Welcome:** My eye lands on the snowman, then Pip, then the wordmark. It's lovely, but it's a winter-holiday scene, and it says nothing about packing. The ZIP's "Hi, I'm Pip! Your packing pal." is missing.
- **Setup steps:** The serif headline and the near-black Next button feel like a different product from the cream, polka-dot pages and orange Pip. On "Kind of trip" the Next button turns orange, so the button colour changes from step to step.
- **Trip (home):** My eye goes to the blue pass card, then Pip in the cage, then the tab bar. I skip the "Remind me" strip. I'm looking for my list, and I have to scroll for it.
- **Heading out:** It's clear and focused. The blue header plus Pip on a suitcase is the strongest screen in the app.

### Trunk Test

| Screen | Q1 app | Q2 screen | Q3 where | Q4 back | Result |
|---|---|---|---|---|---|
| Welcome | ✓ wordmark | ✓ | ✓ | n/a | PASS |
| Setup step | partial (no brand) | ✓ headline | ✓ progress dashes | ✓ back arrow | PASS |
| Trip | ✓ Pip | ✓ "Trip to Orlando" | ✓ tab | n/a (root) | PASS |
| Closet / Past trips | ✓ | ✓ title | ✓ tab | n/a | PASS |
| Item options menu | n/a | ✓ | ✓ anchored to row | ✓ Esc / Back | PASS |
| Heading out | n/a | ✓ title | ✓ route line | ✓ visible X | PASS |

There are no Trunk Test failures.

### Findings

```
FINDING-001 [high | anatomy] Packing list starts below the fold on the Trip screen
  where: Trip tab, hero() template (index.html ~2522)
  evidence: 390×844 screenshot 10-trip shows the scene, the pass, "Remind me" and the person chips, with zero item rows visible.
            At 130% text the pass alone fills the viewport (19-font130).
  fix: compress the hero once packing has started (Pip and progress in ~35% of the height), and pull the next items above the fold.

FINDING-002 [medium | anatomy] The floating tab bar and Pip peek cover content
  where: .tabs, .tpip
  evidence: Pip's face overlaps "Add an item" and the "To pack" header in every Trip screenshot.
  fix: dock the bar (safe-area aware), or reserve matching bottom padding on scroll containers.

FINDING-003 [medium | typography] Display face drifts from both brand sources
  where: Fraunces 'h1, h2' (onboarding, Past trips) vs Figtree; the CSS design note says "Plus Jakarta Sans"
  evidence: the ZIP onboarding uses a rounded geometric sans (Nunito-like) at 800 weight.
  fix: pick one rounded display face that matches the ZIP, and update the design note.

FINDING-004 [medium | typography] 17 font sizes and no type tokens
  evidence: 17 distinct rem sizes (0.6875 to 3.25rem) plus 16 px sizes, all inline.
  fix: a 6–7 step scale as custom properties.

FINDING-005 [medium | typography] Large text breaks the pass
  evidence: at 130% "Tomorrow" wraps mid-word ("Tomorro / w"), and 17 elements clip their overflow.
  fix: let the pass stat row wrap to two lines; use min() clamps on the pass type.

FINDING-006 [medium | color] The primary button colour changes between setup steps
  evidence: Next is grey (disabled), then black, then orange on "Kind of trip", then black again.
  fix: one primary colour (the ZIP's goldenrod) with a proper disabled state.

FINDING-007 [medium | color] The trip-type colour system overrides the brand accent
  evidence: data-type sets --tc, --pass, --hi and --focus app-wide, so a flight turns the whole app cobalt.
  fix: keep trip-type colour as a secondary tag (icon chip, pass edge), and lock the primary accent to Pip orange.

FINDING-008 [medium | color] 132 distinct hex values, 222 used outside the token block
  tell: #6 (gray soup)
  fix: a semantic token ramp; trip colours as a single map.

FINDING-009 [medium | surfaces] Card stack with tinted icon chips on every row
  tell: #3, #4
  evidence: each item row is a white rounded card led by a tinted chip in the trip colour, so on a flight
            every chip is the same blue and carries no category meaning.
  fix: group rows inside one container with hairlines; chip colour by group, or naked icons.

FINDING-010 [medium | surfaces] Blur used on 12 selectors, 98 box-shadows
  tell: #9
  fix: blur only over the scene and media; flat surfaces elsewhere.

FINDING-011 [medium | interaction] The row tap opens options; packing needs the small ring
  evidence: .main button = "Options"; .ringb = "Pack". The biggest target does the less common thing.
            Swipe exists but is only taught once by a coach mark.
  fix: tap the row to pack; open options from long-press or the "more" button.

FINDING-012 [medium | interaction] Pip's progression is hard to read
  evidence: cheek scale at 33% vs 100% packed is subtle at this size; progress reads mainly from a 4 px bar inside the pass.
  fix: make Pip the progress meter: a clear cheek scale range, a percentage near Pip, and milestone reactions.

FINDING-013 [medium | forms] Controls under 44 × 44 pt
  tell: #19
  evidence: Share 38×38, Edit 38×38, Heading out 116×40, nights steppers 42×44.
  fix: 44 pt minimum hit area (padding or a pseudo-element hit slop).

FINDING-014 [medium | copy] Welcome drops Pip's introduction
  evidence: the ZIP welcome is "Hi, I'm Pip! Your packing pal." with Pip waving; the app shows a seasonal snowman scene and the wordmark.
  fix: lead with Pip's line; keep seasonal art as an optional treat.

FINDING-015 [medium | navigation] Settings is a long bottom sheet
  evidence: name, household, appearance, squeaks, tilt, data, backup, restore and report run past one screen.
  fix: per the decision tree, a full page sheet (or pushed page) with grouped sections.

FINDING-016 [polish | copy] Setup copy is less Pip-voiced than the ZIP
  evidence: "Where are you headed?" vs the ZIP's "Where are we off to?"; "When are you going?" vs "When do we leave for Orlando?"

FINDING-017 [polish | surfaces] Radius drift
  evidence: 999 / 28 / 16 / 14 / 12 / 9 / 8 / 3 px in use.
  tell: #11

FINDING-018 [polish | performance] 395 KB single-file app
  evidence: CSS and JS are inline, so first paint waits for the whole parse. Fine today; worth splitting before the Capacitor builds.
```

**Dismissed grep hits:**

- En dashes are only in temperature ranges ("12–18°"), which is correct typography.
- The "emoji" are the ✕ and ✓ glyphs in CSS `content`, which are decorative.
- `prompt(` is not `window.prompt`.
- No indigo pipeline. The 24 gradients are the trip pass and scene washes, covered by F-007.

### Scores (mechanical)

| Category | Findings | Value | Letter |
|---|---|---|---|
| Navigation & IA | F-015 | 3.5 | A- |
| Screen anatomy | F-001 (high), F-002 | 2.5 | C+ |
| Typography | F-003, F-004, F-005 | 2.5 | C+ |
| Color & theming | F-006, F-007, F-008 | 2.5 | C+ |
| Surfaces & grouping | F-009, F-010 (F-017 polish) | 3.0 | B |
| States | none | 4.0 | A |
| Interaction & motion | F-011, F-012 | 3.0 | B |
| Forms & input | F-013 | 3.5 | A- |
| Performance signals | (F-018 polish) | 4.0 | A |
| Copy & content | F-014 (F-016 polish) | 3.5 | A- |
| **Design Score** | mean 3.20 | **B** (capped) | |
| **AI Slop Score** | tell-mapped only: F-008, F-009, F-010, F-013 | 3.80 | **A** |

### Recommended fix order (modernization levers)

This is a recommendation only. Nothing has been applied.

1. **Type scale and spacing:** F-003, F-004, F-005.
2. **Colour onto semantic tokens:** F-006, F-007, F-008, with one Pip-orange accent.
3. **States:** already strong; keep them.
4. **Press feedback and motion:** F-011, F-012, F-013.
5. **Screen recomposition:** F-001, F-002, F-009, F-010, F-014.
6. **Navigation:** the proposals in section 3, last and only with your approval.

---

## 3. Navigation (`mobile-nav-plan`)

### Current Nav Read

```
NAV READ (current)
platforms: iPhone home-screen PWA first-class (Capacitor later), Android first-class, desktop web best-effort
tabs (3): Trip · Closet · Past trips          (floating pill bar, Pip peeks over it)
Trip (tab root)
  header: Settings (bottom sheet) · trip switcher (sheet: trips + "New trip") · + New trip (sheet form)
  pass: Share (system share) · Edit trip (sheet form) · Heading out (full-screen overlay, X)
  row tap → options menu (popover) · ring → pack · swipe → pack/skip
  phases: pack → away → review → done   (in-place state; no separate screen)
Closet (tab root)   day packs (horizontal), groups (inline expand)
Past trips (tab root)   trip cards
onboarding: 7 in-page steps (welcome, where, when, type, who, review, list preview)
deep links: none (no URLs; one history.pushState counter)
android back: closes the top sheet or overlay first ✓
max taps to any core screen: 1 (pack an item), 1 (Heading out), 1 (new trip)
```

### What works (keep it)

- **Three tabs from real destinations.** There's no Profile or Settings tab, and no FAB (tells #24 and #25 avoided).
- **Heading out is a full-screen modal with a visible X.** That's correct for an immersive, last-minute checklist (decision tree step 5).
- **The item options menu is a lightweight sheet.** The list stays visible behind it (step 4).
- **Back closes the top layer first.** That's the right Android behaviour.

### Recommendations

None of these change tab order, tab names or route names. All of them need your approval before any code changes.

| # | Recommendation | Why (decision-tree step / rule) |
|---|---|---|
| N1 | **Make the trip phase visible.** Show a small phase stepper (Packing → Heading out → Away → Review) on the Trip root, so "Review" is something you can find, not a state you stumble into. | Every core job should be reachable in ≤ 2 taps and *findable*; at the moment review only appears when the phase flips. |
| N2 | **One "New trip" entry point.** Keep it inside the trip switcher sheet and drop the header `+`, so the header holds two controls: Settings and the trip title. | Two entry points for the same create action, and three header controls on a phone. |
| N3 | **Settings becomes a page sheet** with grouped sections, rather than a bottom sheet. | Step 4: a sheet must be under one screen of content with no sections. Settings has 9 groups. |
| N4 | **Use one create flow.** The first trip uses the 7-step onboarding; later trips use a single-form sheet. Either reuse the friendlier steps (with a "quick form" shortcut) or say why they differ. | Two mental models for the same task. |
| N5 | **Add hash routes** (`#/trip/:id`, `#/trip/:id/out`, `#/closet`, `#/history`). | "Remind me the night before" needs a deep-link target once it becomes a real notification in the Capacitor build; a relaunch also restores the tab. |
| N6 | **Dock the tab bar** to the safe area, and keep Pip's peek as the signature. | Fixes F-002; HIG says a tab bar should stay visible and not hide content. |

### Proposed Nav Read

```
NAV READ (proposed)
platforms: iPhone first-class, Android first-class, desktop web best-effort
tabs (3): Trip · Closet · Past trips          (unchanged order and names; docked bar)
Trip (tab root, phase-aware hero: Packing → Heading out → Away → Review)
  header: trip title button → sheet (trips + New trip) · Settings → page sheet
  row tap → pack · long-press / ⋯ → options sheet · swipe → pack / skip
  Heading out → full-screen modal (X)     Review → full-screen modal when the trip ends (X)
Closet (tab root) → day pack → push detail
Past trips (tab root) → trip → push summary
new trip → onboarding steps (shared with first run) with a "quick form" option
deep links: #/trip/:id · #/trip/:id/out · #/closet · #/history
android back: default pop; onboarding steps step back; dirty trip form confirms discard
max taps to any core screen: 1 (pack) · 1 (Heading out) · 2 (new trip)
```

**Diff against the never-change-silently list:** no tab order, tab name or route-name changes. Hash routes are additive, and there are no existing deep links to break.

---

## 4. Apple Human Interface Guidelines (HIG Doctor)

### CLI scan

`npx hig-doctor . --json` reported 78 concerns. After triage:

| Rule | Count | Verdict |
|---|---|---|
| `web/svg-without-a11y` | 71 | **False positive** (67): every icon SVG sits inside an `aria-hidden="true"` wrapper. The 4 swipe-action icons (line 3055) are decorative backgrounds. |
| `web/auto-focus` | 3 | **Dismissed**: deliberate focus on sheet headings so VoiceOver announces the sheet. |
| `web/ambiguous-link-text` | 1 | **False positive**: it's a checkbox label, not a link. |
| `web/empty-button` | 1 | **False positive**: the colour swatches have `aria-label`. |
| `web/autoplay-media` | 1 | **Real, minor**: the welcome video autoplays, but not under Reduce Motion. Make sure it's muted and decorative. |
| `web/video-without-track` | 1 | **Real, minor**: add `aria-hidden` (decorative, no speech), or captions if it ever gets audio. |

The CLI also logged 791 positive detections, including labels, `lang`, reduced-motion support and semantic buttons.

### Guideline review

| HIG area | Status | Notes |
|---|---|---|
| Touch targets (44 × 44 pt) | ⚠️ | Share, Edit, Heading out and the steppers are under 44 pt (F-013). |
| Dynamic Type | ⚠️ | Sizes are in rem, which is good, but an installed iOS web app doesn't follow the system text-size setting unless the root uses `font: -apple-system-body`. At 130% the pass breaks (F-005). |
| Color and branding | ⚠️ | The HIG asks for one consistent tint. Here the accent changes with trip type, and buttons change colour between steps (F-006, F-007). |
| Dark mode | ✓ | Semantic `light-dark()` tokens throughout. |
| Motion | ✓ | Reduce Motion is honoured everywhere, including the video and Pip's idle loop. |
| Tab bars | ⚠️ | Used for navigation, not actions ✓. The floating bar covers content (F-002). |
| Onboarding ("brief, enjoyable") | ⚠️ | 7 steps; the ZIP plans 4. Review and list preview could merge into one "Here's your list" screen. |
| Layout and safe areas | ✓ | Insets are used on all four edges. |
| Writing | ✓ | The voice is warm, short and specific. Pip's lines are a highlight. |

---

## 5. What this means for the redesign

These are the shared goals every one of the five directions is built to answer:

1. **Pip leads.** He's the hero of the home screen, and his cheeks are the progress meter you can read at a glance.
2. **One warm accent from the ZIP.** Goldenrod orange (#FDB45A family) as the primary; trip type becomes a secondary tag.
3. **Items above the fold.** The next things to pack are visible without scrolling.
4. **Tap the row to pack.** A big target for the common action, with undo, and options behind long-press or ⋯.
5. **ZIP onboarding copy and rhythm.** "Hi, I'm Pip! Your packing pal." → "Where are we off to?" → "When do we leave for Orlando?" → "What kind of trip?" → who's going → your list.
6. **Docked navigation and 44 pt targets.**
7. **One type system across all five directions** (your decision, 18 Dec): **Nunito** for headlines and **Nunito Sans** for body copy, both loaded from Google Fonts. Nunito matches the ZIP onboarding, which resolves F-003. The directions differ through layout, colour, components, and weight, size and case within the Nunito family, not through typeface.
