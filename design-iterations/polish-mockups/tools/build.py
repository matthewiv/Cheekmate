#!/usr/bin/env python3
"""Polish mockups: one app copy per item, generated from the production index.html (read only).
app.html?pm=NN turns on item NN's stylesheet (items/NN-*.css), scoped to html.pm-NN; pm=none is the current app.
Usage: python3 design-iterations/polish-mockups/tools/build.py
"""
import pathlib, re
ROOT = pathlib.Path(__file__).resolve().parents[3]
PM = ROOT / 'design-iterations' / 'polish-mockups'
h = (ROOT / 'index.html').read_text()
h = re.sub(r'<script>/\* >>> wheel navigation >>> \*/.*?/\* <<< wheel navigation <<< \*/</script>\n?', '', h, flags=re.S)
def sub(old, new):
    global h
    assert h.count(old) == 1, old[:60]
    h = h.replace(old, new)
sub('<head>', '<head>\n<base href="../../">\n<script src="design-iterations/arena-trip/shared/arena.js" data-concept="polish"></script>')
sub("if('serviceWorker' in navigator&&", "if(false&&")
ids = sorted(p.stem for p in (PM / 'items').glob('*.css'))
links = '\n'.join(f'<link rel="stylesheet" href="design-iterations/polish-mockups/items/{i}.css">' for i in ids)
sub('<link rel="stylesheet" href="burrow.css">', '<link rel="stylesheet" href="burrow.css">\n' + links)
sub('</body>', '<script>(()=>{const m=/[?&]pm=([\\w-]+)/.exec(location.search);if(m&&m[1]!=="none")document.documentElement.classList.add("pm-"+m[1].slice(0,2));})();</script>\n</body>')
(PM / 'app.html').write_text(h)
print('built app.html with', len(ids), 'items')
