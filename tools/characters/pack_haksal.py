"""Pack the simplified Haksal (from haksal_big.py and simplify.mjs) as assets/haksal.js, as pack_sev.py packed Sevirrus.
   python3 pack_haksal.py ../../assets [height, default 1.86]"""
import sys, io, json, base64
import numpy as np
from PIL import Image
out = sys.argv[1]; height = float(sys.argv[2]) if len(sys.argv) > 2 else 1.86
w = '/tmp/conv_haksal'
P = np.fromfile(w + '_p.bin', np.float32).reshape(-1, 3); U = np.fromfile(w + '_u.bin', np.float32).reshape(-1, 2); S = np.fromfile(w + '_s.bin', np.uint32)
tri = S.reshape(-1, 3)
fn = np.cross(P[tri[:, 1]] - P[tri[:, 0]], P[tri[:, 2]] - P[tri[:, 0]]); SN = np.zeros_like(P)
for k in range(3): np.add.at(SN, tri[:, k], fn)
SN /= np.linalg.norm(SN, axis=1, keepdims=True) + 1e-12
Pp = P[S].astype(np.float64); Nn = SN[S]; Uu = U[S]
Pp[:, 1] -= Pp[:, 1].min(); H = Pp[:, 1].max(); Pp /= H; unit = float(np.abs(Pp).max()) * 1.001
rec = np.zeros(len(Pp), dtype=[('p', '<i2', 3), ('n', 'i1', 3), ('m', 'u1'), ('u', '<u2', 2)])
rec['p'] = np.round(Pp / unit * 32767); rec['n'] = np.round(Nn * 127); rec['u'] = np.round(np.clip(Uu, 0, 1) * 65535)
im = Image.open(w + '_tex.png').convert('RGB'); jb = io.BytesIO(); im.save(jb, 'JPEG', quality=86, optimize=True)
head = {"height": height, "shine": 0.2, "em": 0, "tint": [0.9, 0.9, 0.95], "unit": unit, "light": None, "view": [0, 0, 0],
        "rig": {"neck": [0.81, 0.85], "half": [0.085, 0.105], "pivot": 0, "yaw": 0, "comm": None}}
txt = ('/* Haksal Chompjak, son of Hak Chompjak V: %d triangles and one 1024px texture, reduced from haksal.glb (4.7 million triangles) '
       'keeping its own texture layout. unit = packed position scale; em = how strongly saturated lights glow; view = Codex camera nudge. */\n') % (len(Pp) // 3)
txt += "CASTDATA.haksal=Object.assign(%s,{mesh:'%s',tex:'%s'});\n" % (json.dumps(head), base64.b64encode(rec.tobytes()).decode(),
                                                                       'data:image/jpeg;base64,' + base64.b64encode(jb.getvalue()).decode())
open(out + '/haksal.js', 'w').write(txt); print(len(Pp) // 3, 'triangles', len(txt), 'bytes')
