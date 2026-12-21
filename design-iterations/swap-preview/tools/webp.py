#!/usr/bin/env python3
"""Convert the PNG shots from tools/shots.js to WebP in shots/. Usage: python3 tools/webp.py <pngdir>"""
import pathlib, sys
from PIL import Image
src = pathlib.Path(sys.argv[1]); dst = pathlib.Path(__file__).resolve().parents[1] / 'shots'; dst.mkdir(exist_ok=True)
for f in sorted(src.glob('*.png')):
    Image.open(f).convert('RGB').save(dst / (f.stem + '.webp'), 'WEBP', quality=80, method=6)
print(len(list(dst.glob('*.webp'))), 'shots')
