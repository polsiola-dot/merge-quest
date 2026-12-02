#!/usr/bin/env python3
"""Turns the generated background pack into game-ready images in art/bg/.

Usage: python3 tools/cut-art.py <unzipped pack folder>
Needs: pip install pillow numpy scipy

- Pieces drawn on a flat key colour (magenta or green) get the key removed.
  Only background connected to the image edges is removed, so a green island
  on a green key keeps its grass (its dark outline acts as a wall). Edges are
  softened and the key colour's tint is taken back out of edge pixels.
- Sheets (clouds, trees, flowers and sparkles) are split into separate pieces.
- Everything is saved as WebP, sized for phones.
"""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from keying import key_out

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'art', 'bg')
os.makedirs(OUT, exist_ok=True)


def load(rel):
    return np.asarray(Image.open(os.path.join(SRC, rel)).convert('RGB')).astype(np.float32)


def crop(rgba, pad=4):
    ys, xs = np.nonzero(rgba[..., 3] > 8)
    y0, y1, x0, x1 = max(0, ys.min() - pad), ys.max() + pad + 1, max(0, xs.min() - pad), xs.max() + pad + 1
    return rgba[y0:y1, x0:x1]


def pieces(rgba, min_area=400, join=6):
    """Split a sheet into separate objects (left to right, top to bottom)."""
    solid = ndimage.binary_dilation(rgba[..., 3] > 30, iterations=join)
    lab, n = ndimage.label(solid)
    out = []
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        if sl is None or (lab[sl] == i).sum() < min_area:
            continue
        p = rgba[sl].copy()
        p[..., 3] = np.where(lab[sl] == i, p[..., 3], 0)
        out.append(((sl[0].start // 120, sl[1].start), crop(p)))
    return [p for _, p in sorted(out, key=lambda t: t[0])]


def save(arr, name, width=None, quality=82):
    im = Image.fromarray(arr)
    if width and im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    path = os.path.join(OUT, name + '.webp')
    im.save(path, 'WEBP', quality=quality, method=6)
    print(f'{name:22} {im.width}x{im.height}  {os.path.getsize(path) // 1024} KB')


H = '01_home_screen_layered/'
save(load(H + '01_sky.jpg').astype(np.uint8), 'sky', 720, 80)
for i, p in enumerate(pieces(key_out(load(H + '02_cloud_set.jpg'), global_hard=40))):
    save(p, f'cloud{i + 1}', 360)
save(crop(key_out(load(H + '03_left_island_tower.jpg'), global_hard=40)), 'island-tower', 420)
save(crop(key_out(load(H + '04_right_island_castle.jpg'), hard=30, soft=60)), 'island-castle', 460)
save(crop(key_out(load(H + '05_small_far_island.jpg'), global_hard=40)), 'island-far', 200)
save(crop(key_out(load(H + '06_hills.jpg'), global_hard=40), pad=0), 'hills', 720, 80)
for i, p in enumerate(pieces(key_out(load(H + '07_trees.jpg'), global_hard=40))):
    save(p, f'tree{i + 1}', 200)
for i, p in enumerate(pieces(key_out(load(H + '08_flowers_and_sparkles.jpg'), global_hard=40), min_area=150, join=4)):
    save(p, f'deco{i + 1}', 120)

W = '02_world_backgrounds/'
for f, n in [('01_basics_levels_1-24.jpg', 'world-basics'), ('02_stone_quarry_levels_25-36.jpg', 'world-quarry'),
             ('03_frost_peaks_levels_37-48.jpg', 'world-frost')]:
    save(load(W + f).astype(np.uint8), n, 720, 72)
M = '02_level_map_headers/'
for f, n in [('01_basics_header.jpg', 'map-basics'), ('02_stone_quarry_header.jpg', 'map-quarry'),
             ('03_frost_peaks_header.jpg', 'map-frost')]:
    save(load(M + f).astype(np.uint8), n, 720, 74)
T = '03_board_skin_textures/'
for f in sorted(os.listdir(os.path.join(SRC, T))):
    save(load(T + f).astype(np.uint8), 'tex-' + f[3:-4], 512, 70)
