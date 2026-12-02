#!/usr/bin/env python3
"""Turns the generated character poses into aligned, game-ready frames in art/chars/.

Usage: python3 tools/cut-poses.py <unzipped poses folder>
Needs: pip install pillow numpy scipy

- Removes the key colour and the painted ground shadow (the game draws its own
  shadow, which stays on the ground while the character bobs and hops).
- Lines every pose up with the character's base pose, so swapping frames never
  makes the character twitch:
    * face-only poses (blinks, looks, winks...): the body's box matches the base;
    * shape-changing poses (squish, charge, stretch...): bottom centre matches;
    * jump/hop poses are drawn at the same height as the base (only the painted
      shadow moved), so they align like shape poses and the game adds the lift;
    * the 8's glow pose isn't moved (the halo would throw the box off).
- All frames of a character share one canvas size; prints where the base body
  sits in it (used by the CSS that sizes the characters).
"""
import os, sys, json
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from keying import key_out

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'art', 'chars')
os.makedirs(OUT, exist_ok=True)
SIZE = 360                                  # output frame width in pixels

CHARS = {
    'two': {'face': ['blink', 'look-left', 'look-right', 'look-up'], 'lift': ['hop'],
            'shape': ['head-tilt', 'squish']},
    'four': {'face': ['slow-blink', 'dozing', 'yawn'], 'lift': ['startled-awake'], 'shape': ['squish'],
             'extra': ['floating-z']},
    'purple': {'face': ['blink', 'wink', 'sparkles'], 'lift': ['jump'], 'shape': ['arms-down', 'landing', 'squish']},
    'eight': {'face': ['blink', 'squint', 'glow'], 'shape': ['charge', 'power-up', 'squish'], 'lift': []},
}


def load(name):
    return np.asarray(Image.open(os.path.join(SRC, name + '.png')).convert('RGB')).astype(np.float32)


def shadow_box(rgb):
    """Where the painted ground shadow is (for lifted poses), from the uncut image."""
    full = key_out(rgb, global_hard=40)            # shadow kept, as see-through dark pixels
    body = key_out(rgb, global_hard=40, drop_shadow=True)
    sh = (full[..., 3] > 20) & (body[..., 3] < 20)
    ys, xs = np.nonzero(sh)
    if len(ys) < 200:
        return None
    return xs.mean(), ys.max()


def trim_below(rgba):
    """Drop anything under the body's base: leftovers of the painted ground shadow."""
    x0, y0, x1, y1 = body_box(rgba)
    rgba[y1 + 3:, :, 3] = 0
    return rgba


def orange_halo(rgba):
    """The glow was painted over magenta, so its see-through part looks pink: make it orange."""
    a = rgba[..., 3]
    halo = (a > 0) & (a < 250)
    rgba[halo, 0], rgba[halo, 1], rgba[halo, 2] = 255, 168, 60
    return rgba


def body_box(rgba):
    m = rgba[..., 3] > 128
    m = ndimage.binary_opening(m, iterations=2)
    lab, n = ndimage.label(m)
    if n > 1:                                      # keep the biggest blob (drops sparkles, stray bits)
        sizes = ndimage.sum(m, lab, range(1, n + 1))
        m = lab == (1 + int(np.argmax(sizes)))
    ys, xs = np.nonzero(m)
    return xs.min(), ys.min(), xs.max(), ys.max()


meta = {}
for ch, spec in CHARS.items():
    base_rgb = load(f'{ch}-base')
    base = trim_below(key_out(base_rgb, global_hard=40, drop_shadow=True))
    bx0, by0, bx1, by1 = body_box(base)
    frames = {'base': (base, 0, 0)}
    for kind in ('face', 'shape', 'lift'):
        for pose in spec.get(kind, []):
            rgb = load(f'{ch}-{pose}')
            im = key_out(rgb, global_hard=40, drop_shadow=True)
            if pose == 'glow':                     # halo: recolour, keep the artist's framing
                frames[pose] = (orange_halo(im), 0, 0)
                print(f'{ch:6} {pose:15} kept in place')
                continue
            im = trim_below(im)
            x0, y0, x1, y1 = body_box(im)
            # same horizontal centre and the same ground line as the base
            dx, dy = (bx0 + bx1) / 2 - (x0 + x1) / 2, by1 - y1
            frames[pose] = (im, round(dx), round(dy))
            print(f'{ch:6} {pose:15} shift {round(dx):4} {round(dy):4}')
    # one canvas for all frames: the union of every shifted frame's content
    boxes = []
    for im, dx, dy in frames.values():
        ys, xs = np.nonzero(im[..., 3] > 8)
        boxes.append((xs.min() + dx, ys.min() + dy, xs.max() + dx, ys.max() + dy))
    ux0 = min(b[0] for b in boxes) - 6; uy0 = min(b[1] for b in boxes) - 6
    ux1 = max(b[2] for b in boxes) + 6; uy1 = max(b[3] for b in boxes) + 6
    w, h = int(ux1 - ux0), int(uy1 - uy0)
    k = SIZE / w
    for pose, (im, dx, dy) in frames.items():
        canvas = Image.new('RGBA', (w, h), (0, 0, 0, 0))
        canvas.alpha_composite(Image.fromarray(im), (int(dx - ux0), int(dy - uy0)))
        canvas.resize((SIZE, round(h * k)), Image.LANCZOS).save(os.path.join(OUT, f'{ch}-{pose}.webp'), 'WEBP', quality=84, method=6)
    meta[ch] = {'w': SIZE, 'h': round(h * k),
                'body': [round((bx0 - ux0) / w, 4), round((by0 - uy0) / h, 4), round((bx1 - ux0) / w, 4), round((by1 - uy0) / h, 4)]}
    for pose in spec.get('extra', []):              # e.g. the floating z: just cut out and trimmed
        im = key_out(load(f'{ch}-{pose}'), global_hard=40, drop_shadow=True)
        ys, xs = np.nonzero(im[..., 3] > 8)
        Image.fromarray(im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]).resize((96, round(96 * (ys.max() - ys.min() + 1) / (xs.max() - xs.min() + 1))), Image.LANCZOS) \
            .save(os.path.join(OUT, f'{ch}-{pose}.webp'), 'WEBP', quality=84, method=6)
print(json.dumps(meta))
total = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
print(f'{len(os.listdir(OUT))} files, {total // 1024} KB')
