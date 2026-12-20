#!/usr/bin/env python3
"""Closet concepts: generate each concept page from the production index.html (read only, never written).

Each concept is design-iterations/arena-closet/<id>/ with concept.src.css (tex() placeholders expanded here into concept.css),
concept.js and TITLE. The generated index.html:
  * uses <base href="../../../"> so the real media, fonts, burrow.css and the approved dresser are used,
  * loads arena-trip/shared/arena.js first: namespaced storage (never touches the real app's data) and the demo family,
  * loads shared/closet-base.css + the concept CSS after burrow.css, and shared/closet-base.js + concept.js before the app,
  * wraps the app's own closetHTML() and opens on the Closet tab (the other tabs still work),
  * registers no service worker.
Usage: python3 design-iterations/arena-closet/tools/build.py [id ...]
"""
import pathlib, re, sys, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parents[3]
AC = ROOT / 'design-iterations' / 'arena-closet'
SRC = (ROOT / 'index.html').read_text()
try:
    import importlib.util as _u
    _s = _u.spec_from_file_location('mcbuild', ROOT / 'design-iterations/menu-craft/tools/build.py'); MC = _u.module_from_spec(_s); _s.loader.exec_module(MC)
except FileNotFoundError:
    MC = None

def tex(w, h, freq, octv, seed, rgb, k, c):
    r, g, b = rgb
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}'><filter id='f' x='0' y='0' width='100%' height='100%'>"
            f"<feTurbulence type='fractalNoise' baseFrequency='{freq}' numOctaves='{octv}' seed='{seed}' stitchTiles='stitch'/>"
            f"<feColorMatrix values='0 0 0 0 {r}  0 0 0 0 {g}  0 0 0 0 {b}  {k} 0 0 0 {c}'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>")
TEX = {
  'grainH':  tex(360, 200, '0.008 0.26', 4, 11, (0.0, 0.10, 0.12), -0.24, 0.14),
  'grainV':  tex(200, 360, '0.24 0.007', 4, 21, (0.0, 0.10, 0.12), -0.30, 0.17),
  'grainPale': tex(360, 200, '0.012 0.30', 4, 31, (0.45, 0.28, 0.08), -0.40, 0.23),
  'oakH':    tex(360, 200, '0.006 0.20', 5, 11, (0.28, 0.15, 0.05), -0.62, 0.34),
  'oakH2':   tex(430, 240, '0.005 0.14', 4, 23, (0.40, 0.24, 0.09), -0.46, 0.26),
  'paper':   tex(240, 240, '0.75', 2, 8, (0.35, 0.24, 0.10), -0.40, 0.21),
  'canvas':  tex(160, 160, '0.55 0.9', 2, 5, (0.25, 0.18, 0.08), -0.55, 0.30),
  'kraft':   tex(240, 240, '0.6', 3, 17, (0.30, 0.18, 0.05), -0.50, 0.27),
  'felt':    tex(180, 180, '0.9', 2, 2, (1.0, 1.0, 1.0), 0.45, -0.20),
  'cushion': tex(220, 220, '0.04', 2, 9, (1.0, 1.0, 1.0), 0.40, -0.18),
}
def url(svg):
    return 'url("data:image/svg+xml,' + urllib.parse.quote(svg, safe="/:=' ").replace("'", '%27').replace(' ', '%20') + '")'
def expand(css):
    # '@@' is the specificity prefix that beats the app's own Closet styles; '@@.cl-x' targets a concept root
    css = css.replace('@@', 'html body[data-view=closet] #app .clz')
    return re.sub(r'tex\((\w+)\)', lambda m: url(TEX[m.group(1)]), css)

HOOK = ("if(window.CLOSET_CONCEPT){closetHTML=CLOSET_CONCEPT(closetHTML,{esc,packs,isOpen,put,getS:()=>S});}"
        "if(location.hash!=='#trip')view='closet';\n")

def build(cid):
    d = AC / cid
    rel = f'design-iterations/arena-closet/{cid}'
    for f in ('concept.src.css',):
        if (d / f).exists(): (d / 'concept.css').write_text(expand((d / f).read_text()))
    (AC / 'shared/closet-base.css').write_text(expand((AC / 'shared/closet-base.src.css').read_text()))
    h = SRC
    def sub(old, new):
        nonlocal h
        assert h.count(old) == 1, (cid, old[:60], h.count(old))
        h = h.replace(old, new)
    sub('<head>', '<head>\n<base href="../../../">\n'
        f'<script src="design-iterations/arena-trip/shared/arena.js" data-concept="closet-{cid}"></script>')
    sub('<link rel="stylesheet" href="burrow.css">',
        '<link rel="stylesheet" href="burrow.css">\n<link rel="stylesheet" href="design-iterations/arena-closet/shared/closet-base.css">\n'
        f'<link rel="stylesheet" href="{rel}/concept.css">')
    sub('<script>\nif(/iPhone|iPad|iPod/', '<script src="design-iterations/arena-closet/shared/closet-base.js"></script>\n'
        f'<script src="{rel}/concept.js"></script>\n<script>\nif(/iPhone|iPad|iPod/')
    sub("if('serviceWorker' in navigator&&", "if(false&&")
    if MC is not None:   # the menu craft layer, when present, so the concepts' sheets match
        h = MC.inject(h, MC.one)
    sub('\nrender();boot();\n', '\n' + HOOK + 'render();boot();\n')
    title = (d / 'TITLE').read_text().strip() if (d / 'TITLE').exists() else cid
    h = h.replace('<title>', f'<title>Closet concept {cid} · ', 1)
    (d / 'index.html').write_text(h)
    print('built', cid, '-', title)

ids = sys.argv[1:] or sorted(p.name for p in AC.iterdir() if (p / 'concept.js').exists())
for i in ids: build(i)
