# NOSTRA TACTICS 3 — main menu

The front end of Nostra Tactics 3, styled as a 2004 console title (©2004 NOSTRAVECTOR). It follows the Nostra Tactics 2 main menu and is built on that game's WebGL 2 renderer. Darius Ancin, President of the Human Federation of Sol, stands on the holographic war table with his hands held together before his chest, fingertips to fingertips, as he did on the black ship's bridge at the end of Nostra Tactics 2. Around him stand the same four battle standards as in Nostra Tactics 2: CAMPAIGN, FREE, OPTIONS and CODEX. Nostra Tactics 3 is darker than its predecessor: the interface is blood red, the standards are black with a red middle, and behind the table rises the Bastion of Carax.

This is the main menu, the campaign select, Free mode with its first battle, Options and the Codex. CAMPAIGN opens the list of campaigns, FREE the list of characters, OPTIONS the settings and CODEX the entries on Darius Ancin and the characters you can play. Each campaign opens a placeholder that says it is not built yet, with Back to return. In Free mode each character can fight one test battle, The Expedition of Aridaxx, on Nostra Tactics 2's battle engine (see Battles).

## Run it

Open `index.html` in a browser. It needs no build step. It works from disk, but the menu theme plays more reliably from a web server.

Controls: arrow keys and Enter, mouse, touch, or a gamepad (D-pad or stick, A to confirm, B to go back). Esc goes back, and from the main menu it returns to the title.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page: the menu's canvas and the battle's (`#tvb`, over it while a battle runs), the scripts in load order |
| `js/menu.js` | Title, main menu, campaign select, Free mode (characters, then a battle and an army), Options, Codex and placeholder screens: input, layout, HUD, flow, settings and campaign progress |
| `js/battle/` | Nostra Tactics 2's battle engine, and what this game adds to it: `nt3.js` (the new characters in battle, the test unlocks and The Expedition of Aridaxx) and `front.js` (the battle's frame loop, input and HUD pieces, and `NT3Battle.open`) |
| `js/battle.bundle.js` | **Built file**: `js/battle/` packed into one script, which `js/menu.js` loads the first time a battle is chosen. Rebuild it with `python3 tools/bundle_battle.py` after changing anything in `js/battle/` |
| `tools/bundle_battle.py` | Packs `js/battle/` into `js/battle.bundle.js` |
| `assets/music/hakA.mp3`, `assets/pre_battle_theme.mp3` | The Expedition's battle music (Nostra Tactics 2's Siege of Aridaxx) and the briefing's "Under Fire" |
| `js/lines.js` | Haksal Chompjak's and Josiah Richards's combat lines, new to this game, with the files their recordings will be (see Combat dialogue) |
| `js/combat.js` | What battles will use, from Nostra Tactics 2: the difficulties (`DIFFS`) and the playable characters' combat dialogue (`DLG`, `MEET_VS`, `RETREAT`, `VOICE`) |
| `js/codex.js` | The Codex entries (`CODEX`) |
| `js/scene.js` | The war table, the standards, the character on the table and the 2004 picture pipeline (bloom, 15-bit dither, CRT); `S.load(id)` fetches `assets/<id>.js` the first time a model is wanted |
| `js/rig.js` | Rigs a model from its own mesh and poses it; `Pose.steeple` is Darius's hands-together pose |
| `js/gl.js`, `js/textures.js` | WebGL 2 helpers, mesh builders and the painted textures (the sky over Carax, the Bastion and its avenue, banners, deck) |
| `js/audio.js` | The menu theme, the synthesised menu sounds, and `Sound.say(src)` for the recorded lines |
| `assets/voice/` | Recorded combat lines: from Nostra Tactics 2, the Wanderer's, Darius Ancin's, Hak Chompjak V's, Timpur IV's, a Timpur soldier's and Rowan Pike's; new to this game, Josiah Richards's (`richards_*`) |
| `assets/darius.js`, `assets/wanderer.js` | Darius Ancin and the Wanderer, the two playable characters from the start, as in Nostra Tactics 2 (Darius with his black hair) |
| `assets/haksal.js`, `assets/richards.js` | Haksal Chompjak and Josiah Richards, the two secret characters (see Free mode) |
| `assets/*.js` (the rest) | Every other Nostra Tactics 2 model, kept for when they are needed (see Models) |
| `assets/ui.js` | Logo art and fonts: NOSTRA and TACTICS from Nostra Tactics 2, and the new red chrome 3 |
| `assets/main_menu_theme.mp3` | The menu theme (see Music) |
| `tools/digit.py` | Draws the red chrome 3 (`python3 tools/digit.py 3 out.png`; needs numpy, scipy, shapely and Pillow) |
| `tools/redlogo.py` | Recolours the blue glow of the NOSTRA and TACTICS logo pieces to blood red (needs numpy and Pillow) |
| `tools/characters/` | How `haksal.js` and `richards.js` were made from their GLBs (see Models) |

