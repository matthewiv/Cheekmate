#!/usr/bin/env python3
"""Hamster-wheel navigation exploration: generate nav-wheel/app.html from the production index.html (read only, never written).

app.html?nw=a|b|c|d|e shows that concept; ?nw=base (or none) is the production navigation, untouched.
  * <base href="../../"> so the real media, fonts, burrow.css and app code are used,
  * arena-trip/shared/arena.js first: namespaced storage (never touches the real app's data) and the demo family (?demo=...),
  * shared/nav.css and the five concept stylesheets after burrow.css (each is scoped to html.nw-<id>, so only the chosen one applies),
  * shared/nav.js at the end of <body>, no service worker. The app's tab logic is not touched.
Usage: python3 design-iterations/nav-wheel/tools/build.py
"""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parents[3]
NW = ROOT / 'design-iterations' / 'nav-wheel'
IDS = ['a-rim', 'b-track', 'c-spoke', 'd-wheel', 'e-curve']
h = (ROOT / 'index.html').read_text()
# the production copy of concept D (integrated by tools/integrate.py) is removed here, so ?nw=base shows the previous bar and every concept starts clean
import re
h = re.sub(r'<script>/\* >>> wheel navigation >>> \*/.*?/\* <<< wheel navigation <<< \*/</script>\n?', '', h, flags=re.S)
def sub(old, new):
    global h
    assert h.count(old) == 1, (old[:60], h.count(old))
    h = h.replace(old, new)
sub('<head>', '<head>\n<base href="../../">\n<script src="design-iterations/arena-trip/shared/arena.js" data-concept="nav-wheel"></script>')
links = '\n'.join(f'<link rel="stylesheet" href="design-iterations/nav-wheel/{i}/concept.css">' for i in IDS)
sub('<link rel="stylesheet" href="burrow.css">', '<link rel="stylesheet" href="burrow.css">\n<link rel="stylesheet" href="design-iterations/nav-wheel/shared/nav.css">\n' + links)
sub("if('serviceWorker' in navigator&&", "if(false&&")
sub('</body>', '<script src="design-iterations/nav-wheel/shared/nav.js"></script>\n</body>')
h = h.replace('<title>', '<title>Wheel navigation · ', 1)
(NW / 'app.html').write_text(h)
print('built app.html')
