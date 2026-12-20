#!/usr/bin/env python3
"""Integrate the approved wheel navigation (concept D) into production.

  * CSS: shared/nav.css + d-wheel/concept.css are written between the 'wheel navigation' markers at the end of
    design-iterations/integration/skin.css (then run build-burrow.sh). Still scoped to html.nw-d, so it applies only once the script runs.
  * JS: shared/nav.js, fixed to concept 'd' and run synchronously, is written between the 'wheel navigation' markers in index.html,
    right after the <nav id="tabs"> markup, so the new bar is in place before the first paint.
Reversible: delete both marked blocks (or re-run with --remove) and rebuild burrow.css.
Usage: python3 design-iterations/nav-wheel/tools/integrate.py [--remove]
"""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[3]
NW = ROOT / 'design-iterations/nav-wheel'
SKIN = ROOT / 'design-iterations/integration/skin.css'
APP = ROOT / 'index.html'
remove = '--remove' in sys.argv

def put(path, a, b, body, anchor):
    s = path.read_text()
    s = re.sub(re.escape(a) + r'.*?' + re.escape(b) + r'\n?', '', s, flags=re.S)
    if not remove:
        assert s.count(anchor) == 1, (path, anchor)
        s = s.replace(anchor, anchor + a + body + b + '\n')
    path.write_text(s)

strip1 = lambda t: t[t.index('*/') + 2:].lstrip('\n')   # drop the exploration header comment
css = ('/* Wheel navigation, concept D (approved). Generated from design-iterations/nav-wheel/ by tools/integrate.py: edit the sources there.\n'
       '   Tokens, the transparent fixed strip of three targets, icon states and reduced motion, then the wheel itself. Applies once the script sets html.nw.nw-d. */\n'
       + strip1((NW / 'shared/nav.css').read_text()) + (NW / 'd-wheel/concept.css').read_text())
put(SKIN, '/* >>> wheel navigation >>> */\n', '/* <<< wheel navigation <<< */', css, '/* <<< craft-pass dresser layer <<< */\n')

js = strip1((NW / 'shared/nav.js').read_text())
for old, new in [
    ("const q = new URLSearchParams(location.search);\n  const C = (q.get('nw') || (document.currentScript && document.currentScript.dataset.nw) || 'base').toLowerCase();", "const C = 'd';"),
    ("  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();", "  setup();"),
]:
    assert js.count(old) == 1, old[:50]
    js = js.replace(old, new)
js = ('/* Wheel navigation, concept D (approved). Generated from design-iterations/nav-wheel/shared/nav.js by tools/integrate.py: edit the source there.\n'
      '   Presentation only: swaps the tab icons for two-state icons, adds an aria-hidden decoration layer and writes geometry as CSS variables.\n'
      '   The app still owns #tabs, its buttons, data-view and aria-current. */\n' + js)
put(APP, '<script>/* >>> wheel navigation >>> */\n', '/* <<< wheel navigation <<< */</script>', js, '</nav>\n')
print('removed' if remove else 'integrated', 'wheel navigation D')
