#!/usr/bin/env python3
"""Menu craft layer: build menu-craft.css from menu-craft.src.css, and a preview page from the production index.html.

The layer is reversible: everything is scoped by the `mc` class on <html> (set by menu-craft.js), and production is
never written. `@m` expands to `html.mc body`, which outranks skin.css's `html body #id ...` rules. tex(name) and
motif() expand to data-URI SVG tiles (procedural placeholders until Higgsfield art exists).

Outputs
  design-iterations/menu-craft/menu-craft.css
  design-iterations/menu-craft/app/index.html   production + the layer, demo family via arena.js (?demo=half&theme=light)
The Closet concepts pick the layer up too (design-iterations/arena-closet/tools/build.py includes it when present).
Usage: python3 design-iterations/menu-craft/tools/build.py
"""
import pathlib, re, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parents[3]
MC = ROOT / 'design-iterations' / 'menu-craft'

def tex(w, h, freq, octv, seed, rgb, k, c):
    r, g, b = rgb
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}'><filter id='f' x='0' y='0' width='100%' height='100%'>"
            f"<feTurbulence type='fractalNoise' baseFrequency='{freq}' numOctaves='{octv}' seed='{seed}' stitchTiles='stitch'/>"
            f"<feColorMatrix values='0 0 0 0 {r}  0 0 0 0 {g}  0 0 0 0 {b}  {k} 0 0 0 {c}'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>")

def motif(alpha):
    # Pipsqueak's own motifs, drawn here: a sunflower seed, a paw print, a luggage tag. White at low alpha, 132px tile.
    seed = ("<g transform='translate({x} {y}) rotate({r})'><path d='M0-9C5-9 7-3 7 2S4 9 0 9-7 7-7 2-5-9 0-9Z'/></g>")
    paw = ("<g transform='translate({x} {y}) rotate({r})'><ellipse cx='0' cy='3' rx='5.5' ry='4.5'/><circle cx='-6' cy='-3' r='2.2'/>"
           "<circle cx='-2.2' cy='-6.5' r='2.2'/><circle cx='2.2' cy='-6.5' r='2.2'/><circle cx='6' cy='-3' r='2.2'/></g>")
    tag = ("<g transform='translate({x} {y}) rotate({r})'><path fill-rule='evenodd' d='M-8-5H4L9 0 4 5H-8Z M3-1.6a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 1 0 0-3.2Z'/></g>")
    parts = [seed.format(x=22, y=24, r=-24), paw.format(x=86, y=30, r=14), tag.format(x=54, y=78, r=-12),
             seed.format(x=112, y=92, r=32), paw.format(x=18, y=110, r=-18), seed.format(x=70, y=124, r=70)]
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='132' height='132' fill='#fff' fill-opacity='{alpha}'>" + ''.join(parts) + "</svg>")

TEX = {
  'paper':   tex(240, 240, '0.75', 2, 8, (0.35, 0.24, 0.10), -0.40, 0.21),
  'paperDk': tex(240, 240, '0.75', 2, 8, (1.0, 1.0, 1.0), -0.42, 0.20),
  'grainH':  tex(360, 200, '0.008 0.26', 4, 11, (0.0, 0.10, 0.12), -0.24, 0.14),
  'canvas':  tex(160, 160, '0.55 0.9', 2, 5, (0.25, 0.18, 0.08), -0.55, 0.30),
}
def url(svg):
    return 'url("data:image/svg+xml,' + urllib.parse.quote(svg, safe="/:=' ").replace("'", '%27').replace(' ', '%20') + '")'

def expand(css):
    css = css.replace('@m', 'html.mc body')
    css = re.sub(r'motif\(([\d.]+)\)', lambda m: url(motif(m.group(1))), css)
    return re.sub(r'tex\((\w+)\)', lambda m: url(TEX[m.group(1)]), css)

LINKS = ('<link rel="stylesheet" href="design-iterations/menu-craft/menu-craft.css">',
         '<script src="design-iterations/menu-craft/menu-craft.js"></script>')
HOOK = "window.__FOLEY=FOLEY;"

def inject(h, sub):
    """Add the layer to a generated page (used here and by the Closet build)."""
    h = sub(h, '<link rel="stylesheet" href="burrow.css">', '<link rel="stylesheet" href="burrow.css">\n' + LINKS[0])
    h = sub(h, '<script>\nif(/iPhone|iPad|iPod/', LINKS[1] + '\n<script>\nif(/iPhone|iPad|iPod/')
    h = sub(h, '\nrender();boot();\n', '\n' + HOOK + '\nrender();boot();\n')
    return h

def one(h, old, new):
    assert h.count(old) == 1, (old[:60], h.count(old))
    return h.replace(old, new)

if __name__ == '__main__':
    (MC / 'menu-craft.css').write_text(expand((MC / 'menu-craft.src.css').read_text()))
    h = (ROOT / 'index.html').read_text()
    h = one(h, '<head>', '<head>\n<base href="../../../">\n'
            '<script src="design-iterations/arena-trip/shared/arena.js" data-concept="menu-craft"></script>')
    h = inject(h, one)
    h = one(h, "if('serviceWorker' in navigator&&", "if(false&&")
    h = h.replace('<title>', '<title>Menu craft preview · ', 1)
    (MC / 'app').mkdir(exist_ok=True)
    (MC / 'app' / 'index.html').write_text(h)
    print('menu-craft.css', len((MC / 'menu-craft.css').read_text()), 'bytes; app/index.html built')
