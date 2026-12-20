#!/usr/bin/env python3
"""Packs the battle engine (js/battle/*.js) into js/battle.bundle.js, which index.html loads the first time a battle is chosen.

The files are Nostra Tactics 2's battle engine and what Nostra Tactics 3 adds to it. They were written as separate scripts sharing
one global scope, and several of their names (Sound, makeScene, Paint, CODEX, DIFFS, Pose...) are also the menu's. Packed into one
function, they keep their own names to themselves; what they need from the menu's scripts (js/gl.js, assets/ui.js, CASTDATA from
js/scene.js, NT3_LINES from js/lines.js) they still find, and they give the menu one thing back: window.NT3Battle (front.js).

Run it from the game's folder after changing any file in js/battle/:   python3 tools/bundle_battle.py
"""
import os
ORDER=['audio','rig','choreo','textures','scene','nostra','ending','codex','stage','worlds','battle','campaign','hak','thomas',
       'tyrotaronus','apolinothanatus','nt3','front']
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
parts=["/* BUILT FILE: js/battle/*.js packed by tools/bundle_battle.py. Edit those files, then run it again. */\n(()=>{'use strict';\n"]
for n in ORDER:
    src=open(os.path.join(root,'js','battle',n+'.js'),encoding='utf-8').read()
    if src.startswith("'use strict';"):src=src[len("'use strict';"):]
    parts.append(f"\n/* ===== js/battle/{n}.js ===== */\n{src}\n")
parts.append("})();\n")
out=os.path.join(root,'js','battle.bundle.js')
open(out,'w',encoding='utf-8').write(''.join(parts))
print(out,sum(len(p) for p in parts),'bytes')
