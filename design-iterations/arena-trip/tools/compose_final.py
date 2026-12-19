"""Comparison boards for the final hybrid: original hybrid, A, B and the final, side by side (outputs board-final-*.webp)."""
from PIL import Image, ImageDraw, ImageFont
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = f'{R}/shots/art/'
IDS = [('hybrid-dresser-pinboard', 'Original hybrid'), ('var-a-handcrafted', 'A  Handcrafted'), ('var-b-illustrated', 'B  Illustrated'), ('final-handcrafted-hybrid', 'FINAL hybrid')]
FONT = '/home/user/Cheekmate/media/fonts/'
def font(sz):
    for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(f): return ImageFont.truetype(f, sz)
    return ImageFont.load_default()
def opn(p):
    return Image.open(p if os.path.exists(p) else p[:-4] + '.webp')
def board(rows, out, scale=0.5, title=None, crop=None):
    """rows: list of (label, filename-template with {th})"""
    imgs = [[opn(S + v + '/' + fn) for v, _ in IDS] for _, fn in rows]
    if crop: imgs = [[im.crop(crop) for im in r] for r in imgs]
    w, h = imgs[0][0].size; w, h = int(w * scale), int(h * scale)
    g, lab, top = 16, 30, 52 if title else 12
    W = len(IDS) * w + (len(IDS) + 1) * g; H = top + len(rows) * (h + lab + g)
    c = Image.new('RGB', (W, H), (244, 238, 225)); d = ImageDraw.Draw(c)
    if title: d.text((g, 14), title, fill=(20, 70, 76), font=font(22))
    for r, (label, _) in enumerate(rows):
        for i, (v, name) in enumerate(IDS):
            x = g + i * (w + g); y = top + r * (h + lab + g)
            d.text((x, y), f'{name}  ·  {label}', fill=(20, 70, 76), font=font(13))
            c.paste(imgs[r][i].resize((w, h), Image.LANCZOS), (x, y + lab))
    c.save(S + 'final-' + out[:-4] + '.webp', quality=88, method=5); print(out, c.size)
for th in ('light', 'dark'):
    board([('expanded cage', f'expanded-{th}.png'), ('compact scroll', f'compact-{th}.png')], f'board-states-{th}.png', 0.5, f'Trip screen, {th}: expanded cage and compact scrolling state')
    board([('drawers closed', f'closed-{th}.png'), ('drawers open', f'open-{th}.png')], f'board-drawers-{th}.png', 0.5, f'Drawers, {th}: closed fronts and open interiors')
    board([('Pack last / Packed', f'special-{th}.png'), ('Packed / Buy for next time', f'special2-{th}.png')], f'board-special-{th}.png', 0.5, f'Special sections, {th}')
    board([('bottom edge', f'bottom-{th}.png')], f'board-bottom-{th}.png', 0.5, f'Dresser bottom and surrounding interface, {th}')
# close-ups (3x clips): cage -> top, panel, weather, rail, drawers, feet
board([('cage to dresser top', 'cu-cage-top-light.png'), ('pin panel', 'cu-panel-light.png')], 'board-closeups-a-light.png', 0.4, 'Close-ups (light): cage to top surface, pinned notes')
board([('weather note', 'cu-weather-light.png'), ('panel to drawers', 'cu-rail-light.png')], 'board-closeups-b-light.png', 0.4, 'Close-ups (light): weather note, panel to drawers')
board([('closed and open fronts', 'cu-drawers-light.png'), ('feet and floor', 'cu-feet-light.png')], 'board-closeups-c-light.png', 0.4, 'Close-ups (light): drawer fronts and trays, feet and floor')
