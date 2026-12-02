"""Shared helpers for turning generated art on a flat key colour into cut-outs."""
import numpy as np
from scipy import ndimage


def key_out(rgb, hard=48, soft=95, global_hard=None, drop_shadow=False, shadows=True):
    """shadows=False: the art has no painted shadows (icons), so purple is never
    mistaken for a shadow on magenta and only see-through edge pixels are despilled."""
    """Alpha matte for a flat key colour taken from the image border."""
    h, w, _ = rgb.shape
    border = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    key = np.median(border, axis=0)
    dist = np.sqrt(((rgb - key) ** 2).sum(axis=2))
    near = dist < soft
    lab, _ = ndimage.label(near)
    edge_labels = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, edge_labels[edge_labels > 0])
    if global_hard is not None:                   # enclosed holes of pure key colour
        bg |= dist < global_hard
    alpha = np.ones((h, w), np.float32)
    a = np.clip((dist - hard) / (soft - hard), 0, 1)
    alpha[bg] = a[bg]
    alpha = ndimage.grey_erosion(alpha, size=(2, 2)) * 0.5 + alpha * 0.5   # pull edges in a touch
    # un-mix the key colour from semi-transparent edge pixels
    a3 = np.clip(alpha, 0.05, 1)[..., None]
    rgb = np.clip((rgb - (1 - a3) * key) / a3, 0, 255)
    R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    kr, kg, kb = key
    if kr > kg + 80 and kb > kg + 80 and not shadows:   # magenta key, no shadows: edges only
        edge = alpha < 0.98
        spill = np.clip(np.minimum(R, B) - G, 0, None) * edge
        rgb[..., 0] -= spill; rgb[..., 2] -= spill
    elif kr > kg + 80 and kb > kg + 80:          # magenta key
        # Shadows painted on magenta come out as dark magenta: make them neutral,
        # see-through shadows (strength from how much darker than the key they are).
        shadow = (R - G > 60) & (B - G > 60) & (np.abs(R - B) < 70) & (alpha > 0.1)
        dark = 1 - (R + B) / (kr + kb)
        alpha = np.where(shadow, 0 if drop_shadow else np.clip(dark * 1.4, 0, 0.55) * alpha, alpha)
        rgb[shadow] = [30, 40, 30]
        # strip leftover magenta tint near the edges
        band = ndimage.binary_dilation(alpha < 0.98, iterations=3)
        m = np.minimum(R, B)
        spill = np.clip(m - G, 0, None) * band
        rgb[..., 0] -= spill; rgb[..., 2] -= spill
    elif kg > kr + 60 and kg > kb + 60:          # green key
        if drop_shadow:                           # shadows painted on green come out dark green
            shadow = (G - np.maximum(R, B) > 35) & (alpha > 0.05)
            alpha = np.where(shadow, 0, alpha)
        band = ndimage.binary_dilation(alpha < 0.98, iterations=2)
        spill = np.clip(G - np.maximum(R, B) - 25, 0, None) * band
        rgb[..., 1] -= spill
    rgb = np.clip(rgb, 0, 255)
    return np.dstack([rgb, alpha * 255]).astype(np.uint8)


