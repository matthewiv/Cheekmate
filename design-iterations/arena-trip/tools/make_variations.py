#!/usr/bin/env python3
"""Generate the three art-direction variations from hybrid-base/ plus each variation's variant.src.css.
   concept.js = `const DR_VARIANT=...` + hybrid-base/concept.base.js ; concept.css = expanded base + expanded variant.
   Usage: python3 tools/make_variations.py   (then tools/build.py var-a-handcrafted var-b-illustrated var-c-modern)"""
import pathlib
ARENA = pathlib.Path(__file__).resolve().parents[1]
PRE = 'html body[data-view=trip] #app '
VARS = {'var-a-handcrafted': ('a', 'Variation A: Handcrafted Furniture'), 'var-b-illustrated': ('b', 'Variation B: Premium Illustrated'), 'var-c-modern': ('c', 'Variation C: Modern Tactile'),
        'final-handcrafted-hybrid': ('d', 'Final hybrid: Handcrafted Dresser and Pinboard')}
import re, urllib.parse
def tex(w, h, freq, octv, seed, rgb, k, c):
    r, g, b = rgb
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}'><filter id='f' x='0' y='0' width='100%' height='100%'>"
            f"<feTurbulence type='fractalNoise' baseFrequency='{freq}' numOctaves='{octv}' seed='{seed}' stitchTiles='stitch'/>"
            f"<feColorMatrix values='0 0 0 0 {r}  0 0 0 0 {g}  0 0 0 0 {b}  {k} 0 0 0 {c}'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>")
# name -> svg. Streaks use the red channel of fractal noise as an alpha mask (dark where k<0, light where k>0).
TEX = {
  'grainH':   tex(360, 200, '0.008 0.26', 4, 11, (0.0, 0.10, 0.12), -0.5, 0.28),   # dark horizontal wood streaks
  'grainHi':  tex(430, 240, '0.007 0.22', 4, 4, (1.0, 0.95, 0.80), 0.7, -0.32),    # warm light horizontal streaks
  'grainV':   tex(200, 360, '0.26 0.008', 4, 21, (0.0, 0.10, 0.12), -0.5, 0.28),   # dark vertical streaks
  'grainFine':tex(300, 160, '0.004 0.9', 2, 3, (0.0, 0.10, 0.12), -0.9, 0.50),      # very fine, minimal grain
  'paper':    tex(240, 240, '0.75', 2, 8, (0.35, 0.24, 0.10), -0.55, 0.29),         # fibre specks on cream paper
  'paperSoft':tex(300, 300, '0.018', 2, 5, (0.55, 0.40, 0.20), -0.9, 0.46),         # large soft paper mottling
  'paint':    tex(260, 260, '0.012', 2, 9, (1.0, 1.0, 1.0), 0.9, -0.42),            # painted-surface light patches
  'paintD':   tex(300, 300, '0.010', 2, 14, (0.0, 0.08, 0.10), -0.9, 0.46),         # painted-surface dark patches
  'grainSoft': tex(360, 200, '0.008 0.26', 4, 11, (0.0, 0.10, 0.12), -0.22, 0.13),  # reduced-intensity dark grain (light mode)
  'grainSoftHi': tex(430, 240, '0.007 0.22', 4, 4, (1.0, 0.95, 0.80), 0.30, -0.12), # reduced-intensity warm grain (light mode)
  'grainDk':  tex(360, 200, '0.008 0.26', 4, 11, (0.0, 0.06, 0.08), -0.18, 0.10),   # barely-there grain for dark mode
  'paintSoft': tex(260, 260, '0.012', 2, 9, (1.0, 1.0, 1.0), 0.50, -0.23),          # matte painted-surface light mottling
  'paintSoftD': tex(300, 300, '0.010', 2, 14, (0.0, 0.08, 0.10), -0.50, 0.26),      # matte painted-surface dark mottling
  'feltSoft': tex(180, 180, '0.9', 2, 2, (1.0, 1.0, 1.0), 0.50, -0.22),             # felt fuzz, light
  'feltSoftD': tex(180, 180, '0.9', 3, 6, (0.0, 0.07, 0.09), -0.60, 0.30),          # felt fuzz, dark
  'felt':     tex(180, 180, '0.9', 2, 2, (1.0, 1.0, 1.0), 0.9, -0.42),              # fine felt / fabric fuzz (light)
  'feltD':    tex(180, 180, '0.9', 3, 6, (0.0, 0.07, 0.09), -0.9, 0.42),            # fine felt / fabric fuzz (dark)
}
def texurl(m):
    return 'url("data:image/svg+xml,' + urllib.parse.quote(TEX[m.group(1)], safe="/:=' ") .replace("'", "%27").replace(' ', '%20') + '")'
PRE_D = 'html[data-theme=dark] body[data-view=trip] #app '
PRE_D2 = 'html:not([data-theme=light]) body[data-view=trip] #app '
def dark_rules(text):
    out = []
    for line in text.split('\n'):
        if line.startswith('@dark '):
            sel, body = line[6:].split('{', 1)
            a = ','.join(PRE_D + x.strip() for x in sel.split(','))
            b = ','.join(PRE_D2 + x.strip() for x in sel.split(','))
            out.append(f'{a} {{{body}\n@media (prefers-color-scheme: dark) {{ {b} {{{body} }}')
        else: out.append(line)
    return '\n'.join(out)
expand = lambda s: re.sub(r'tex\((\w+)\)', texurl, dark_rules(s).replace('@@ ', PRE))
_old_expand = lambda s: re.sub(r'tex\((\w+)\)', texurl, s.replace('@@ ', PRE))
base_js = (ARENA / 'hybrid-base/concept.base.js').read_text()
base_css = expand((ARENA / 'hybrid-base/base.src.css').read_text())
for d, (v, title) in VARS.items():
    f = ARENA / d; f.mkdir(exist_ok=True)
    if (f / 'FROZEN.md').exists(): print('frozen, skipped', d); continue
    (f / 'concept.js').write_text(f"const DR_VARIANT = '{v}';\n" + base_js)
    var = f / 'variant.src.css'
    (f / 'concept.css').write_text(base_css + '\n' + (expand(var.read_text()) if var.exists() else ''))
    (f / 'TITLE').write_text(title + '\n')
    print('wrote', d)
