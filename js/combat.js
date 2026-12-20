'use strict';
/* What battles will use, carried over from Nostra Tactics 2 (github.com/YCPDZN/nostra-tactics-2-nostravector-spinoff, js/battle.js):
   the difficulties chosen in Options, and the playable characters' combat dialogue with their recorded voices (assets/voice).
   The lines, the file names and the running times are Nostra Tactics 2's, unchanged. */

/* ---------- difficulty: chosen in Options (cfg.diff), fixed for a battle when it starts ----------
   taken: damage you take. foe: how much tougher the other armies are (every blow they take is divided by it, from you or your allies).
   pace: the wait between enemy attacks (under 1 is quicker). heal: what a ration pack restores. drop: how often ration packs fall.
   gauge: how fast Latent Power fills. noFall: you cannot be beaten in battle (the battle can still be lost another way) */
const DIFFS=[
 {n:'EXPLORER',d:'For the story. Light fighting, and you cannot fall.',taken:.25,foe:.55,pace:1.5,heal:2,drop:2,gauge:1.5,noFall:1},
 {n:'EASY',d:'Enemies hit softer and fall faster.',taken:.55,foe:.8,pace:1.2,heal:1.5,drop:1.5,gauge:1.25},
 {n:'MEDIUM',d:'The standard challenge.',taken:1,foe:1,pace:1,heal:1,drop:1,gauge:1},
 {n:'HARD',d:'Enemies hit harder, last longer and attack sooner.',taken:1.45,foe:1.3,pace:.85,heal:.8,drop:.8,gauge:.9},
 {n:'EXTREME',d:'Tougher, quicker enemies. Fewer ration packs.',taken:2,foe:1.65,pace:.72,heal:.6,drop:.6,gauge:.8},
 {n:'BRUTAL',d:'Every officer is a real fight. Healing is scarce.',taken:2.7,foe:2.1,pace:.6,heal:.45,drop:.4,gauge:.7},
 {n:'HELL',d:'A few blows will finish you. Almost no healing.',taken:3.6,foe:2.8,pace:.5,heal:.3,drop:.25,gauge:.6}];
/* the menu keeps DIFF.i in step with its saved setting */
const DIFF_DEFAULT=2,DIFF={i:DIFF_DEFAULT},diffIndex=()=>DIFFS[DIFF.i]?DIFF.i:DIFF_DEFAULT;

/* ---------- combat dialogue ----------
   DLG: what each character says in a fight. open: at the start. meet: when they stop an enemy officer. latent: their Latent Power attack.
   ko: on felling an officer (one at random). low: when badly hurt. win and lose: at the end.
   MEET_VS: the lines they choose from when they stop someone ('*': said to anyone), never the same one twice in a battle.
   RETREAT: what they say when they fall back. Haksal Chompjak and Josiah Richards had no lines in Nostra Tactics 2: theirs are new,
   in js/lines.js, and added at the end of this file. */
const DLG={
 wanderer:{open:'I do not know where I came from. I know where I am going.',meet:'Everyone wants something from me. Get in line.',latent:'Try and keep up!',ko:['Stay down.','You should have let me pass.'],low:'I have outrun worse than you. I will outrun you too.',win:'Still breathing. Still moving.',lose:'So this... is where the road ends...'},
 darius:{open:'We cleared the rubble once. Nobody makes more of it while I am here.',meet:'You serve the people of this Federation. Act like it.',latent:'Hold the line! For the Federation!',ko:['The law still stands, and so do I.','Lay down your arms. You will be treated fairly.'],low:'I have rebuilt worse than this.',win:'Now we rebuild. Together, this time.',lose:'Build it again... without me...'}};
const MEET_VS={
 wanderer:{'*':['Everyone wants something from me. Get in line.','I do not know where I came from. I know I am not stopping here.','You should have let me pass.']},
 darius:{'*':['You serve the people of this Federation. Act like it.','Lay down your arms. You will be treated fairly.','I have cleared rubble since I was a boy. I will not let you make more.']}};
const RETREAT={
 wanderer:['Not here. I have somewhere to be.','I have outrun worse. I will outrun this.'],
 darius:['Fall back. We rebuild. We always rebuild.','Pull back to the line. The Federation outlasts this.']};
/* recorded lines: the words as written above, the file in assets/voice, and how long it runs. A line without a recording is shown only. */
const VOICE=Object.fromEntries([
 ['I do not know where I came from. I know where I am going.','wanderer_1',4.44],
 ['Everyone wants something from me. Get in line.','wanderer_2',3.47],
 ['Try and keep up!','wanderer_3',1.49],
 ['Stay down.','wanderer_4',1.41],
 ['You should have let me pass.','wanderer_5',1.88],
 ['I have outrun worse than you. I will outrun you too.','wanderer_6',4.52],
 ['Still breathing. Still moving.','wanderer_7',2.77],
 ['So this... is where the road ends...','wanderer_8',3.32],
 ['I do not know where I came from. I know I am not stopping here.','wanderer_meet_1',5.07],
 ['Not here. I have somewhere to be.','wanderer_retreat_1',3.71],
 ['I have outrun worse. I will outrun this.','wanderer_retreat_2',4.83],
 ['We cleared the rubble once. Nobody makes more of it while I am here.','darius_1',4.99],
 ['You serve the people of this Federation. Act like it.','darius_2',4.21],
 ['Hold the line! For the Federation!','darius_3',3.0],
 ['The law still stands, and so do I.','darius_4',3.71],
 ['Lay down your arms. You will be treated fairly.','darius_5',4.05],
 ['I have rebuilt worse than this.','darius_6',3.0],
 ['Now we rebuild. Together, this time.','darius_7',3.87],
 ['Build it again... without me...','darius_8',3.4],
 ['I have cleared rubble since I was a boy. I will not let you make more.','darius_meet_1',4.36],
 ['Fall back. We rebuild. We always rebuild.','darius_retreat_1',4.83],
 ['Pull back to the line. The Federation outlasts this.','darius_retreat_2',4.83]
].map(([t,f,d])=>[t,{src:'assets/voice/'+f+'.mp3',d,m:f.split('_')[0]}]));
/* Haksal Chompjak's and Josiah Richards's lines (js/lines.js), with the files their recordings will be */
Object.assign(DLG,NT3_DLG);
for(const k in NT3_LINES){MEET_VS[k]={'*':NT3_LINES[k].meetVs.map(l=>l[0])};if(NT3_LINES[k].retreat.length)RETREAT[k]=NT3_LINES[k].retreat.map(l=>l[0])}
for(const[t,f,d]of NT3_VOICE)VOICE[t]={src:'assets/voice/'+f+'.mp3',d,m:f.split('_')[0]};
/* a recording plays only for the one who owns it */
const voiceOf=(model,txt)=>{const v=VOICE[txt];return v&&v.m===model?v:undefined};
/* one of a character's lines: Combat.line('darius','ko') gives {t, v} (v is the recording, or undefined) */
const Combat={line(model,k){const d=DLG[model];if(!d||!d[k])return null;const l=[].concat(d[k]),t=l[(Math.random()*l.length)|0];return{t,v:voiceOf(model,t)}},
 meetPool(model){return[...new Set([...((MEET_VS[model]||{})['*']||[]),DLG[model]&&DLG[model].meet].filter(Boolean))]},
 retreat(model){const l=RETREAT[model];if(!l)return null;const t=l[(Math.random()*l.length)|0];return{t,v:voiceOf(model,t)}}};