## What changed from Nostra Tactics 2

- The hero is Darius Ancin in his `steeple` pose, in place of Thomas Hawthorne.
- The logo reads NOSTRA TACTICS 3. The 3 is drawn to match the Nostra Tactics 2 logo's 2: the same 38-pixel stroke with 45° chamfers, the same bevel and the same red glow.
- The copyright line reads ©2004 NOSTRAVECTOR.
- Everything blue is now blood red: the HUD plates, text outlines and description bar, the logo glow, the lights on the table, the hexes of the war table and the screen flash.
- The standards are black glass with a red middle. The selected one burns bright red with a red edge; the others are a dark red.
- The backdrop is the Bastion of Carax from Nostra Tactics 2's Carax battle: a black tower of five stepped floors with red slits, iron ledges and corner spikes, crowned by a spire with a burning red light. An avenue of gold-capped obelisks and red braziers leads to it between red-lit Grek halls and grey rock split by orange forge-cracks. Above it hangs the black hole Sagittarius A*, with its tilted accretion disc and lensed arc, in a red sky.
- The campaigns have no battles yet. Options and the Codex work as they did in Nostra Tactics 2 (see below).
- Darius's hair is black, as it is in Nostra Tactics 2's final model (he is in his forties): `assets/darius.js` is that file, with the same mesh as before and only the hair repainted.
- `RIG_FIX.darius` in `js/rig.js`: in Darius's model his hands are fused to his thighs, so the automatic rigging took the outside of each thigh with the hand, and the thighs opened up when he raised his hands. Below the hip, everything inside x = .13 now stays with the leg.

## Options

The same settings, choices and defaults as Nostra Tactics 2, listed in `OPTS` at the top of `js/menu.js`: Difficulty (Explorer, Easy, Medium, Hard, Extreme, Brutal and Hell, Medium by default, with what each means shown under the list), Music volume, Effects volume, Picture and, on a computer, Screen shape (4:3 or Wide) and Back; on a phone or tablet, Full screen in place of the last two. The only change is the name of the first Picture setting, 2004 TV, after this game's year (Nostra Tactics 2 called it 2003 TV). Sharp and Pixels are as they were.

Settings are kept in local storage under `nostra-tactics-3-settings`, as `{"music":6,"sfx":8,"tv":0,"wide":0,"diff":2}`. The difficulties themselves, with what each does to a battle, are `DIFFS` in `js/combat.js`, for when battles are built.

## Codex

The Codex holds Darius Ancin and the characters you can play, nobody else: the Wanderer, Darius Ancin, and the two secret characters once each is unlocked (hidden until then, and marked NEW, as in Free mode). The entries are in `CODEX` in `js/codex.js`, in Nostra Tactics 2's format: a profile page of facts and a quote, then pages of text. The chosen character is beamed onto the war table and turns slowly while you read, as in Nostra Tactics 2.

| Entry | Source |
| --- | --- |
| The Wanderer | New: Nostra Tactics 2 had no entry for them, so it is drawn from its campaigns (the road outside Ad-Nostra, the ice, the war across Sol, the black ship at Carax) |
| Darius Ancin | Nostra Tactics 2's entry, word for word |
| Haksal Chompjak | From the Cheafpicfiction wiki's Emperor Haksal Chompjak I: the 150th Chompy Emperor, of the Later Chompy Empire, born on Aridaxx in 2800 AD (the wiki says 2700; this game says 2800). His weapon is still Free mode's amethyst crown |
| Josiah Richards | From Nostra Tactics 1, Ad-Nostra and Sendai: Cabinet Secretary from 2024 to 2025, Prime Minister in 2025, and from 2025 the Prime Secretary, the two offices merged into one. A page on Sendai, 2018, after that game's canon ending (Chapter 4A, Sendai Hospital): this timeline's Josiah Richards, a civil servant hunting Tajiri Juko, loses his chains and breaks down, and the Prime Secretary watches from the corridor and slowly claps; that Josiah died in 2047. It has no quote yet |

## Combat dialogue

