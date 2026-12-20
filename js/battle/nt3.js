'use strict';
/* ---------- NOSTRA TACTICS 3: what this game adds to Nostra Tactics 2's battle engine (the other files in js/battle/, from
   github.com/YCPDZN/nostra-tactics-2-nostravector-spinoff). Loaded after them and before js/battle/front.js.
   - Nostra Tactics 3's two new characters in battle: Haksal Chompjak and Josiah Richards, the Prime Secretary (who fights with golden
     chains, a moveset of his own), with their lines
     (js/lines.js). Haksal is of the Later Chompy Empire (born 2800 AD), so he is on no field of the 2100s unless he is played
   - for testing, every character is unlocked
   - THE EXPEDITION OF ARIDAXX, a test battle for Free mode, on the field of Nostra Tactics 2's Battle of Aridaxx (thomas.js,
     BATTLES.aridaxxT): Alphinos, its gate, the avenue and the keep of the Chompjaks. Its unit info, its officers' AI, and an
     officer taking over a fallen commander's force are all Nostra Tactics 2's, unchanged ---------- */

/* ---- Haksal Chompjak and Josiah Richards: their bodies, their soldiers, how they fight (their weapons and stats are js/menu.js's CHARS) ---- */
Object.assign(OFFICER_MODEL,{'Haksal Chompjak':['haksal','150th Emperor of the Chompy Empire'],'Josiah Richards':['richards','The Prime Secretary']});
/* Haksal's men are Chompy, as his father's are */
RACE_OF.haksal='chompy';
/* the amethyst crown: shards flung at range and a wall of them when he is cornered, with the moves of Eris's frost in amethyst */
STYLE.amethyst={...STYLE.frost,lp:'Wall of Amethyst',col:[.95,.45,1.45]};STYLE_BASE.amethyst='frost';STYLE_OF.haksal='amethyst';
/* Josiah Richards fights with golden chains, a moveset nobody else has (its strikes, charge and Latent Power are in battle.js: lash, chain,
   bind, and sn==='chains' in charge, latent and latentEnd). He keeps his left hand behind his back throughout, as a civil servant would.
   Attack: two lashes across and back, a chain that binds the nearest one ahead and yanks them in, and a full turn with every chain out.
   Charge, Binding Decree: chains come up out of the ground round the six nearest enemies and hold them.
   Latent Power, It Is Said: chains come down out of the sky onto everyone round him and drag them in; at the end they tighten, and
   everyone still bound is crushed and thrown */
const richardsBehind=p=>{A_(p,'lUp',.5,0,.12);A_(p,'lFore',-1.25)};
STYLE.chains={lp:'It Is Said',col:[1.65,1.22,.40],
 hits:[{at:.36,chain:{len:6.5,w:1.2,mul:1,kb:2.5},sw:[.35,-.3]},{at:.36,chain:{len:6.5,w:1.2,mul:1,kb:2.5},sw:[-.3,.35]},
  {at:.42,chain:{len:9,w:1,mul:1.2,pull:10,frz:.6}},{at:.4,chain:{len:4.8,ring:1,mul:1.25,kb:6,up:6},sw:[0,6.2832],long:1.3}],
 atk(p,i,k){stance(p,.45);richardsBehind(p);[
   ()=>kf(p,k,[['rUp',[-1.15,0,-1.15],[-1.3,0,.3]],['rFore',[-.55,0,0],[-.05,0,0]],['chest',[0,.5,0],[0,-.45,0]]]),
   ()=>kf(p,k,[['rUp',[-1.3,0,.3],[-1.15,0,-1.2]],['rFore',[-.2,0,0],[-.05,0,0]],['chest',[0,-.45,0],[0,.5,0]]]),
   ()=>{const u=k<.42?sstep(0,.42,k):1-sstep(.42,1,k);A_(p,'rUp',lerp(-.6,-1.6,u),0,-.1);A_(p,'rFore',lerp(-1.1,0,u));A_(p,'spine',lerp(-.12,.18,u));A_(p,'head',-.05)},
   ()=>{const e=sstep(0,.3,k)*(1-sstep(.85,1,k));A_(p,'rUp',-.35*e,0,-1.45*e);A_(p,'rFore',-.1);A_(p,'spine',.08*e)}][i]()},
 chg(p,k){stance(p,.4);richardsBehind(p);kf(p,k,[['rUp',[-1.1,0,-.25],[-2.5,0,-.15]],['rFore',[-1.2,0,0],[-.25,0,0]],['head',[0,0,0],[-.18,0,0]]])},
 lpPose(p,t){stance(p,.3);const w=.08*Math.sin(t*5);A_(p,'rUp',-2.6,0,-.55+w);A_(p,'rFore',-.15);A_(p,'lUp',-2.6,0,.55-w);A_(p,'lFore',-.15);A_(p,'head',-.28);A_(p,'spine',-.06)}};
