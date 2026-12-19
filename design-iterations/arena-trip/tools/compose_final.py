"""Arena III follow-up deliverables. Usage: python3 tools/compose_final.py <capture_dir_2x>
Writes shots/final-*.webp: per-option shots and side-by-side comparisons of Pinboard / The Run / The Dresser."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
F2 = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'shots')
OPT = [('benchmark-pinboard', '1  Pinboard (unchanged)', 'pinboard'), ('final-the-run', '2  The Run (refined)', 'run'), ('final-the-dresser', '3  The Dresser (completed)', 'dresser')]
font = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
BG = (28, 32, 34)
def save(im, name, q=82): im.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=q, method=6)
for i, _, short in OPT:
    for mode in ['light', 'dark']:
        for suf, tag in [('', 'expanded'), ('-s260', 'compact'), ('-s700', 'scrolled')]:
            save(Image.open(f'{F2}/{i}-half-{mode}{suf}.png').convert('RGB'), f'final-{short}-{mode}-{tag}')
        if short != 'pinboard':
            save(Image.open(f'{F2}/{i}-away-{mode}.png').convert('RGB'), f'final-{short}-{mode}-ontrip')
def board(suf, title, name, mode):
    ims = [Image.open(f'{F2}/{i}-half-{mode}{suf}.png').convert('RGB') for i, _, _ in OPT]
    w, h = ims[0].size; pad = 24; top = 110
    out = Image.new('RGB', (pad + 3 * (w + pad), h + top + pad), BG); d = ImageDraw.Draw(out)
    d.text((pad, 22), title, font=font(40), fill='white')
    for k, (im, (_, lab, _)) in enumerate(zip(ims, OPT)):
        x = pad + k * (w + pad); out.paste(im, (x, top)); d.text((x, 70), lab, font=font(30), fill='white')
        d.line([(x, top + 774 * 2), (x + w, top + 774 * 2)], fill=(230, 60, 60), width=3)
    save(out, name)
for mode in ['light', 'dark']:
    board('', f'Pinboard / The Run / The Dresser · expanded cage, 390x844 · {mode}', f'final-compare-expanded-{mode}', mode)
    board('-s260', f'Pinboard / The Run / The Dresser · compact cage (260px scrolled) · {mode}', f'final-compare-compact-{mode}', mode)
    board('-s700', f'Pinboard / The Run / The Dresser · scrolled into the lists · {mode}', f'final-compare-scrolled-{mode}', mode)