The characters say Nostra Tactics 2's combat lines, word for word, in their recorded voices. They are in `js/combat.js`: `DLG` (the line they open a battle with, meet an officer with, call their Latent Power with, fell an officer with, say when badly hurt, and say on winning and losing), `MEET_VS` (the lines they choose from when they stop someone) and `RETREAT` (what they say when they fall back). `VOICE` lists each recorded line with its file in `assets/voice` and how long it runs, as in Nostra Tactics 2, and `Sound.say(src)` plays one at the Effects volume. `Combat.line('darius','ko')` picks one of a character's lines with its recording.

The Wanderer and Darius Ancin have 11 recorded lines each. Haksal Chompjak and Josiah Richards had no lines in Nostra Tactics 2, so theirs are new, in `js/lines.js` (Haksal 5; Josiah 27, with several openings, Latent Power calls, knockouts, wins and losses, picked at random), which both pages read. Four of Haksal's are his own words from the Cheafpicfiction wiki, and his line about his brother Zakal is new; Josiah's are all new.

**Josiah's lines are all recorded**: `assets/voice/richards_1.mp3` to `richards_17.mp3`, `richards_meet_1` to `7` and `richards_retreat_1` to `3`, with their real running times in `js/lines.js`. **Haksal has five lines, all recorded**: his opening ("We must pacify this universe from all evil!", `haksal_1`), meeting someone ("You are in the presence of the Great Emperor.", `haksal_2`), his Latent Power ("Your fate is sealed!", `haksal_3`), badly hurt ("Zakal, brother... I have not avenged you yet. Not yet.", `haksal_6`) and stopping someone ("I will enjoy killing you intruders!", `haksal_meet_1`). He has no knockout, win, losing or retreat lines of his own; when he falls back he uses his army's. A new line needs its recording in `assets/voice/` and its real running time in `js/lines.js`.

In Free mode, choosing a character, they say the line they open a battle with, and it is shown on the battle screen. In battle itself the characters speak Nostra Tactics 2's own copy of these lines (`js/battle/battle.js`).

## Free mode

Nostra Tactics 3 is a new game, so it starts with two characters: **the Wanderer** (Exploration Division, survival knife) and **Darius Ancin** (President of the Human Federation of Sol, hard-light shield and baton). They are listed in `CHARS` at the top of `js/menu.js`, with their weapon, a line about how they fight, and Attack, Reach, Speed and Defence, all as in Nostra Tactics 2.

**For testing, every character is unlocked**, the two secret ones too, in Free mode and the Codex: `TEST_UNLOCK_ALL` at the top of `js/menu.js`. Set it to `false` to bring back the unlocks below.

There are two secret characters. Neither is listed at all until he is unlocked, and each is then marked NEW:

| Character | Unlocked | Weapon | Attack, Reach, Speed, Defence |
| --- | --- | --- | --- |
| **Haksal Chompjak**, Emperor Haksal I, son of Hak Chompjak V, of the Later Chompy Empire (born 2800 AD) | When all six campaigns are open: Human, Erisian, Chompy, Timpur and Grek finished, so Catharsis appears | The amethyst crown: shards at range, a wall of them when cornered | .76, .70, .44, .66 |
| **Josiah Richards**, the Prime Secretary | When all six campaigns are finished, Catharsis included | Golden chains: his word, made solid | .68, .96, .50, .60 |

Their weapons, lines and stats are a first draft, all in their entries in `CHARS`. There, `secret:'open'` hides a character until every campaign is open, and `secret:'won'` until every campaign is finished. Both stand on the table as they were modelled: Haksal's cape and Josiah's shirt tear when their arms move. With four characters listed, Free mode packs its lines a little closer so Back stays clear of the footer.

The chosen character is beamed onto the war table in a flash of red; the Wanderer's model is fetched the first time he is chosen. Darius holds his hands together; the Wanderer stands as he was modelled, because bending his bulky suit tears it at the shoulders. Choosing a character says the line they open a battle with and opens the battle screen: The Expedition of Aridaxx, the two armies to fight for (Federation or Chompy Empire), what that character does in the chosen army, and Back. Choosing an army opens the battle, on the same page (see Battles); when it is over, or you back out of the briefing, you come back to Free mode on the same character. (`index.html#free=<character>` also opens straight on Free mode, on that character.) Going back to the main menu beams Darius back in.

## Battles

