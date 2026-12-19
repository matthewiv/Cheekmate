"""Arena II deliverable images. Usage: python3 tools/compose_ii.py <capture_dir_2x> <capture_dir_r1_1x> <capture_dir_r2_1x>
Writes shots/ii-*.webp: per-finalist shots, side-by-side comparisons, Arena I vs II, and the exploration record."""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
F2, R1, R2 = sys.argv[1:4]
OUT = os.path.join(os.path.dirname(__file__), '..', 'shots')
FIN = [('ii-03-feed-deck', 'Feed Pip deck'), ('ii-01-pinboard', 'Pinboard'), ('ii-11-itinerary', 'Itinerary')]
font = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
M = json.load(open(os.path.join(F2, 'metrics.json')))
BG = (28, 32, 34)

def save(im, name, q=82): im.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=q, method=6)

# 1. per-finalist shots (2x)
for i, _ in FIN:
    for mode in ['light', 'dark']:
        for suf, tag in [('', 'rest'), ('-s260', 's260'), ('-s700', 's700')]:
            save(Image.open(f'{F2}/{i}-half-{mode}{suf}.png').convert('RGB'), f'{i}-{mode}-{tag}')
    for sc in ['soon', 'away', 'empty', 'lastleft', 'review']:
        save(Image.open(f'{F2}/{i}-{sc}-light.png').convert('RGB'), f'{i}-{sc}-light')

def marked(path, key, label_y=True):
    im = Image.open(path).convert('RGB'); d = ImageDraw.Draw(im); s = im.width / 390
    fold = 774 * s
    for x in range(0, im.width, int(14 * s)): d.line([(x, fold), (x + 7 * s, fold)], fill=(230, 60, 60), width=int(2 * s))
    m = M.get(key) if key else None
    if m and m.get('firstPack') is not None and m['firstPack'] < 844:
        y = m['firstPack'] * s; d.line([(0, y), (im.width, y)], fill=(255, 184, 78), width=int(3 * s))
        t = f"first packing row {m['firstPack']}px"; f = font(int(11 * s)); w = d.textlength(t, font=f)
        d.rectangle([im.width - w - 10 * s, y - 16 * s, im.width - 2 * s, y], fill=(20, 20, 20)); d.text((im.width - w - 6 * s, y - 15 * s), t, font=f, fill='white')
    return im, m

def board(cols, title, name, sub=None):
    w, h = cols[0][1].size; pad = 24; top = 120
    out = Image.new('RGB', (pad + len(cols) * (w + pad), h + top + pad), BG); d = ImageDraw.Draw(out)
    d.text((pad, 22), title, font=font(40), fill='white')
    for k, (lab, im, m) in enumerate(cols):
        x = pad + k * (w + pad); out.paste(im, (x, top)); d.text((x, 70), lab, font=font(30), fill='white')
        if m: d.text((x, 102 - 2), f"rows fully visible: {m['rowsAboveFold']}   first row: {m['firstPack']}px", font=font(17), fill=(200, 210, 210))
    save(out, name)

base = '/home/user/Cheekmate/design-iterations/arena-trip/shots'
for mode in ['light', 'dark']:
    cur = Image.open(f'{base}/00-current-{mode}-rest.webp').convert('RGB')
    d = ImageDraw.Draw(cur); s = 2
    for x in range(0, cur.width, 28): d.line([(x, 774 * s), (x + 14, 774 * s)], fill=(230, 60, 60), width=4)
    cols = [('Current (approved)', cur, {'rowsAboveFold': 0, 'firstPack': 1343})]
    for i, lab in FIN:
        im, m = marked(f'{F2}/{i}-half-{mode}.png', f'{i}-half-{mode}'); cols.append((lab, im, m))
    board(cols, f'Arena II · Trip screen at 390×844 on load · {mode}', f'ii-compare-{mode}')
    cols = [('Current (approved)', Image.open(f'{base}/00-current-{mode}-s260.webp').convert('RGB'), None)]
    for i, lab in FIN: cols.append((lab, Image.open(f'{F2}/{i}-half-{mode}-s260.png').convert('RGB'), None))
    board(cols, f'Arena II · after 260px of scroll, room collapsed · {mode}', f'ii-compare-compact-{mode}')

