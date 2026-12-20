'use strict';
/* Haksal Chompjak's and Josiah Richards's combat lines: new to Nostra Tactics 3, written for them (they had none in Nostra Tactics 2).
   One list for both pages: js/combat.js (the menu) and js/battle/nt3.js (battles) read it. In the same order as the Wanderer's and
   Darius Ancin's: open, meet, latent, ko, low, win, lose (Josiah has several of most); then the lines they choose from when they stop someone (meetVs) and
   their retreats.
   Haksal is Emperor Haksal I, the 150th Chompy Emperor, of the Later Chompy Empire (born on Aridaxx in 2800 AD). He has five lines:
   four are his own words from the Cheafpicfiction wiki (his opening line, "You are in the presence of the Great Emperor", "Your fate
   is sealed!" and "I will enjoy killing you intruders!"), and one is new (the line about his brother Zakal). Josiah Richards's are all new.
   Each line names the file it plays (assets/voice/<file>.mp3) and how long it runs, in seconds.
   All of them are recorded. A new line needs its file in assets/voice and its real running time here. */
const NT3_LINES={
 haksal:{
  /* Haksal has these five lines only, all recorded: no knockout, win, losing or retreat lines of his own */
  open:['We must pacify this universe from all evil!','haksal_1',4.05],
  meet:['You are in the presence of the Great Emperor.','haksal_2',3.63],
  latent:['Your fate is sealed!','haksal_3',2.51],
  low:['Zakal, brother... I have not avenged you yet. Not yet.','haksal_6',5.56],
  meetVs:[['I will enjoy killing you intruders!','haksal_meet_1',3.32]],
  retreat:[]},
 richards:{
  /* Josiah Richards: Cabinet Secretary, then Prime Minister, then the Prime Secretary, both offices in one. He reset reality to the
     Big Bang, his sons Lord Zark and Archamus were born in that reset, and he works from the BC Government Complex in Hendon */
  open:[['Let the minutes show that this battle has begun.','richards_1',3.63],['Cabinet Secretary. Prime Minister. Now both. Shall we begin?','richards_2',5.15],['First item of business: you.','richards_3',3.08]],
  meet:['I have not raised a hand in a century. Do not make me raise my voice.','richards_4',4.91],
  latent:[['It is said. So it is.','richards_5',2.69],['Let it be written. Let it be so.','richards_6',3.40]],
  ko:[['Noted.','richards_7',1.31],['Motion carried.','richards_8',2.04],['Struck from the record.','richards_9',2.27],['That will be all.','richards_10',2.04],['You are excused.','richards_11',2.12]],
  low:[['Not even my sons have managed this. Interesting.','richards_12',3.71],['I reset the universe once. Do not tempt me to do it twice.','richards_13',4.91]],
  win:[['The matter is closed. File it.','richards_14',2.93],['As I said it would be.','richards_15',2.27]],
  lose:[['Adjourned... for now...','richards_16',2.77],['Even the Prime Secretary... must sign off... eventually...','richards_17',4.75]],
  meetVs:[['You will agree with me shortly. Everyone does.','richards_meet_1',4.05],['I drafted the rules you are breaking.','richards_meet_2',3.00],['My sons have frightened better men than you.','richards_meet_3',3.47],
   ['Two offices, one man, one word. Yours is not required.','richards_meet_4',5.49],['I am at my desk in Hendon. What you see here is a courtesy.','richards_meet_5',4.75],
   ['Zark and Archamus were born in my reset. You are not even a footnote.','richards_meet_6',5.56],['Kneel. I did not ask.','richards_meet_7',3.00]],
  retreat:[['I withdraw the motion. For today.','richards_retreat_1',3.08],['We shall return to this at a later sitting.','richards_retreat_2',3.32],['The chains will hold without me. Fall back.','richards_retreat_3',3.47]]}};
/* every line as [words, file, seconds], and each character's lines as plain words in the shape DLG, MEET_VS and RETREAT use.
   open, latent, ko, low, win and lose may each be one line or a list of lines (one is picked at random), or left out; meet is always one line */
const NT3_LIST=x=>Array.isArray(x[0])?x:[x],NT3_SAY=['open','latent','ko','low','win','lose'];
const NT3_VOICE=Object.values(NT3_LINES).flatMap(L=>[L.meet,...NT3_SAY.filter(k=>L[k]).flatMap(k=>NT3_LIST(L[k])),...L.meetVs,...L.retreat]);
const NT3_DLG=Object.fromEntries(Object.entries(NT3_LINES).map(([k,L])=>[k,{meet:L.meet[0],...Object.fromEntries(NT3_SAY.filter(n=>L[n]).map(n=>{const l=NT3_LIST(L[n]).map(q=>q[0]);return[n,n==='ko'||l.length>1?l:l[0]]}))}]));