Battles are Nostra Tactics 2's, run on its own engine: the briefing (map, EQUIPMENT, CONDITIONS, UNIT INFO and INTRODUCTION), and the fighting, with its officers' AI, morale, beacons, orders, Latent Power and K.O. count. Battles run inside `index.html`. The first time a battle is chosen, `js/menu.js` fetches `js/battle.bundle.js` (about 1.2 MB: every file in `js/battle/`, packed into one scope by `tools/bundle_battle.py`, so that the engine's own `Sound`, `makeScene`, `CODEX`, `DIFFS` and the rest never meet the menu's), then calls `NT3Battle.open({b, who, army, exit})`, which goes straight to the battle's briefing on its own canvas (`#tvb`) laid over the menu's. While it runs the menu draws nothing, takes no input and its music is paused; `exit()` brings the menu back, on Free mode. Models the menu has already fetched are not fetched again (the two share `CASTDATA`). The files in `js/battle/` are Nostra Tactics 2's (github.com/YCPDZN/nostra-tactics-2-nostravector-spinoff, as of its pull request #70), with only these changes: `scene.js` puts Darius on the war table behind the loading screen and uses the menu's `CASTDATA`, `rig.js` has this game's rig fixes for Darius and Haksal, and `campaign.js` keeps its saves under `nostra-tactics-3-battle-…`, has `quick()` to go straight to one battle, and goes back to this game's Free mode wherever it would have shown its own. `front.js` is Nostra Tactics 2's `menu.js` without its title, menu, Options and Codex, and uses this game's settings (difficulty, volumes, picture).

The battle is blood red, like the menu: `front.js` lends the battle this game's red HUD pieces (plates, buttons, highlights, chrome lettering), every blue of the briefing's and the battle's HUD in `campaign.js` and `battle.js` is turned to the matching red, and the briefing's war table (`textures.js`, this game's table), the room behind it and the map's edges (`stage.js`) are red too. Only the colours that tell the armies apart stay as they were: blue for your army, red for the enemy and yellow for a third, on the map, the morale bar, the unit lists and the portraits. The battlefield itself (Alphinos) is unchanged. The battle engine also hears Haksal's and Josiah's lines (`battle.js` reads `NT3_VOICE` from `js/lines.js`).

As in Nostra Tactics 2, a character plays where Free mode places them: as the army's commander, at the head of their own force, as a sub-officer under the commander, or crossing over from the other army, whose force then passes to their first officer. In battle, an officer whose commander falls takes over his force, ring by ring, and shouts as he does (`rally` in the battle).

Haksal belongs to the Later Chompy Empire (he was born in 2800 AD), so he is on no field of the 2100s unless you play him: then he joins either army as a sub-officer, as Josiah Richards does.

**The Expedition of Aridaxx** (`BATTLES.expedition` in `js/battle/nt3.js`) is a test battle on the field of Nostra Tactics 2's Battle of Aridaxx (`aridaxxT`): Alphinos, the gate, the avenue and the keep, with that battle's beacons, clock and music. Its story is a placeholder.

| Army | Commander | Units |
| --- | --- | --- |
| Federation (the expedition, at the gate) | Darius Ancin, with Rowan Pike, Nell Avery and Joss Carver | The Wanderer, Mira Solberg, Tomas Vega, Ingrid Holm |
| Chompy Empire (the avenue and the keep) | Hak Chompjak V, with Kiv, Zhar and Ulma Chompjak | Vexan, Timpur IV and Tribune Kassial, Marshal Haplok, Druna, Kelmak, Suvri, Talmax |

For the Federation, beat Hak Chompjak V; for the Chompy Empire, beat Darius Ancin; either way, before 30 minutes are up. Haksal Chompjak and Josiah Richards join whichever army you choose as sub-officers under its commander.

In battle Haksal fights with Eris's frost moves in amethyst (latent power: Wall of Amethyst) and Josiah Richards with golden chains; their gear is their `CHARS` entry.

**Josiah Richards's golden chains** are a moveset nobody else has, his own poses (`STYLE.chains` in `js/battle/nt3.js`) and his own strikes (`lash`, `chain`, `bind` and the `chains` branches of `charge`, `latent` and `latentEnd` in `js/battle/battle.js`). He keeps his left hand behind his back throughout.

| Move | What it does |
| --- | --- |
| Attack 1 and 2 | A chain lashed out ahead, 6.5 metres, across and back: it hits everyone along it |
| Attack 3 | A chain thrown 9 metres that binds the nearest one ahead and yanks them in to him |
| Attack 4 | A full turn with eight chains out round him: everyone close is thrown into the air |
| Charge: Binding Decree | He closes his raised hand, and chains come up out of the ground round the six nearest enemies within 12 metres and hold them for 2 seconds |
| Latent Power: It Is Said | For 2.8 seconds chains come down out of the sky onto everyone within 16 metres, bind them and drag them towards him; when it ends the chains tighten, and everyone still bound is crushed and thrown |

Anyone held in his chains glows gold, not the blue of Eris's ice. When he fights as an officer and you are not playing him, a chain lashes out with each of his strikes. They speak their recorded lines from `js/lines.js`. Haksal's cape and Josiah's shirt can tear when they swing.

## Models

Nostra Tactics 2's characters are not playable in this game, but their models are all in `assets/`, unchanged, for when they are needed. They are hidden: no screen lists them. Nothing loads them unless asked: `S.load('<id>')` in `js/scene.js` fetches `assets/<id>.js`, and each file sets `CASTDATA['<id>']`, where `<id>` is the file's name.

| Kind | Models |
| --- | --- |
| Characters | `alexia`, `charon`, `croxian`, `draven`, `hak`, `hawthorneC`, `ines`, `james`, `josiah`, `josiah2`, `khazglar`, `kizna`, `malia`, `nico`, `nyrexia`, `orion`, `orionE`, `orionY`, `talina`, `talinaP`, `thomas`, `thomasY`, `traveller`, `vishara`, `zark` |
| Rank and file | `trooper`, `chompy`, `chompyf`, `erisian`, `erisianf`, `grek`, `grekf`, `cathalien` |
| Machines | `hunter`, `warden` |
| From Hak Chompjak V's campaign | `hakP` (Hak in 1826), `sevirrus` (Hak in the Armor of Lord Sevirrus), `jakal` (Jakal Chompjak XVI), `hanaxa`, `aniz`, `jazmak`, `arixal`, `damix`, `timpur` (Timpur IV) |
| Its rank and file | `cultist`, `cultistf` (the Cult of Zark), `tared` (Timpur soldier) |
| Vectors | `tyrotaronus`, `apolinothanatus` |

Two files were changed only in how they declare their data, so that they load like the rest: Thomas Hawthorne's `hawthorne.js` is `thomas.js` here (Nostra Tactics 2 knew him as `thomas`), and `orion.js` sets `CASTDATA.orion`. In Nostra Tactics 2 the two were loaded at start as `HERO` and `ORION`. Per-character rig fixes for Hak, Vishara and her sisters, and Draven are still in `js/rig.js`, and so are those for the models brought over from Hak Chompjak V's campaign: Hanaxa rigs as Vishara, Aniz with her gown, Jakal and Jazmak as Hak, and the two Vectors with no weapon. Jakal's removable crown (Nostra Tactics 2's 18th bone) was not brought over: here his crown moves with his head.

