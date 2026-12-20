"""Nostra Tactics 2's NOSTRA and TACTICS art, with its blue glow turned blood red and its steel warmed a little."""
import sys
import numpy as np
from PIL import Image
im = np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(float)
r, g, b, a = im[..., 0], im[..., 1], im[..., 2], im[..., 3]
L = .3 * r + .59 * g + .11 * b
mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b)
sat = (mx - mn) / np.maximum(mx, 1)
k = np.clip((sat - .40) / .22, 0, 1) * (b > r)        # strongly blue: the glow and the bright seams; the steel itself is only faintly blue
steel = np.stack([L * .98, L * .92, L * .92], -1)
blood = np.stack([np.minimum(255, L * 2.3 + 20), L * .32, L * .26], -1)
out = steel * (1 - k[..., None]) + blood * k[..., None]
im[..., :3] = np.clip(out, 0, 255)
Image.fromarray(im.astype(np.uint8), 'RGBA').save(sys.argv[2], optimize=True)
