"""Red chrome digits in the style of the Nostra Tactics 2 logo "2".
The glyph is one 38px stroke with 45-degree chamfers; the bevel is shaded from a distance field.
usage: python3 digit.py <digit> <out.png>"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
from shapely.geometry import LineString, Polygon
from shapely.ops import unary_union

W, H, SS = 239, 251, 4
T = 38  # stroke

def stroke(pts):
    return LineString(pts).buffer(T / 2, cap_style='flat', join_style='mitre', mitre_limit=4)

# centrelines (1x pixels); outer box is x 38..202, y 38..212
GLYPHS = {
    # traced from the NT2 logo, to calibrate the shading against the original
    '2': [[(57, 98), (57, 86), (86, 57), (154, 57), (183, 86), (183, 110), (158, 135), (52, 182)]],
    '3': [[(57, 98), (57, 86), (86, 57), (154, 57), (183, 86), (183, 106), (164, 125), (96, 125)],
          [(164, 125), (183, 144), (183, 164), (154, 193), (86, 193), (57, 164), (57, 152)]],
}

def shape(ch):
    g = unary_union([stroke(p) for p in GLYPHS[ch]])
    if ch == '2':  # the bottom bar starts flat at the left edge
        g = unary_union([g, Polygon([(38, 174), (202, 174), (202, 212), (38, 212)])])
    # chips: a small triangle bitten out of the end of each hook, as on the original
    bites = {'2': [[(76, 86), (76, 98), (66, 98)]],
             '3': [[(76, 86), (76, 98), (66, 98)]]}[ch]
    for b in bites:
        g = g.difference(Polygon(b))
    return g

def raster(g):
    im = Image.new('L', (W * SS, H * SS), 0)
    d = ImageDraw.Draw(im)
    polys = getattr(g, 'geoms', [g])
    for p in polys:
        d.polygon([(x * SS, y * SS) for x, y in p.exterior.coords], fill=255)
        for r in p.interiors:
            d.polygon([(x * SS, y * SS) for x, y in r.coords], fill=0)
    return np.array(im) > 127

def ramp(v, stops):
    xs = np.array([s[0] for s in stops]); cs = np.array([s[1] for s in stops], float)
    return np.stack([np.interp(v, xs, cs[:, k]) for k in range(3)], -1)

def hexc(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def render(ch):
    m = raster(shape(ch))
    d, idx = ndimage.distance_transform_edt(m, return_indices=True)
    yy, xx = np.mgrid[0:m.shape[0], 0:m.shape[1]]
    ox, oy = idx[1] - xx, idx[0] - yy
    n = np.hypot(ox, oy) + 1e-6
    ox, oy = ox / n, oy / n                       # outward, towards the nearest edge
    bw = 11 * SS
    fac = d < bw
    s = .80                                       # facet tilt
    Nx = np.where(fac, ox * s, 0); Ny = np.where(fac, oy * s, 0); Nz = np.where(fac, np.sqrt(1 - s * s), 1)
    L = np.array([-.42, -.78, .46]); L /= np.linalg.norm(L)
    sh = Nx * L[0] + Ny * L[1] + Nz * L[2]
    stops = [(-1, hexc('#1e0405')), (-.15, hexc('#2c0607')), (.12, hexc('#5c100d')), (.30, hexc('#9a1d14')),
             (.46, hexc('#d6391f')), (.62, hexc('#f06a3c')), (.78, hexc('#fbb38a')), (.92, hexc('#fff0de')), (1, hexc('#ffffff'))]
    col = ramp(sh, stops)
    # the flat face: red-orange, lighter towards the top of the glyph, with a little grain
    rng = np.random.default_rng(3)
    grain = ndimage.gaussian_filter(rng.standard_normal(m.shape), 5 * SS)
    grain = grain / (np.abs(grain).max() + 1e-6)
    fy = yy / (H * SS)
    fx = xx / (W * SS)
    face = ramp(.38 + .32 * np.clip(1.25 - fx - fy, 0, 1) ** 1.4 + .09 * grain, stops)
    col = np.where(fac[..., None], col, face)
    # a soft sheen across the face, as from a window light
    band = np.exp(-((xx + yy * .55) / SS - 150) ** 2 / (2 * 30 ** 2))
    col = np.where(fac[..., None], col, col + (np.array([255, 205, 170]) - col) * (band * .22)[..., None])
    # a crisp dark line along every facet ridge, and a dark outline round the glyph
    ridge = fac & (np.abs(d - bw) < .55 * SS)
    col[ridge] = col[ridge] * .72
    col = np.clip(col, 0, 255)

    out = np.zeros(m.shape + (4,), float)
    # glow: a red bloom behind
    gm = ndimage.gaussian_filter(m.astype(float), 7 * SS)
    ga = np.clip(gm * 2.6, 0, 1) * .88
    glow = np.array([255, 28, 26], float)
    out[..., :3] = glow; out[..., 3] = ga
    # extrusion: the glyph's dark side, pushed down and a little right
    ex = np.zeros_like(m)
    for k in range(1, 6 * SS + 1):
        ex[k:, k // 2:] |= m[:-k, :m.shape[1] - k // 2]
    ex &= ~m
    # outline
    ol = ndimage.binary_dilation(m | ex, iterations=int(1.6 * SS))
    a = ol.astype(float)
    out[..., :3] = out[..., :3] * (1 - a[..., None]) * out[..., 3:4] + np.array([22, 4, 6]) * a[..., None]
    out[..., 3] = out[..., 3] * (1 - a) + a
    out[..., :3] = np.where(out[..., 3:4] > 0, out[..., :3] / np.maximum(out[..., 3:4], 1e-6), 0)
    out[ex, :3] = np.array([62, 9, 9])  # the flat maroon side
    out[ex, 3] = 1
    out[m, :3] = col[m]; out[m, 3] = 1
    # premultiplied downsample
    pm = out.copy(); pm[..., :3] *= pm[..., 3:4]
    small = pm.reshape(H, SS, W, SS, 4).mean(axis=(1, 3))
    rgb = np.where(small[..., 3:4] > 0, small[..., :3] / np.maximum(small[..., 3:4], 1e-6), 0)
    res = np.concatenate([rgb, small[..., 3:4] * 255], -1)
    return Image.fromarray(np.clip(res, 0, 255).astype(np.uint8), 'RGBA')

if __name__ == '__main__':
    render(sys.argv[1]).save(sys.argv[2])