`haksal.js` was reduced from `haksal.glb` (Tripo, 4.7 million triangles) to 11,486 triangles, keeping its own 1024px texture, the way Nostra Tactics 2 made Sevirrus. In `tools/characters/`: `python3 haksal_big.py haksal.glb`, `node simplify.mjs /tmp/conv_haksal 11500 2`, `python3 pack_haksal.py ../../assets` (needs numpy and Pillow, and `npm install meshoptimizer`). He is rigged with `RIG_FIX.haksal={noWeap:1}`, so the points of his crown are never taken for a weapon.

`richards.js` (Josiah Richards) was made the same way from `the_prime_secretary.glb` (Tripo, 2 million triangles) to 11,500 triangles, in one step: `python3 tripo.py richards the_prime_secretary.glb 1.80 "Josiah Richards, the Prime Secretary" --tint .95,.95,1`. `tripo.py` does all three of Haksal's steps for any single-mesh Tripo model. He needs no rig fix.

## Campaigns

There are six campaigns, listed in `CAMPS` at the top of `js/menu.js`:

| Campaign | Opens |
| --- | --- |
| Human | From the start |
| Erisian | From the start |
| Chompy | When Human and Erisian are finished |
| Timpur | When Chompy is finished |
| Grek | When Timpur is finished |
| Catharsis | When all five are finished. Until then it is not listed at all. |

A locked campaign shows a padlock and what has to be finished to open it; choosing it buzzes and shakes the row. A finished campaign is marked COMPLETE, and Catharsis is marked NEW when it first appears. From the main menu the list starts on the first campaign that is open and not yet finished.

Progress is kept in local storage under `nostra-tactics-3-progress` as `{"won":["human","erisian",...]}`. Nothing can finish a campaign yet, so to try the unlocks, run `NT3.finish('human','erisian')` in the browser console (or `NT3.finish('human','erisian','chompy','timpur','grek')` to reveal Catharsis, and Haksal Chompjak in Free mode; add `'catharsis'` to unlock Josiah Richards too), and `NT3.reset()` to start over.

## Music

`assets/main_menu_theme.mp3` is Nostra Tactics 3's main menu theme, "The Catharsis" by cheafpicproductions (3:29, looped). To change it, replace the file and keep the same name.
