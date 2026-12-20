"""Haksal Chompjak (Tripo, about 4.7 million triangles, one texture): simplified straight from its own indexed mesh,
as Sevirrus was in Nostra Tactics 2 (tools/characters/sev_big.py). Writes /tmp/conv_haksal_* for simplify.mjs and pack_haksal.py.
   python3 haksal_big.py haksal.glb, then node simplify.mjs /tmp/conv_haksal 11500 2, then python3 pack_haksal.py ../../assets
   (pip install numpy pillow; npm install meshoptimizer)"""
import sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load, acc, image
J, B = load(sys.argv[1])
p = J['meshes'][0]['primitives'][0]; a = p['attributes']
P = acc(J, B, a['POSITION']).astype(np.float32); N = acc(J, B, a['NORMAL']).astype(np.float32)
U = acc(J, B, a['TEXCOORD_0']).astype(np.float32); I = acc(J, B, p['indices']).astype(np.uint32).ravel()
print(len(P), 'verts', len(I) // 3, 'tris', 'uv range', U.min(0), U.max(0), 'bbox', P.min(0), P.max(0))
w = '/tmp/conv_haksal'
P.tofile(w + '_p.bin'); I.tofile(w + '_i.bin'); U.tofile(w + '_u.bin'); np.save(w + '_n.npy', N)
mat = J['materials'][0]['pbrMetallicRoughness']
im = image(J, B, mat['baseColorTexture']['index']); print('texture', im.size); im.save(w + '_tex.png')