STYLE_OF.richards='chains';
XGEAR.haksal={weapon:'The amethyst crown',about:'Its crystals answer him: shards flung at range, and a wall of them when he is cornered. His armour is heavy, so he is slow to turn.',
 stats:[['Attack',.76],['Reach',.70],['Speed',.44],['Defence',.66]]};
XGEAR.richards={weapon:'Golden chains',about:'His word, made into golden chains. They lash out, bind whoever they touch and drag them to him, and when he speaks they fall from the sky.',
 stats:[['Attack',.68],['Reach',.96],['Speed',.50],['Defence',.60]]};
SPEAKERS.haksal='HAKSAL CHOMPJAK';SPEAKERS.richards='JOSIAH RICHARDS';
/* what they say (js/lines.js): when played, when they stop someone, and as they fall back; the recordings are VOICE in battle.js */
Object.assign(XDLG,NT3_DLG);
for(const k in NT3_LINES){XMEET_VS[k]={'*':NT3_LINES[k].meetVs.map(l=>l[0])};if(NT3_LINES[k].retreat.length)XFALL[k]=NT3_LINES[k].retreat.map(l=>l[0])}
/* Free mode names its guests from the Codex: their Nostra Tactics 3 entries, in short */
CODEX.push(
 {who:'haksal',name:'HAKSAL CHOMPJAK',rank:'150th Emperor of the Chompy Empire',brief:'Emperor Haksal I, of the Later Chompy Empire.',
  pages:[{h:'THE LATER CHOMPY EMPIRE',p:['Haksal Chompjak, son of Hak Chompjak V, was born on Aridaxx in 2800 AD. He became Emperor Haksal I, the 150th Chompy Emperor.']}]},
 {who:'richards',name:'JOSIAH RICHARDS',rank:'The Prime Secretary',brief:'What he says comes to pass.',
  pages:[{h:'THE PRIME SECRETARY',p:['Josiah Richards was Cabinet Secretary from 2024 to 2025 and Prime Minister in 2025, and that year became the Prime Secretary, both offices in one. His weapon is his word.']}]});

/* ---- for testing, everyone is unlocked: Darius Ancin and the Wanderer, and the two secret characters too ---- */
for(const k in UNLOCKS)UNLOCKS[k]=[()=>true,'Unlocked for testing.'];
UNLOCKS.haksal=[()=>true,'Unlocked for testing.'];UNLOCKS.richards=[()=>true,'Unlocked for testing.'];
UNLOCK_NAME.haksal='HAKSAL CHOMPJAK';UNLOCK_NAME.richards='JOSIAH RICHARDS';

/* ---- THE EXPEDITION OF ARIDAXX. The Battle of Aridaxx's field, its beacons and its places: the expedition where Terra Imperia
   landed (the gate, to the south), the Chompy Empire where the coalition stood (the avenue and the keep, to the north). Vexan's guard
   stands where Am-Grek stood, Timpur IV where Lord Zark did, and the captains of Aridaxx hold the avenue.
   Every commander's officers are listed in the order they take over his force if he falls (battle.js heirOf, takeOver) ---- */
