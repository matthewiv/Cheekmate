# Pinboard: frozen benchmark

The Arena II Pinboard prototype exactly as presented (commit ec85801, `ii-01-pinboard`), kept as the
benchmark for the third tournament. Everything this page needs from the Arena tooling is copied here
(`concept.css`, `concept.js`, its own `arena.js` harness and the generated `index.html`), so later changes
to `shared/` or `tools/` cannot change it. `tools/build.py` skips folders with a FROZEN.md unless named.

- Open: `design-iterations/arena-trip/benchmark-pinboard/` (add `?demo=half|zero|soon|empty|away|review|lastleft` and `&theme=dark`).
- Screenshots as presented: `shots/` in this folder.
- Recover from git: tag `checkpoint/pinboard-benchmark` (local) or commit ec85801.
