#!/usr/bin/env python3
"""Cuts the generated 3x3 icon sheets into separate game icons in art/icons/.

Usage: python3 tools/cut-icons.py <folder with sheet1.png ... sheet7.png>
Needs: pip install pillow numpy scipy

Each sheet is a 3x3 grid on a flat key colour (see docs/icon-prompts.md). The
key is removed (keying.py), each grid cell is cut out and trimmed, padded to a
square and saved as a 160 px WebP. Cutting by cell keeps icons made of loose
pieces (sparkles, confetti, glitter) together.
"""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from keying import key_out

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'art', 'icons')
os.makedirs(OUT, exist_ok=True)
SIZE = 160

SHEETS = {
    1: ['coin', 'star', 'star-empty', 'streak', 'infinity', 'trophy', 'gear', 'home', 'plus'],
    2: ['map', 'daily', 'medal', 'scores', 'shop', 'help', 'chest', 'chest-open', 'grad'],
    3: ['hammer', 'swap', 'undo', 'shots', 'wild', 'heater', 'switch', 'restart', 'goal'],
    4: ['hard', 'super-hard', 'stone', 'ice', 'snow', 'combo', 'lock', 'check', 'no'],
    5: ['music', 'sound', 'sound-off', 'motion', 'close', 'back', 'question', 'tap', 'play'],
    6: ['faces', 'fx-bubbles', 'fx-stars', 'fx-hearts', 'fx-confetti', 'trail-sparkle', 'trail-comet', 'trail-rainbow', 'skins'],
    7: ['coins-1', 'coins-2', 'coins-3', 'coins-4', 'coins-5', 'gift', 'ad-reward', 'no-ads', 'vip'],
}

total = 0
for n, names in SHEETS.items():
    rgb = np.asarray(Image.open(os.path.join(SRC, f'sheet{n}.png')).convert('RGB')).astype(np.float32)
    rgba = key_out(rgb, global_hard=40, shadows=False)
    h, w = rgba.shape[:2]
    for i, name in enumerate(names):
        r, c = divmod(i, 3)
        cell = rgba[r * h // 3:(r + 1) * h // 3, c * w // 3:(c + 1) * w // 3].copy()
        if name == 'trail-sparkle':        # glitter drawn over lime picked up a green tint: make it gold
            px = cell[..., :3].astype(np.float32)
            g = (px[..., 1] > px[..., 0]) & (px[..., 1] > px[..., 2])
            lum = px.mean(axis=2)
            cell[g, 0] = np.clip(lum[g] * 1.15 + 30, 0, 255); cell[g, 1] = np.clip(lum[g] * 1.0 + 10, 0, 255); cell[g, 2] = np.clip(lum[g] * 0.55, 0, 255)
        # ignore faint specks: trim to where the icon really is
        a = cell[..., 3]
        ys, xs = np.nonzero(a > 24)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        cell = cell[y0:y1, x0:x1]
        side = max(cell.shape[0], cell.shape[1]) + 8
        sq = Image.new('RGBA', (side, side), (0, 0, 0, 0))
        sq.alpha_composite(Image.fromarray(cell), ((side - cell.shape[1]) // 2, (side - cell.shape[0]) // 2))
        path = os.path.join(OUT, name + '.webp')
        sq.resize((SIZE, SIZE), Image.LANCZOS).save(path, 'WEBP', quality=88, method=6)
        total += os.path.getsize(path)
print(f'{sum(len(v) for v in SHEETS.values())} icons, {total // 1024} KB')
