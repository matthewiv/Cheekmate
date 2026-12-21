#!/usr/bin/env python3
"""Final Closet (Concept B, Open collection, on the approved icon-tab navigation): generate the preview page app/index.html from the production index.html (read only, never written).

The generated page:
  * uses <base href="../../../"> so the real media, fonts, burrow.css, wheel navigation and dialogs are used,
  * loads arena-trip/shared/arena.js first (namespaced storage, so the real app's data is never touched, plus the demo family),
  * then shared/seed.js (Closet scenarios: ?inv=default|large|fresh),
  * loads shared/inventory.css after burrow.css, and shared/illus.js + shared/inventory.js before the app script,
  * wraps the app's own closetHTML() with INV.wrap() and opens on the Closet tab (the other tabs still work),
  * registers no service worker.
The app's own item actions (Pack last, One per night, Rename, Delete, Bought, Add) and the day-pack editor (#pkd) are reused as they are.
Usage: python3 design-iterations/closet-final/tools/build.py
"""
import pathlib, re, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parents[3]
D = ROOT / 'design-iterations' / 'closet-final'
SRC = (ROOT / 'index.html').read_text()
HOOK = ("if(window.INV){closetHTML=INV.wrap(closetHTML,{esc,packs,put,render,toast,kitSelect,KITS,TYPES,isPersonal,uid,iconFor,KMS,openPk,setTheme,"
        "getS:()=>S,getOpen:()=>openId,setOpen:v=>{openId=v},getRen:()=>renId});}"
        "if(location.hash!=='#trip')view='closet';\n")

def tex(w, h, freq, octv, seed, rgb, k, c):
    r, g, b = rgb
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}'><filter id='f' x='0' y='0' width='100%' height='100%'>"
            f"<feTurbulence type='fractalNoise' baseFrequency='{freq}' numOctaves='{octv}' seed='{seed}' stitchTiles='stitch'/>"
            f"<feColorMatrix values='0 0 0 0 {r}  0 0 0 0 {g}  0 0 0 0 {b}  {k} 0 0 0 {c}'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>")
TEX = {  # the same oak grain placeholders as the craft pass (arena-closet/tools/build.py); final textures come from Higgsfield
  'oakH':  tex(360, 200, '0.006 0.20', 5, 11, (0.28, 0.15, 0.05), -0.62, 0.34),
  'oakH2': tex(430, 240, '0.005 0.14', 4, 23, (0.40, 0.24, 0.09), -0.46, 0.26),
}
def url(svg):
    return 'url("data:image/svg+xml,' + urllib.parse.quote(svg, safe="/:=' ").replace("'", '%27').replace(' ', '%20') + '")'
css = (D / 'shared/inventory.src.css').read_text()
(D / 'shared/inventory.css').write_text('/* GENERATED from inventory.src.css by tools/build.py. Do not edit. */\n' + re.sub(r'tex\((\w+)\)', lambda m: url(TEX[m.group(1)]), css))

import hashlib
VER = hashlib.sha1(b''.join((D / 'shared' / f).read_bytes() for f in ('illus.js', 'illus.css', 'inventory.js', 'inventory.css', 'seed.js'))).hexdigest()[:8]   # cache-busting query so a stale copy is never served

def build(v='app'):
    h = SRC
    def sub(old, new):
        nonlocal h
        assert h.count(old) == 1, (v, old[:60], h.count(old))
        h = h.replace(old, new)
    sub('<html lang="en" data-type="flight">', '<html lang="en" data-type="flight" class="inv-on">')
    sub('<head>', '<head>\n<base href="../../../">\n'
        f'<script src="design-iterations/arena-trip/shared/arena.js" data-concept="closet-final"></script>\n'
        '<script src="design-iterations/closet-final/shared/seed.js?v={VER}"></script>')
    sub('<link rel="stylesheet" href="burrow.css">',
        '<link rel="stylesheet" href="burrow.css">\n<link rel="stylesheet" href="design-iterations/closet-final/shared/inventory.css?v={VER}">')
    sub('<script>\nif(/iPhone|iPad|iPod/', '<script src="design-iterations/closet-final/shared/illus.js?v={VER}"></script>\n'
        '<script src="design-iterations/closet-final/shared/inventory.js?v={VER}"></script>\n<script>\nif(/iPhone|iPad|iPod/')
    sub("if('serviceWorker' in navigator&&", "if(false&&")
    sub('\nrender();boot();\n', '\n' + HOOK + 'render();boot();\n')
    h = h.replace('<title>', '<title>Closet final · Open collection · ', 1)
    h = h.replace('{VER}', VER)
    (D / v).mkdir(exist_ok=True)
    (D / v / 'index.html').write_text(h)
    print('built', v)

build()

import re as _re
_l = D / 'live.html'; _l.write_text(_re.sub(r'(id="bld">)[0-9a-f]{8}', r'\g<1>' + VER, _l.read_text()))
