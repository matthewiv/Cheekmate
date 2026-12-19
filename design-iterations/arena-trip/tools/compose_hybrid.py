"""Hybrid deliverables. Usage: python3 tools/compose_hybrid.py <f2 dir: pinboard+dresser 2x> <hf dir: hybrid scenarios 2x> <h3 dir: hybrid states 2x>"""
import os, sys
from PIL import Image, ImageDraw, ImageFont
F2, HF, H3 = sys.argv[1:4]
OUT = os.path.join(os.path.dirname(__file__), '..', 'shots')
font = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
BG = (28, 32, 34)
def save(im, name, q=82): im.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=q, method=6)
def load(p): return Image.open(p).convert('RGB')
def board(cols, title, name):
    w, h = cols[0][1].size; pad = 24; top = 110
    out = Image.new('RGB', (pad + len(cols) * (w + pad), h + top + pad), BG); d = ImageDraw.Draw(out)
    d.text((pad, 22), title, font=font(40), fill='white')
    for k, (lab, im) in enumerate(cols):
        x = pad + k * (w + pad); out.paste(im, (x, top)); d.text((x, 70), lab, font=font(28), fill='white')
    save(out, name)
for m in ['light', 'dark']:
    pb, dr, hy = (lambda s: load(f'{F2}/benchmark-pinboard-half-{m}{s}.png'), lambda s: load(f'{F2}/final-the-dresser-half-{m}{s}.png'), lambda s: load(f'{HF}/hybrid-dresser-pinboard-half-{m}{s}.png'))
    for suf, tag, lab in [('', 'expanded', 'expanded cage'), ('-s260', 'compact', 'compact cage'), ('-s700', 'scrolled', 'scrolled into the drawers')]:
        board([('Pinboard (unchanged)', pb(suf)), ('Dresser (checkpoint)', dr(suf)), ('Dresser x Pinboard', hy(suf))], f'Pinboard / Dresser / Hybrid · {lab} · 390x844 · {m}', f'hybrid-compare-{tag}-{m}')
    st = [('Expanded cage', hy('')), ('Compact cage', hy('-s260')), ('All drawers closed', load(f'{H3}/closed-{m}.png')), ('Several drawers open', load(f'{H3}/mixed-{m}.png')),
          ('Packed drawer open', load(f'{H3}/mixed2-{m}.png')), ('Pack last (only pack-last left)', load(f'{HF}/hybrid-dresser-pinboard-lastleft-{m}-s700.png'))]
    for lab, im in st: save(im, f'hybrid-{m}-' + lab.split(' (')[0].lower().replace(' ', '-'))
    for r, (a, b) in enumerate([(0, 3), (3, 6)]):
        board(st[a:b], f'Dresser x Pinboard · states · {m}', f'hybrid-states-{r + 1}-{m}')
    for sc in ['away', 'review', 'zero']: save(load(f'{HF}/hybrid-dresser-pinboard-{sc}-{m}.png'), f'hybrid-{m}-{sc}')
