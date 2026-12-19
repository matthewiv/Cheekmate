# Arena III: stopped early, what was recovered

The tournament was stopped on request after usage ran higher than planned. No agent is running and nothing
resumes by itself. The tournament state is kept in `recovered/state/` (`arena.json`: 16 competitors dealt,
round 1 never started). Pinboard (`../benchmark-pinboard/`), the approved app and all production files are unchanged.

## What actually ran
- Spawn wave 1 launched 10 of the 16 competitors. Wave 2 (a011 to a016) was never launched.
- 0 matches were judged and 0 competitors eliminated. There is no tournament winner and no scores from the skill's judges.
- Output per competitor:
  - **Complete design documents (3):** a001 Pip's Duffel, a003 Tucked In, a010 Holdall (`docs/`).
  - **Partial, with code:** a008 The Run (CSS, JS, working prototype page, 12 screenshots) and a005 The Dresser
    (concept JS and a page that references a stylesheet that was never written, so it renders unstyled).
  - **Notes only:** a009 Pip's Cabinet (a draft and a self-critique), a007 (a contrast-check script, no concept).
  - **Nothing:** a002, a004 and a006.
- Eight of the ten hit the 5-hour usage limit; a006 and a009 were stopped by the user.

## Layout
- `docs/` the three finished concept documents.
- `the-run-a008/` The Run, runnable at `the-run-a008/?demo=half` (add `&theme=dark`) from a local server; screenshots in `shots/`.
- `the-dresser-a005/` The Dresser (unfinished: no CSS).
- `notes/` a009 draft and critique, a007 script.
- `state/` the task given to every competitor, the rubric and `arena.json`.

The scores in the summary message are one reviewer's estimates, not Arena judge scores.