# Arena I finalists vs Arena II finalists
w, h = 780, 1688; sc = .5
row1 = [('Arena I · A Balanced', f'{base}/a1-tight-quest-light-rest.webp'), ('Arena I · B Character', f'{base}/b1-room-dashboard-light-rest.webp'), ('Arena I · C Utility', f'{base}/c3-pull-up-light-rest.webp')]
row2 = [(f'Arena II · {lab}', f'{F2}/{i}-half-light.png') for i, lab in FIN]
cw, ch = int(w * sc), int(h * sc); pad = 20
out = Image.new('RGB', (pad + 3 * (cw + pad), 2 * (ch + 60) + 90), BG); d = ImageDraw.Draw(out)
d.text((pad, 20), 'First Arena finalists (top) vs Arena II finalists (bottom)', font=font(30), fill='white')
for r, row in enumerate([row1, row2]):
    for k, (lab, p) in enumerate(row):
        x = pad + k * (cw + pad); y = 80 + r * (ch + 60)
        d.text((x, y), lab, font=font(20), fill='white'); out.paste(Image.open(p).convert('RGB').resize((cw, ch), Image.LANCZOS), (x, y + 30))
save(out, 'ii-arena1-vs-arena2')

# exploration record: round 1 (10 concepts) and round 2 (4 survivors), 1x captures, board area only
R1IDS = ['ii-01-pinboard', 'ii-02-underground', 'ii-03-feed-deck', 'ii-04-boarding', 'ii-05-bento', 'ii-06-family', 'ii-07-journey', 'ii-08-editorial', 'ii-09-suitcase', 'ii-10-pip-chat']
fate = {'ii-01-pinboard': 'kept', 'ii-03-feed-deck': 'kept', 'ii-04-boarding': 'merged', 'ii-07-journey': 'merged', 'ii-06-family': 'merged', 'ii-05-bento': 'kept'}
cw, ch = 390, 844; pad = 16; cols = 5
out = Image.new('RGB', (pad + cols * (cw + pad), 70 + 2 * (ch + 50)), BG); d = ImageDraw.Draw(out)
d.text((pad, 18), 'Arena II · round 1: ten concepts as first sketched (light, 1x)', font=font(28), fill='white')
for k, i in enumerate(R1IDS):
    x = pad + (k % cols) * (cw + pad); y = 70 + (k // cols) * (ch + 50)
    f = fate.get(i, 'eliminated'); col = {'kept': (120, 220, 160), 'merged': (255, 200, 110), 'eliminated': (240, 120, 120)}[f]
    d.text((x, y), open(f'{i}/TITLE').read().strip()[:30] + f'  · {f}', font=font(17), fill=col)
    out.paste(Image.open(f'{R1}/{i}-half-light.png').convert('RGB'), (x, y + 26))
save(out, 'ii-round1')
R2IDS = [('ii-03-feed-deck', 'Feed deck + family rings · finalist'), ('ii-01-pinboard', 'Pinboard · finalist'), ('ii-11-itinerary', 'Itinerary (04+07) · finalist'), ('ii-05-bento', 'Bento · eliminated')]
out = Image.new('RGB', (pad + 4 * (cw + pad), 70 + ch + 40), BG); d = ImageDraw.Draw(out)
d.text((pad, 18), 'Arena II · round 2: four survivors after the first refinement (light, 1x)', font=font(28), fill='white')
for k, (i, lab) in enumerate(R2IDS):
    x = pad + k * (cw + pad); d.text((x, 62), lab, font=font(17), fill=(240, 120, 120) if 'elim' in lab else (120, 220, 160))
    out.paste(Image.open(f'{R2}/{i}-half-light.png').convert('RGB'), (x, 88))
save(out, 'ii-round2')
print('ok')
