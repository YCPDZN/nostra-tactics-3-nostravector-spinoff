"""Turn a single-mesh Tripo GLB (millions of triangles, one texture) into this game's assets/<id>.js: simplified straight from its
own indexed mesh with meshoptimizer, keeping its texture layout, packed as 14-byte vertices (height 1, facing +z). The same steps as
haksal_big.py, simplify.mjs and pack_haksal.py, in one go.
   python3 tripo.py id file.glb height "comment" [--tris 11500] [--out ../../assets] [--shine .2] [--tint .9,.9,.95]
   (pip install numpy pillow; npm install meshoptimizer)"""
import sys, os, io, json, base64, argparse, subprocess
import numpy as np
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here)
from glb import load, acc, image
ap = argparse.ArgumentParser()
ap.add_argument('id'); ap.add_argument('glb'); ap.add_argument('height', type=float); ap.add_argument('comment')
ap.add_argument('--tris', type=int, default=11500); ap.add_argument('--out', default=os.path.join(here, '..', '..', 'assets'))
ap.add_argument('--shine', type=float, default=.2); ap.add_argument('--tint', default='.9,.9,.95')
a = ap.parse_args()
J, B = load(a.glb)
p = J['meshes'][0]['primitives'][0]; at = p['attributes']
P = acc(J, B, at['POSITION']).astype(np.float32); U = acc(J, B, at['TEXCOORD_0']).astype(np.float32); I = acc(J, B, p['indices']).astype(np.uint32).ravel()
n0 = len(I) // 3
w = '/tmp/conv_' + a.id
P.tofile(w + '_p.bin'); I.tofile(w + '_i.bin'); U.tofile(w + '_u.bin')
subprocess.run(['node', os.path.join(here, 'simplify.mjs'), w, str(a.tris), '2'], check=True)
S = np.fromfile(w + '_s.bin', np.uint32); tri = S.reshape(-1, 3)
fn = np.cross(P[tri[:, 1]] - P[tri[:, 0]], P[tri[:, 2]] - P[tri[:, 0]]); SN = np.zeros_like(P)
for k in range(3): np.add.at(SN, tri[:, k], fn)
SN /= np.linalg.norm(SN, axis=1, keepdims=True) + 1e-12
Pp = P[S].astype(np.float64); Nn = SN[S]; Uu = U[S]
Pp[:, 1] -= Pp[:, 1].min(); Pp /= Pp[:, 1].max(); unit = float(np.abs(Pp).max()) * 1.001
rec = np.zeros(len(Pp), dtype=[('p', '<i2', 3), ('n', 'i1', 3), ('m', 'u1'), ('u', '<u2', 2)])
rec['p'] = np.round(Pp / unit * 32767); rec['n'] = np.round(Nn * 127); rec['u'] = np.round(np.clip(Uu, 0, 1) * 65535)
im = image(J, B, J['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index'])
jb = io.BytesIO(); im.save(jb, 'JPEG', quality=86, optimize=True)
head = {"height": a.height, "shine": a.shine, "em": 0, "tint": [float(x) for x in a.tint.split(',')], "unit": unit, "light": None, "view": [0, 0, 0],
        "rig": {"neck": [0.81, 0.85], "half": [0.085, 0.105], "pivot": 0, "yaw": 0, "comm": None}}
txt = ('/* %s: %d triangles and one %dpx texture, reduced from %s (%.1f million triangles) keeping its own texture layout. '
       'unit = packed position scale; em = how strongly saturated lights glow; view = Codex camera nudge. */\n') % (
    a.comment, len(Pp) // 3, im.size[0], os.path.basename(a.glb), n0 / 1e6)
txt += "CASTDATA.%s=Object.assign(%s,{mesh:'%s',tex:'%s'});\n" % (a.id, json.dumps(head), base64.b64encode(rec.tobytes()).decode(),
                                                                 'data:image/jpeg;base64,' + base64.b64encode(jb.getvalue()).decode())
open(os.path.join(a.out, a.id + '.js'), 'w').write(txt); print(a.id, len(Pp) // 3, 'triangles', len(txt), 'bytes')
