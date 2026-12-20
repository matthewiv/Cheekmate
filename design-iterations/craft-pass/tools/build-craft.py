#!/usr/bin/env python3
"""Build the craft-pass CSS layer into design-iterations/integration/skin.css (between markers), then rebuild burrow.css separately:
     python3 design-iterations/craft-pass/tools/build-craft.py && bash design-iterations/integration/tools/build-burrow.sh
Source syntax (same family as arena-trip/tools/make_variations.py):
  @@ X { }      -> html body[data-view=trip] #app .dr-v-d.dr-craft X { }      ("@@ {" targets the board itself)
  @dark X { }   -> the same rule under html[data-theme=dark] and under prefers-color-scheme: dark (unless light is forced)
  tex(name)     -> procedural feTurbulence texture tile (placeholder until the Higgsfield material tiles exist)
  dovetail(L|R) -> small SVG of the dovetail joint where a drawer-box side meets the front
"""
import pathlib, re, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parents[3]
SRC = ROOT / 'design-iterations/craft-pass/dresser-craft.src.css'
SKIN = ROOT / 'design-iterations/integration/skin.css'
BEGIN, END = '/* >>> craft-pass dresser layer (generated: edit design-iterations/craft-pass/dresser-craft.src.css) >>> */', '/* <<< craft-pass dresser layer <<< */'
PRE = 'html body[data-view=trip] #app .dr-v-d.dr-craft'
PRE_D = 'html[data-theme=dark] body[data-view=trip] #app .dr-v-d.dr-craft'
PRE_D2 = 'html:not([data-theme=light]) body[data-view=trip] #app .dr-v-d.dr-craft'

def tex(w, h, freq, octv, seed, rgb, k, c):
    r, g, b = rgb
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}'><filter id='f' x='0' y='0' width='100%' height='100%'>"
            f"<feTurbulence type='fractalNoise' baseFrequency='{freq}' numOctaves='{octv}' seed='{seed}' stitchTiles='stitch'/>"
            f"<feColorMatrix values='0 0 0 0 {r}  0 0 0 0 {g}  0 0 0 0 {b}  {k} 0 0 0 {c}'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>")
TEX = {
  'grainV':      tex(200, 360, '0.20 0.006', 5, 21, (0.28, 0.15, 0.05), -0.62, 0.34),    # case sides: vertical grain, painted over
  'grainVDk':    tex(200, 360, '0.20 0.006', 5, 21, (0.05, 0.02, 0.0), -0.55, 0.36),
  'grainVPale':  tex(200, 360, '0.30 0.012', 4, 31, (0.45, 0.28, 0.08), -0.42, 0.24),   # drawer-box sides: natural wood, unpainted
  'grainVPaleDk':tex(200, 360, '0.30 0.012', 4, 31, (0.0, 0.0, 0.0), -0.30, 0.17),
  'oakH':        tex(360, 200, '0.006 0.20', 5, 11, (0.28, 0.15, 0.05), -0.62, 0.34),   # oak: long grain along rails, top, moulding
  'oakH2':       tex(430, 240, '0.005 0.14', 4, 23, (0.40, 0.24, 0.09), -0.46, 0.26),
  'oakHDk':      tex(360, 200, '0.006 0.20', 5, 11, (0.05, 0.02, 0.0), -0.55, 0.36),
  'oakH2Dk':     tex(430, 240, '0.005 0.14', 4, 23, (0.16, 0.09, 0.03), -0.40, 0.26),
  'frontGrainDk':tex(300, 160, '0.005 0.42', 3, 7, (0.0, 0.0, 0.0), -0.20, 0.12),
  'frontGrain':  tex(300, 160, '0.005 0.42', 3, 7, (0.45, 0.30, 0.12), -0.20, 0.10),    # grain ghosting through the painted fronts
  'paper':       tex(240, 240, '0.75', 2, 8, (0.35, 0.24, 0.10), -0.40, 0.21),          # liner fibre (fine, no blotches)
  'paperDk':     tex(240, 240, '0.75', 2, 8, (0.0, 0.0, 0.0), -0.30, 0.16),
}
def dovetail(side):
    # three tails on the end of the side board, seen from above: lines only, so it reads as a joint, not a pattern
    pts = [(4, 3, 9), (11, 3, 16), (18, 3, 23)]
    paths = ''.join(f"<path d='M0 {a} L7 {a-1.6} M0 {c} L7 {c+1.6} M7 {a-1.6} L7 {c+1.6}' />" for a, _, c in pts)
    tr = " transform='translate(7 0) scale(-1 1)'" if side == 'R' else ''
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='7' height='26'><g{tr} fill='none' stroke='rgb(70,42,10)' stroke-opacity='.42' stroke-width='.8'>{paths}</g></svg>")
def url(svg):
    return 'url("data:image/svg+xml,' + urllib.parse.quote(svg, safe="/:=' ").replace("'", '%27').replace(' ', '%20') + '")'

def expand(text):
    out = []
    for line in text.split('\n'):
        if line.startswith('@dark '):
            sel, body = line[6:].split('{', 1)
            sels = [s.strip() for s in sel.split(',')]
            a = ','.join((PRE_D + ' ' + s).strip() for s in sels)
            b = ','.join((PRE_D2 + ' ' + s).strip() for s in sels)
            out.append(f'{a} {{{body}\n@media (prefers-color-scheme: dark) {{ {b} {{{body} }}')
        else:
            out.append(line)
    t = '\n'.join(out)
    t = re.sub(r'@@ ?(?=\{)', PRE + ' ', t)
    t = t.replace('@@ ', PRE + ' ')
    t = re.sub(r'tex\((\w+)\)', lambda m: url(TEX[m.group(1)]), t)
    t = re.sub(r'dovetail\((L|R)\)', lambda m: url(dovetail(m.group(1))), t)
    return t

css = expand(SRC.read_text())
skin = SKIN.read_text()
block = f'{BEGIN}\n{css.rstrip()}\n{END}\n'
if BEGIN in skin:
    skin = re.sub(re.escape(BEGIN) + r'.*?' + re.escape(END) + r'\n?', lambda m: block, skin, flags=re.S)
else:
    skin = skin.rstrip('\n') + '\n' + block
SKIN.write_text(skin)
print('craft layer:', len(css), 'bytes')