BATTLES.expedition={name:'THE EXPEDITION OF ARIDAXX',title:'The Expedition of Aridaxx',when:'ALPHINOS, ARIDAXX \u00b7 TEST BATTLE',set:'alphinos',music:'hakA',
 clock:"30'00\"00",clockName:'The Chompy fleet arrives over Aridaxx in',place:'Alphinos',
 blue:'Human Federation of Sol',red:'The Chompy Empire',lists:['The Federation','The Chompy Empire'],key:['Federation','Chompy Empire'],
 units:[
  {side:'b',army:'fed',name:'Darius Ancin',rank:'President of the Federation',pos:[0,.80],lead:1,you:1,model:'darius',morale:9,troops:1.6,officers:['Rowan Pike','Nell Avery','Joss Carver']},
  {side:'b',army:'fed',name:'The Wanderer',rank:'Exploration Division',pos:[-.18,.72],model:'wanderer',morale:7,troops:.9,officers:['Piet Lund']},
  {side:'b',army:'fed',name:'Mira Solberg',rank:'Lieutenant',pos:[.18,.72],model:'trooper',morale:5,troops:1,officers:['Ana Reis']},
  {side:'b',army:'fed',name:'Tomas Vega',rank:'Sergeant',pos:[-.36,.62],model:'trooper',morale:4,troops:.9,officers:['Abel Frost']},
  {side:'b',army:'fed',name:'Ingrid Holm',rank:'Sergeant',pos:[.36,.62],model:'trooper',morale:4,troops:.9,officers:['Lena Marsh']},
  ICH({name:'Hak Chompjak V',rank:'Emperor of the Chompy Empire',pos:[0,-.50],lead:1,model:'hak',morale:9,troops:1.6,officers:['Kiv Chompjak','Zhar Chompjak','Ulma Chompjak']}),
  ICH({name:'Vexan',rank:'Captain of the Imperial Guard',pos:[-.34,-.40],model:'chompy',morale:7,troops:1.3,officers:['Orrik']}),
  HAKTI({side:'r',pos:[.34,-.40],morale:8,troops:1.2,officers:['Legate Isharo','Legate Veyren']}),
  TIMP({side:'r',name:'Tribune Kassial',sub:'Timpur IV',rank:'Tribune of the Republic Guard',pos:[.62,-.34],model:'tared',morale:5,troops:1}),
  ICH({name:'Marshal Haplok',rank:'Marshal of the Chompy Empire',pos:[-.60,-.30],model:'chompy',morale:6,troops:1.1,officers:['Brannix']}),
  ICH({name:'Druna',rank:'Captain of the Imperial Guard',pos:[0,.20],model:'chompyf',morale:5,troops:.9}),
  ICH({name:'Kelmak',rank:'Captain of Aridaxx',pos:[.40,.10],model:'chompy',morale:5,troops:.9}),
  ICH({name:'Suvri',rank:'Captain of Aridaxx',pos:[-.40,.10],model:'chompyf',morale:5,troops:.9}),
  ICH({name:'Talmax',rank:'Captain of the Gate',pos:[0,.45],model:'chompy',morale:4,troops:.8,officers:['Oska']})],
 beacons:[[-.30,.80,1],[.30,.80,1],[-.62,-.10,0],[.62,-.10,0],[-.40,-.42,0],[.40,-.42,0],[0,-.64,0],[0,.30,0]],
 victory:['Defeat Hak Chompjak V, Emperor of the Chompy Empire.'],
 leadWin:'Hak Chompjak V goes down on one knee before the keep of Alphinos. The Chompy Empire\u2019s line breaks, and the expedition holds the avenue.',
 defeat:['You fall.','The Chompy fleet arrives over Aridaxx.'],
 intro:['A test battle for Nostra Tactics 3, on Nostra Tactics 2\u2019s field at Alphinos: the gate, the long avenue and the keep of the Chompjaks on its hill.',
  'President Darius Ancin has brought a Federation expedition to Aridaxx, with the wanderer beside him. The Chompy Empire meets it on the avenue: Emperor Hak Chompjak V, the captains of Aridaxx and the legions of Timpur.',
  'Break their line, march up the avenue and bring down Hak Chompjak V before the Chompy fleet arrives over Aridaxx.'],
 /* what an officer shouts as he takes over a fallen commander's force (the rest say Nostra Tactics 2's 'Rally to me! I lead now!') */
 rally:{'Rowan Pike':'The President is down! Federation, on me! I have the expedition now!','Kiv Chompjak':'The Emperor has fallen! Alphinos, to me!',
  'Orrik':'The captain is down! Guard, form on me!','Legate Isharo':'The First Consul has fallen! Legions of the Republic, hold with me!'}};

/* Free mode: one battle for each army, that army on the player's side (blue), as Nostra Tactics 2 does it (campaign.js FREEB and SIDE) */
BATTLES.expedition_f=FREEB({...BATTLES.expedition});
BATTLES.expedition_r=SIDE(BATTLES.expedition,'r',{music:'hakA',rally:BATTLES.expedition.rally,
 victory:['Defeat Darius Ancin, President of the Human Federation of Sol.'],
 leadWin:'Darius Ancin falls on the avenue of Alphinos. The expedition breaks, and its dropships lift off from the gate half empty.',
 defeat:['You fall.','The Federation\u2019s second wave lands at the gate.'],clockName:'The Federation\u2019s second wave lands in',
 intro:['A test battle for Nostra Tactics 3, on Nostra Tactics 2\u2019s field at Alphinos: the gate, the long avenue and the keep of the Chompjaks on its hill.',
  'A Federation expedition under President Darius Ancin has landed at the gate of Alphinos, with the wanderer beside him. You hold the avenue for the Chompy Empire with Emperor Hak Chompjak V, the captains of Aridaxx and the legions of Timpur.',
  'Throw the expedition back from the keep, and bring down Darius Ancin before the Federation\u2019s second wave lands.']});
XFREE.push({key:'expedition',name:BATTLES.expedition.name,
 sides:[{n:'FEDERATION',t:'the Federation expedition',army:'fed',key:'expedition_f',col:'#6db4ff'},{n:'CHOMPY EMPIRE',t:'the Chompy Empire',army:'chompy',key:'expedition_r',col:'#ff8070'}]});
