#!/usr/bin/env python3
"""Generate each Arena mockup's index.html from the production index.html.

Production files are only read, never written. Each mockup is
design-iterations/arena-trip/<id>/index.html plus that folder's concept.css / concept.js.
The generated page:
  * gets <base href="../../../"> so it uses the real media, fonts and burrow.css,
  * loads shared/arena.js first (namespaced storage + demo seed),
  * loads the concept's CSS after burrow.css and its JS before the app script,
  * registers no service worker,
  * calls ARENA.hook() inside the app's script block, right before the first render.
Usage: python3 design-iterations/arena-trip/tools/build.py [id ...]   (default: every concept folder)
"""
import pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
ARENA = ROOT / 'design-iterations' / 'arena-trip'
SRC = (ROOT / 'index.html').read_text()

HOOK = ("if(window.ARENA){const H=ARENA.hook({cur,people,esc,fmt,daysTo,addDays,put,getS:()=>S,tIcon,tOf,getPf:()=>pf,render,kGroups,sec,ic,code,pName});"
        "if(H.tripHTML)tripHTML=H.tripHTML(tripHTML);if(H.packHTML)packHTML=H.packHTML(packHTML);"
        "if(H.wxHTML)wxHTML=H.wxHTML(wxHTML);if(H.itemRow)itemRow=H.itemRow(itemRow)}\n")


def build(cid):
    d = ARENA / cid
    rel = f'design-iterations/arena-trip/{cid}'
    h = SRC
    def sub(old, new, count=1):
        nonlocal h
        assert h.count(old) == count, (cid, old[:60], h.count(old))
        h = h.replace(old, new)
    sub('<head>', '<head>\n<base href="../../../">\n'
        f'<script src="design-iterations/arena-trip/shared/arena.js" data-concept="{cid}"></script>')
    sub('<link rel="stylesheet" href="burrow.css">',
        f'<link rel="stylesheet" href="burrow.css">\n<link rel="stylesheet" href="{rel}/concept.css">')
    sub('<script>\nif(/iPhone|iPad|iPod/', f'<script src="{rel}/concept.js"></script>\n<script>\nif(/iPhone|iPad|iPod/')
    sub("if('serviceWorker' in navigator&&", "if(false&&")
    sub('\nrender();boot();\n', '\n' + HOOK + 'render();boot();\n')
    title = (d / 'TITLE').read_text().strip() if (d / 'TITLE').exists() else cid
    h = h.replace('<title>', f'<title>Arena {cid} · ', 1)
    (d / 'index.html').write_text(h)
    print('built', cid, '-', title)


ids = sys.argv[1:] or sorted(p.name for p in ARENA.iterdir() if (p / 'concept.js').exists() and not (p / 'FROZEN.md').exists())
for i in ids:
    build(i)
