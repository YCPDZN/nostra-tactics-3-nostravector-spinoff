'use strict';
/* Title screen, main menu, campaign select, Free mode, Options and the Codex: input, layout and flow. The campaigns and
   battles are not built yet: each opens a placeholder. Options and the Codex work as they did in Nostra Tactics 2. */
{
const tv=document.getElementById('tv'),say=document.getElementById('say');
/* the campaigns, in the order they open. Catharsis is not listed until the other five are finished. */
const CAMPS=[
 {id:'human',name:'HUMAN',who:'The Human Federation of Sol.',req:[]},
 {id:'erisian',name:'ERISIAN',who:'The Erisian Empire, from Eris.',req:[]},
 {id:'chompy',name:'CHOMPY',who:'The Chompy Empire, ruled from Aridaxx.',req:['human','erisian']},
 {id:'timpur',name:'TIMPUR',who:'The Republic of Timpur, at the galaxy’s edge.',req:['chompy']},
 {id:'grek',name:'GREK',who:'The Grek Empire, from its capital Carax.',req:['timpur']},
 {id:'catharsis',name:'CATHARSIS',who:'Lord Zark and the Catharsis.',req:['human','erisian','chompy','timpur','grek'],hidden:true}];
const NAME=Object.fromEntries(CAMPS.map(c=>[c.id,c.name[0]+c.name.slice(1).toLowerCase()]));
const and=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0];
/* progress: the campaigns finished, kept in local storage */
const PROG='nostra-tactics-3-progress';
let won=[];try{const p=JSON.parse(localStorage.getItem(PROG)||'{}');if(Array.isArray(p.won))won=p.won.filter(id=>NAME[id])}catch(e){}
const saveProg=()=>{try{localStorage.setItem(PROG,JSON.stringify({won}))}catch(e){}};
const isWon=id=>won.includes(id),isOpen=c=>c.req.every(isWon),camps=()=>CAMPS.filter(c=>!c.hidden||isOpen(c));
const allOpen=()=>CAMPS.every(isOpen),allWon=()=>CAMPS.every(c=>isWon(c.id));
const needs=c=>{const m=c.req.filter(id=>!isWon(id)).map(id=>NAME[id]);return'Finish the '+and(m)+(m.length>1?' campaigns':' campaign')+' to open it.'};
const status=c=>isWon(c.id)?'Campaign complete.':!isOpen(c)?needs(c):c.hidden?'Opened by finishing every campaign.':c.req.length?'Opened by finishing '+and(c.req.map(id=>NAME[id]))+'.':'Open from the start.';
const ITEMS=[
 {id:'campaign',name:'CAMPAIGN',desc:'Fight the war from the first battle to the last.'},
 {id:'free',name:'FREE',desc:'Fight any battle that is ready, on either side, as any named character.'},
 {id:'options',name:'OPTIONS',desc:'Change the difficulty, sound, picture and screen settings.'},
 {id:'codex',name:'CODEX',desc:'Read about Darius Ancin and the characters you can play.'}];
const COPY='©2004 NOSTRAVECTOR';
/* Free mode: the two characters a new game starts with, and two secrets. Nostra Tactics 2's other characters are not playable here,
   but their models are all in assets/, and S.load fetches any of them by name when it is needed. A secret character is not listed
   at all until it is unlocked: secret:'open' once every campaign is open, Catharsis included (Haksal Chompjak, Hak's son, Emperor of the Later Chompy Empire), and
   secret:'won' once every campaign is finished (Josiah Richards, the Prime Secretary). */
const CHARS=[
 {id:'wanderer',name:'THE WANDERER',rank:'Exploration Division',pose:null,weapon:'Survival knife',about:'Short, quick and always to hand. You will have to get close, so do not let them surround you.',stats:[['ATTACK',.48],['REACH',.22],['SPEED',.92],['DEFENCE',.40]]},
 {id:'darius',name:'DARIUS ANCIN',rank:'President of the Human Federation of Sol',pose:'steeple',weapon:'Hard-light shield and baton',about:'A shield that throws enemies back and mends everyone behind it, and a baton for whoever gets close.',stats:[['ATTACK',.58],['REACH',.48],['SPEED',.56],['DEFENCE',.88]]},
 {id:'haksal',name:'HAKSAL CHOMPJAK',rank:'150th Emperor of the Chompy Empire',pose:null,secret:'open',weapon:'The amethyst crown',about:'Its crystals answer him: shards flung at range, and a wall of them when he is cornered. His armour is heavy, so he is slow to turn.',stats:[['ATTACK',.76],['REACH',.70],['SPEED',.44],['DEFENCE',.66]]},
 {id:'richards',name:'JOSIAH RICHARDS',rank:'The Prime Secretary',pose:null,secret:'won',weapon:'Golden chains',about:'His word, made into golden chains. They lash out, bind whoever they touch and drag them to him, and when he speaks they fall from the sky.',stats:[['ATTACK',.68],['REACH',.96],['SPEED',.50],['DEFENCE',.60]]}];
const CHAR=Object.fromEntries(CHARS.map(c=>[c.id,c]));
/* FOR TESTING: every character is unlocked, the two secret ones included, in Free mode and the Codex. Set it to false to bring the unlocks back */
const TEST_UNLOCK_ALL=true;
/* the characters listed in Free mode: the secret ones only once they are unlocked */
const unlocked=c=>TEST_UNLOCK_ALL||!c.secret||(c.secret==='won'?allWon():allOpen());
/* Free mode's battles. Each is fought on Nostra Tactics 2's battle engine, on its own page (battle.html, js/battle/), for either army,
   as the character chosen first; role says what each character does in each army (as js/battle/campaign.js places them) */
const BATTLES=[
 {id:'expedition',name:'THE EXPEDITION OF ARIDAXX',where:'Alphinos, Aridaxx. A test battle.',
  sides:[{n:'FEDERATION',t:'The Human Federation of Sol\u2019s expedition, under Darius Ancin.'},{n:'CHOMPY EMPIRE',t:'The Chompy Empire, under Hak Chompjak V.'}],
  role:{darius:['Leads the Federation expedition.','Crosses over to fight under Hak Chompjak V. Rowan Pike takes command of the expedition.'],
   wanderer:['Fights beside Darius Ancin, with a force of their own.','Crosses over to fight under Hak Chompjak V. Piet Lund takes their force.'],
   haksal:['Comes from the Later Chompy Empire to join Darius Ancin as a sub-officer.','Comes from the Later Chompy Empire to join his father, Hak Chompjak V, as a sub-officer.'],
   richards:['Joins as a sub-officer under Darius Ancin.','Joins as a sub-officer under Hak Chompjak V.']}}];
const FB=BATTLES[0];
const chars=()=>CHARS.filter(unlocked);
/* the pose each one holds on the war table (rig.js Pose); the Wanderer stands as he was modelled, since bending his bulky suit tears it at the shoulders,
   and so do Haksal (his cape) and Josiah Richards (his shirt tears at the waist when his arms move) */
const poseOf=id=>CHAR[id].pose?t=>Pose[CHAR[id].pose](Pose.make(),t):null;
const touch=matchMedia('(pointer: coarse)').matches;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* settings, changed in Options: the same settings, choices and defaults as Nostra Tactics 2 (DIFFS is in js/combat.js) */
const cfg={music:6,sfx:8,tv:0,wide:0,diff:DIFF_DEFAULT};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('nostra-tactics-3-settings')||'{}'))}catch(e){}
if(!DIFFS[cfg.diff])cfg.diff=DIFF_DEFAULT;DIFF.i=cfg.diff;
const save=()=>{try{localStorage.setItem('nostra-tactics-3-settings',JSON.stringify(cfg))}catch(e){}};
const TVN=['2004 TV','Sharp','Pixels'],WIDEN=['4:3','Wide'];
const full=document.fullscreenEnabled;
const OPTS=[{k:'diff',n:'Difficulty',list:DIFFS.map(d=>d.n)},{k:'music',n:'Music volume',max:10},{k:'sfx',n:'Effects volume',max:10},{k:'tv',n:'Picture',list:TVN},...(touch?(full?[{k:'full',n:'Full screen',list:['Off','On']}]:[]):[{k:'wide',n:'Screen shape',list:WIDEN},{k:'back',n:'Back'}])];
/* the Codex lists Darius Ancin and the characters you can play; a secret character's entry appears when he is unlocked */
const cx=()=>CODEX.filter(unlocked);

const G=makeGL(tv);
if(!G){tv.hidden=true;document.getElementById('err').hidden=false}else boot();

async function boot(){
 const S=makeScene(G),hud=document.createElement('canvas'),x=hud.getContext('2d');
 tv.addEventListener('webglcontextlost',e=>e.preventDefault());tv.addEventListener('webglcontextrestored',()=>location.reload());
 const pic=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=src});
 const font=(n,d)=>new FontFace(n,`url(data:font/woff;base64,${d})`).load().then(f=>document.fonts.add(f));
 const[nostra,tactics,three]=await Promise.all([pic(UI.nostra),pic(UI.tactics),pic(UI.three),S.ready,...Object.entries(UI.fonts).map(([n,d])=>font(n,d))]);
 const rig=S.def('darius').rig;

 /* --- state --- */
 let mode='title',cur=0,lock=0,now=0,modeT=0,introFade=0,pending=null;
 /* Darius holds his hands together before his chest, fingertips to fingertips, as he did on the black ship's bridge */
 const st={sel:[0,0,0,0],rise:[0,0,0,0],spin:[0,0,0,0],hit:[0,0,0,0],look:[rig.yaw,0,0],who:'darius',swap:0,turn:0,flare:0,flash:[1,.42,.36,0],lens:0,fade:0,dim:0,cam:{x:0,y:.1,z:-.4,tx:0,ty:.12},tv:cfg.tv,calm,
  pose:poseOf('darius')};
 let logoK=0,hudK=0,subK=0;
 let fc=0,want='darius',fs=0,leaving=null; /* Free mode: the chosen row (one past the last is Back), and who should be on the table; the army chosen for the battle, and when the battle page was called */
 let cc=0,hy=112,noT=-9; /* campaign select: the chosen row (one past the last is Back), its gliding highlight, the last refusal */
 let opt=0,row=0,page=0,pageT=0,readK=0,line=null; /* Options: the chosen row. Codex: the chosen entry and page. Free mode: the line just said */
 Object.assign(Sound.vol,{music:cfg.music,sfx:cfg.sfx});

 /* --- sizing --- */
 /* on a touch screen the picture fills the display; a phone held upright gets it turned on its side */
 let W=640,rot=false,big=false;const hint=document.getElementById('turn');
 function layout(){const u=innerWidth,v=innerHeight,r=touch&&v>u*1.05&&u<600;if(r!==rot||!r)hint.hidden=!r;rot=r;tv.style.setProperty('--turn',r?'90deg':'0deg');const w=r?v:u,h=r?u:v;
  W=touch?clamp(Math.round(240*w/h)*2,640,1040):cfg.wide?852:640;const asp=W/480;let cw=Math.min(w,h*asp),ch=cw/asp;tv.style.width=cw+'px';tv.style.height=ch+'px';big=touch&&W>=760&&ch<600;
  const d=Math.min(devicePixelRatio||1,touch?2.5:2,1600/ch);tv.width=Math.max(320,Math.round(cw*d));tv.height=Math.max(224,Math.round(ch*d));S.size(W);hud.width=W;hud.height=LINES}
 addEventListener('resize',layout);addEventListener('orientationchange',()=>setTimeout(layout,250));layout();

 /* --- flow --- */
 const tell=s=>{say.textContent=s};
 function wake(){Sound.init();Sound.apply();if(mode!=='title')Sound.play()}
 function go(m){mode=m;modeT=now}
 function start(){wake();Sound.fx('start');hint.hidden=true;st.flare=1;st.flash[3]=calm?0:.5;lock=now+.5;go('menu');Sound.play();tell('Main menu. '+ITEMS[cur].name+'. '+ITEMS[cur].desc)}
 function select(i){i=(i+4)%4;if(i===cur)return;cur=i;Sound.fx('move');tell(ITEMS[i].name+'. '+ITEMS[i].desc)}
 function confirm(){Sound.fx('ok');st.flare=1;st.hit[cur]=1;st.flash[3]=calm?0:.35;lock=now+1.15;pending=now+.62}
 function toMenu(){Sound.fx('back');Sound.shut();save();go('menu');lock=now+.3;beam('darius');tell('Main menu. '+ITEMS[cur].name)}
 /* Options */
 function change(o,d){if(!o.k||o.k==='back')return;if(o.k==='full'){Sound.fx('move');onClick=fullScreen;return}const n=o.list?(cfg[o.k]+d+o.list.length)%o.list.length:clamp(cfg[o.k]+d,0,o.max);if(n===cfg[o.k])return;cfg[o.k]=n;DIFF.i=cfg.diff;
  Sound.vol.music=cfg.music;Sound.vol.sfx=cfg.sfx;Sound.apply();st.tv=cfg.tv;if(o.k==='wide')layout();Sound.fx('move');save();tell(o.n+' '+(o.list?o.list[n]:n)+(o.k==='diff'?'. '+DIFFS[n].d:''))}
 /* full screen is only allowed from a finished tap */
 let onClick=null;
 function fullScreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})}
 const value=o=>o.k==='full'?+!!document.fullscreenElement:cfg[o.k];
 /* Codex: the highlighted entry is beamed onto the war table */
 function pickRow(i,hov){if(i===row)return;row=i;if(!hov)cFit(1);Sound.fx('move');if(cx()[i])beam(cx()[i].who);tell(cx()[i]?cx()[i].name+'. '+cx()[i].rank:'Back')}
 function read(i,fx){Sound.fx(fx);page=i;pageT=now;if(mode!=='entry')go('entry');const e=cx()[row],p=e.pages[i];tell(e.name+', page '+(i+1)+' of '+e.pages.length+'. '+p.h+'. '+(p.p||[...p.facts.map(f=>f.join(': ')),p.q].filter(Boolean)).join(' '))}
 /* the character on the war table is beamed in; a model is fetched the first time it is wanted */
 function beam(w){want=w;if(st.who===w)return;if(!S.def(w)){S.load(w).then(()=>{if(want===w)beam(w)},()=>{});return}st.who=w;st.pose=poseOf(w);st.swap=calm?0:1;st.turn=calm?0:6}
 /* Free mode: no battle is ready yet, so choosing a character opens a placeholder */
 const tellFree=()=>{const c=chars()[fc];tell(c?'Free mode. '+(c.secret?'Secret character. ':'')+c.name+', '+c.rank+'. '+c.weapon+'. '+c.about:'Back to the main menu.')};
 function openFree(){go('free');lock=now+.35;fc=0;hy=fgeo().y0;beam(chars()[0].id);tellFree()}
 function fmove(d){const l=chars(),n=l.length+(touch?0:1);fc=(fc+d+n)%n;Sound.fx('move');if(l[fc])beam(l[fc].id);tellFree()}
 /* the character says the line he opens a battle with (js/combat.js), in his own recorded voice where there is one; then the army to fight for */
 function fpick(){const c=chars()[fc];if(!c){toMenu();return}Sound.fx('ok');st.flare=.6;st.flash[3]=calm?0:.25;go('fsub');lock=now+.4;fs=0;hy=sgeo().y0;line=typeof Combat!=='undefined'?Combat.line(c.id,'open'):null;if(line&&line.v)setTimeout(()=>{if(mode==='fsub')Sound.say(line.v.src)},450);tell(c.name+'. '+(line?line.t+' ':'')+FB.name+'. '+FB.where+' Choose an army. '+tellSide())}
 const tellSide=()=>{const c=chars()[fc],sd=FB.sides[fs];return sd?sd.n+'. '+sd.t+' '+(c&&FB.role[c.id]?FB.role[c.id][fs]:''):'Back to the characters.'};
 function smove(d){const n=FB.sides.length+(touch?0:1);fs=(fs+d+n)%n;Sound.fx('move');tell(tellSide())}
 /* the battle page: Nostra Tactics 2's briefing and battle, then back to Free mode on this character (battle.html, js/battle/front.js) */
 function sgo(){const c=chars()[fc];if(fs>=FB.sides.length||!c){Sound.fx('back');Sound.shut();go('free');lock=now+.3;tellFree();return}
  Sound.fx('start');Sound.shut();st.flare=1;st.flash[3]=calm?0:.5;lock=now+60;leaving=now;save();tell(FB.name+'. '+c.name+' for the '+FB.sides[fs].n.toLowerCase()+'. Loading the battle.');
  setTimeout(()=>battle(c.id,fs),700)}
 /* the battle: Nostra Tactics 2's engine (js/battle.bundle.js, fetched the first time), on its own canvas over this one. While it runs
    the menu draws nothing, hears nothing and its music is paused; when it is over, back to Free mode on the same character */
 let battling=false,engine=null;
 const loadEngine=()=>engine||(engine=new Promise((res,rej)=>{if(window.NT3Battle){res();return}const s=document.createElement('script');s.src='js/battle.bundle.js';s.onload=res;s.onerror=()=>{engine=null;rej(Error('battle'))};document.head.append(s)}));
 function battle(who,army){battling=true;Sound.hush(true);
  const fail=()=>{battling=false;tv.style.visibility='';back(who);tell('The battle could not be loaded.')};
  loadEngine().then(()=>{tv.style.visibility='hidden';if(!NT3Battle.open({b:FB.id,who,army,exit:()=>{battling=false;tv.style.visibility='';back(who)}}))fail()},fail)}
 function back(who){leaving=null;lock=now+.4;Sound.hush(false);Sound.play();cur=1;hint.hidden=true;openFree();const i=chars().findIndex(c=>c.id===who);if(i>0){fc=i;hy=fgeo().y0+i*fgeo().P;beam(chars()[i].id);tellFree()}tv.focus({preventScroll:true})}
 /* campaign select */
 const tellCamp=()=>{const c=camps()[cc];tell(c?'Campaign. '+c.name+'. '+c.who+' '+status(c):'Back to the main menu.')};
 /* from the main menu it starts on the first campaign that is open and not yet finished */
 function openCamp(){go('camp');lock=now+.35;const l=camps();cc=Math.max(0,l.findIndex(c=>isOpen(c)&&!isWon(c.id)));hy=rows().y0+cc*rows().P;tellCamp()}
 function cmove(d){const n=camps().length+(touch?0:1);cc=(cc+d+n)%n;Sound.fx('move');tellCamp()}
 function cpick(){const list=camps();if(cc>=list.length){toMenu();return}const c=list[cc];
  if(!isOpen(c)){Sound.fx('no');noT=now;tell(c.name+'. Locked. '+needs(c));return}
  Sound.fx('ok');st.flare=.6;st.flash[3]=calm?0:.25;go('csub');lock=now+.4;tell(c.name+' campaign. This campaign is not built yet. '+c.who)}
 function act(a){if(battling||now<lock)return;wake();
  if(mode==='title'){if(a!=='back')start();return}
  if(mode==='menu'){if(a==='left'||a==='up')select(cur-1);else if(a==='right'||a==='down')select(cur+1);else if(a==='ok')confirm();else if(a==='back'){Sound.fx('back');go('title');lock=now+.3;tell('Nostra Tactics 3. Press start.')}return}
  if(mode==='camp'){if(a==='up'||a==='left')cmove(-1);else if(a==='down'||a==='right')cmove(1);else if(a==='ok')cpick();else if(a==='back')toMenu();return}
  if(mode==='csub'){if(a==='ok'||a==='back'){Sound.fx('back');go('camp');lock=now+.3;tellCamp()}return}
  if(mode==='free'){if(a==='up'||a==='left')fmove(-1);else if(a==='down'||a==='right')fmove(1);else if(a==='ok')fpick();else if(a==='back')toMenu();return}
  if(mode==='fsub'){if(a==='up'||a==='left')smove(-1);else if(a==='down'||a==='right')smove(1);else if(a==='ok')sgo();else if(a==='back'){Sound.fx('back');Sound.shut();go('free');lock=now+.3;tellFree()}return}
  if(mode==='options'){const o=OPTS[opt];if(a==='up'||a==='down'){opt=(opt+(a==='up'?-1:1)+OPTS.length)%OPTS.length;Sound.fx('move');tell(OPTS[opt].n)}else if(a==='left'||a==='right')change(o,a==='left'?-1:1);else if(a==='ok'){if(o.k==='back')toMenu();else if(o.list)change(o,1)}else toMenu();return}
  if(mode==='codex'){const n=cN();if(a==='up'||a==='left')pickRow((row+n-1)%n);else if(a==='down'||a==='right')pickRow((row+1)%n);else if(a==='ok'){if(row<cx().length)read(0,'ok');else toMenu()}else toMenu();return}
  if(mode==='entry'){const n=cx()[row].pages.length;if(a==='left'||a==='up'){if(page>0)read(page-1,'move')}else if(a==='right'||a==='down'){if(page<n-1)read(page+1,'move')}else if(a==='ok'&&page<n-1)read(page+1,'move');else{Sound.fx('back');go('codex');tell('Codex. '+cx()[row].name)}return}
  if(a==='ok'||a==='back')toMenu()}
 const KEYS={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',Enter:'ok',Space:'ok',KeyZ:'ok',NumpadEnter:'ok',Escape:'back',Backspace:'back',KeyX:'back'};
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const a=KEYS[e.code];if(!a)return;e.preventDefault();if(e.repeat&&(a==='ok'||a==='back'))return;act(a)});
 /* pointer */
 const pos=e=>{const r=tv.getBoundingClientRect();return rot?[(e.clientY-r.top)/r.height*W,(r.right-e.clientX)/r.width*LINES]:[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*LINES]};
 function hitBanner(X,Y){let best=-1,d=1e9;BANNERS.forEach((b,i)=>{const p=S.bannerPos(b,st,i),a=S.project([p.x,p.y+1.6*p.s,p.z]),c=S.project([p.x,p.y+.35*p.s,p.z]),w=S.project([p.x+.42*p.s,p.y+1*p.s,p.z])[0]-a[0]+(touch?14:0);if(X>a[0]-w&&X<a[0]+w&&Y>a[1]-14&&Y<c[1]+8&&Math.abs(X-a[0])<d){d=Math.abs(X-a[0]);best=i}});return best}
 const backY=314;
 /* touch: a Back button */
 const inR=(X,Y,r,m=6)=>X>=r[0]-m&&X<=r[0]+r[2]+m&&Y>=r[1]-m&&Y<=r[1]+r[3]+m;
 const backR=()=>[W-126,392,104,46];
 const side=()=>mode==='sub'||mode==='camp'||mode==='csub'||mode==='free'||mode==='fsub'||mode==='options'||mode==='codex'||mode==='entry';
 const hasBack=()=>touch&&side();
 const hitBack=(X,Y)=>hasBack()?inR(X,Y,backR()):(mode==='sub'||mode==='csub')&&X<372&&Math.abs(Y-backY)<20;
 /* the campaign or character row under the pointer; on a desktop, the number of rows means Back */
 function hitRow(X,Y){const R=mode==='camp'?rows():mode==='free'?fgeo():mode==='fsub'?sgeo():null;if(!R)return-1;if(X<22||X>22+R.RW)return-1;for(let i=0;i<R.n;i++)if(Math.abs(Y-(R.y0+i*R.P))<R.P/2)return i;return!touch&&Math.abs(Y-R.by)<16?R.n:-1}
 /* Options rows, and the Codex list, which scrolls: only cVis names show at once */
 const rS=touch?60:42,cS=touch?42:30,rowY=i=>138+i*rS,sX=180,sP=touch?18:14;
 const hitOpt=(X,Y)=>{if(X<16||X>(touch?470:372))return-1;const i=Math.round((Y-rowY(0))/rS);return i>=0&&i<OPTS.length&&Math.abs(Y-rowY(i))<rS*.48?i:-1};
 let cTop=0;const cVis=touch?7:8,cN=()=>cx().length+!touch,cMax=()=>Math.max(0,cN()-cVis);
 const cY=i=>(touch?126:120)+(i-cTop)*cS,hitName=(X,Y)=>{if(X<24||X>(touch?400:372))return-1;const i=Math.round((Y-cY(cTop))/cS)+cTop;return i>=cTop&&i<cTop+cVis&&i<cN()?i:-1};
 const cFit=m=>{if(row-m<cTop)cTop=row-m;if(row+m>=cTop+cVis)cTop=row+m-cVis+1;cTop=clamp(cTop,0,cMax())};
 const cArrowY=s=>s<0?cY(cTop)-cS*.62:cY(cTop+cVis)-cS*.42,hitArrow=(X,Y)=>{if(X<24||X>(touch?400:372))return 0;for(const s of[-1,1])if(Math.abs(Y-cArrowY(s))<(touch?16:10)&&(s<0?cTop>0:cTop<cMax()))return s;return 0};
 const cScroll=d=>{const t=clamp(cTop+d,0,cMax());if(t===cTop)return;cTop=t;Sound.fx('move');if(row<cN()&&(row<cTop||row>=cTop+cVis)){row=clamp(row,cTop,cTop+cVis-1);if(cx()[row])beam(cx()[row].who)}};
 /* an entry's pages: on touch, buttons beside Back; on a desktop, Back and the arrows under the page */
 const pageR=s=>[s<0?W-300:W-196,392,58,46];
 const hitPager=(X,Y)=>touch?(inR(X,Y,pageR(-1))?'left':inR(X,Y,pageR(1))?'right':''):Y<384||Y>424?'':X>24&&X<150?'back':X>=206&&X<290?'left':X>=310&&X<394?'right':'';
 let slide=null,swipe=null,cdrag=null;
 const setSlide=X=>{const o=slide,n=clamp(Math.round((X-34-sX)/sP),0,o.max);if(n!==cfg[o.k])change(o,n-cfg[o.k])};
 let pressT=-9;
 tv.addEventListener('pointermove',e=>{if(battling)return;if(slide)setSlide(pos(e)[0]);if(cdrag&&mode==='codex'){const d=pos(e)[1]-cdrag.y;if(Math.abs(d)>12)cdrag.moved=1;if(cdrag.moved)cScroll(clamp(cdrag.top-Math.round(d/cS),0,cMax())-cTop);return}
  if(e.pointerType==='touch'||now<lock)return;const[X,Y]=pos(e);let hover=false;
  if(mode==='menu'){const i=hitBanner(X,Y);if(i>=0){hover=true;select(i)}}
  else if(mode==='camp'){const i=hitRow(X,Y);if(i>=0){hover=true;if(i!==cc){cc=i;Sound.fx('move');tellCamp()}}}
  else if(mode==='free'){const i=hitRow(X,Y);if(i>=0){hover=true;if(i!==fc){fc=i;Sound.fx('move');if(chars()[fc])beam(chars()[fc].id);tellFree()}}}
  else if(mode==='fsub'){const i=hitRow(X,Y);if(i>=0){hover=true;if(i!==fs){fs=i;Sound.fx('move');tell(tellSide())}}else hover=hitBack(X,Y)}
  else if(mode==='options'){const i=hitOpt(X,Y);if(i>=0){hover=true;if(i!==opt){opt=i;Sound.fx('move')}}}
  else if(mode==='codex'){const i=hitName(X,Y);if(i>=0){hover=true;pickRow(i,1)}else if(hitArrow(X,Y))hover=true}
  else if(mode==='entry')hover=!!hitPager(X,Y);
  else if(side())hover=hitBack(X,Y);
  tv.style.cursor=hover||mode==='title'?'pointer':'default'});
 tv.addEventListener('pointerdown',e=>{if(battling||e.button)return;tv.focus({preventScroll:true});if(now<lock)return;const[X,Y]=pos(e);hint.hidden=true;swipe=null;
  if(hasBack()&&inR(X,Y,backR())){pressT=now;act('back');return}
  if(mode==='title')act('ok');
  else if(mode==='menu'){const i=hitBanner(X,Y);if(i<0)return;cur=i;act('ok')}
  else if(mode==='camp'&&hitRow(X,Y)>=0){cc=hitRow(X,Y);act('ok')}
  else if(mode==='free'&&hitRow(X,Y)>=0){const i=hitRow(X,Y);if(i!==fc&&chars()[i])beam(chars()[i].id);fc=i;act('ok')}
  else if(mode==='fsub'&&hitRow(X,Y)>=0){fs=hitRow(X,Y);act('ok')}
  else if(mode==='options'){const i=hitOpt(X,Y);if(i<0)return;opt=i;const o=OPTS[i];if(o.k==='back')act('ok');else if(touch&&o.max){wake();slide=o;setSlide(X)}else{wake();change(o,X<(o.list?34+(touch?268:252):214+cfg[o.k]*14)?-1:1)}}
  else if(mode==='codex'){const s=hitArrow(X,Y);if(s){cScroll(s*(cVis-2));return}const i=hitName(X,Y);if(e.pointerType==='touch'){cdrag={y:Y,top:cTop,i};return}if(i<0)return;pickRow(i,1);act('ok')}
  else if(mode==='entry'){const h=hitPager(X,Y);if(h)act(h);else if(touch)swipe=X}
  else if(hitBack(X,Y)){pressT=now;act('back')}});
 tv.addEventListener('wheel',e=>{if(mode!=='codex')return;e.preventDefault();cScroll(Math.sign(e.deltaY))},{passive:false});
 const lift=e=>{slide=null;{const c=cdrag;cdrag=null;if(c&&!c.moved&&c.i>=0&&mode==='codex'&&e.type==='pointerup'&&c.i>=cTop&&c.i<cTop+cVis){pickRow(c.i,1);act('ok')}}if(swipe!==null&&mode==='entry'&&e.type==='pointerup'){const d=pos(e)[0]-swipe;if(Math.abs(d)>46)act(d<0?'right':'left')}swipe=null};
 addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
 /* phones only start sound, and full screen, when a tap ends */
 for(const n of['touchend','click'])addEventListener(n,()=>{if(battling||mode==='title')return;wake();if(touch)Sound.unlock();if(n==='click'&&onClick){onClick();onClick=null}});
 for(const n of['gesturestart','gesturechange','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
 tv.addEventListener('contextmenu',e=>{e.preventDefault();act('back')});
 document.addEventListener('visibilitychange',()=>{if(!battling)Sound.hush(document.hidden)});
 /* gamepad */
 let pad={};function pads(){const p=[...(navigator.getGamepads?.()||[])].find(Boolean);if(!p)return;const b=i=>p.buttons[i]?.pressed,ax=p.axes,n={left:b(14)||ax[0]<-.6,right:b(15)||ax[0]>.6,up:b(12)||ax[1]<-.6,down:b(13)||ax[1]>.6,ok:b(0)||b(9),back:b(1)};for(const k in n)if(n[k]&&!pad[k])act(k);pad=n}

 /* --- HUD drawing --- */
 const chrome=(y,h)=>{const g=x.createLinearGradient(0,y-h,0,y);g.addColorStop(0,'#ffffff');g.addColorStop(.46,'#ffc2b8');g.addColorStop(.54,'#9a1218');g.addColorStop(1,'#ffd6cc');return g};
 function text(s,X,Y,{f='Heros',size=15,fill='#f3e4e2',al='left',line='rgba(14,2,4,.95)',lw=4,track=0,sh=true}={}){x.font=`${size}px ${f}`;x.textAlign=al;x.textBaseline='alphabetic';x.letterSpacing=track+'px';x.lineJoin='round';
  if(sh){x.fillStyle='rgba(0,0,0,.55)';x.fillText(s,X+2,Y+2)}if(lw){x.lineWidth=lw;x.strokeStyle=line;x.strokeText(s,X,Y)}x.fillStyle=fill;x.fillText(s,X,Y);x.letterSpacing='0px'}
 /* logo: NOSTRA and TACTICS 3 split to flank the hero's head in the menu, stack on the title */
 function logo(k,a){if(a<=.01)return;const C=W/2,m=sstep(0,1,k),put=(im,w0,x0,y0,w1,x1,y1)=>{const w=lerp(w0,w1,m),h=w*im.height/im.width;x.drawImage(im,lerp(x0,x1,m),lerp(y0,y1,m),w,h)};
  x.globalAlpha=a;
  put(three,168,C+110,186,62,C+254,5);
  put(nostra,344,C-232,196,226,C-314,4);
  put(tactics,362,C-232,262,224,C+42,4);
  x.globalAlpha=1}
 function plate(y,h,a){x.globalAlpha=a;const L=14,Rr=W-14,s=14,path=(d)=>{x.beginPath();x.moveTo(L+s+d,y+d);x.lineTo(Rr-d,y+d);x.lineTo(Rr-d,y+h-s);x.lineTo(Rr-s,y+h-d);x.lineTo(L+d,y+h-d);x.lineTo(L+d,y+s);x.closePath()};
  path(0);const g=x.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(48,8,10,.92)');g.addColorStop(.48,'rgba(20,4,5,.92)');g.addColorStop(.52,'rgba(8,2,3,.94)');g.addColorStop(1,'rgba(34,6,8,.92)');x.fillStyle=g;x.fill();x.save();x.clip();x.strokeStyle='rgba(255,50,40,.13)';x.lineWidth=1;for(let i=0;i<46;i++)for(let j=0;j<4;j++){const X=Rr-i*9-4,Y=y+4+j*15.6+(i&1)*7.8;x.globalAlpha=a*Math.max(0,1-i/34);x.beginPath();for(let q=0;q<6;q++)x.lineTo(X+Math.cos(q*1.0472)*5.4,Y+Math.sin(q*1.0472)*7);x.closePath();x.stroke()}x.globalAlpha=a;x.restore();path(0);
  x.lineWidth=4;x.strokeStyle='#120204';x.stroke();x.lineWidth=2;const b=x.createLinearGradient(L,0,Rr,0);b.addColorStop(0,'#ffb4a8');b.addColorStop(.35,'#8a0c12');b.addColorStop(.6,'#e8302c');b.addColorStop(1,'#5a080c');x.strokeStyle=b;x.stroke();x.fillStyle='#ff2a22';x.fillRect(L+s+4,y-2,64,4);x.fillStyle='#c0141c';for(let i=0;i<5;i++)x.fillRect(Rr-70+i*11,y+h-3,7,4);
  x.globalAlpha=1}
 let descT=0,lastCur=0,lockK=0;
 function menuHud(a){if(a<=.01)return;
  /* names on the standards */
  ITEMS.forEach((it,i)=>{const b=BANNERS[i],p=S.bannerPos(b,st,i);if(st.rise[i]<.3)return;const q=S.project([p.x,p.y+1.46*p.s,p.z+.07]),s=st.sel[i],sz=lerp(14,17.5,s);x.globalAlpha=clamp((st.rise[i]-.5)*2)*a;
   text(it.name,q[0],q[1]+sz*.35,{f:'Nostra',size:sz,al:'center',fill:s>.5?'#ffffff':'#d0b4b0',line:s>.5?'#6a0008':'#120405',lw:s>.5?5:4,track:.3});x.globalAlpha=1});
  /* target lock on the chosen standard */
  {const p=S.bannerPos(BANNERS[cur],st,cur),A=S.project([p.x-.5*p.s,p.y+1.62*p.s,p.z+.05]),B=S.project([p.x+.5*p.s,p.y+.30*p.s,p.z+.05]),k=lerp(1.35,1,sstep(0,1,lockK)),mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,w=(B[0]-A[0])/2*k,h=(B[1]-A[1])/2*k;x.globalAlpha=a*lockK*(calm?.9:.75+.25*Math.sin(now*6));x.lineWidth=2;x.strokeStyle='#ff3a2e';
   for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const X=clamp(mx+i*w,9,W-9),Y=Math.min(my+j*h,368);x.beginPath();x.moveTo(X-i*13,Y);x.lineTo(X,Y);x.lineTo(X,Y-j*13);x.stroke()}x.globalAlpha=1}
  const y=touch?370:376;plate(y,touch?48:40,a);x.globalAlpha=a;const it=ITEMS[cur];
  const k=sstep(0,.18,now-descT);x.globalAlpha=a*k;
  const by=y+(touch?31:27);text(it.name,34+(1-k)*-14,by,{f:'Nostra',size:21,fill:chrome(by,15),lw:4,track:1});
  x.font='21px Nostra';x.letterSpacing='1px';const tw=x.measureText('CAMPAIGN').width;x.letterSpacing='0px';x.globalAlpha=a*.8;x.fillStyle='#c4141c';x.fillRect(46+tw,by-18,2,22);x.globalAlpha=a*k;
  text(it.desc,60+tw+(1-k)*14,by-(big?0:2),{f:'Heros',size:big?21:16,lw:3});x.globalAlpha=1}
 function footer(a,keys){x.globalAlpha=a;const lf=hasBack();text(COPY,lf?22:W/2,lf?440:437,{size:13,al:lf?'left':'center',fill:'#e6cfcc',lw:3,track:.8});if(keys){text(keys[0],22,437,{size:13,fill:'#b88e8a',lw:3});text(keys[1],W-22,437,{size:13,al:'right',fill:'#b88e8a',lw:3})}x.globalAlpha=1}
 /* a tap target */
 function button(r,s,{size=16,hot=false,on=true}={}){const[X,Y,w,h]=r,c=10;x.beginPath();x.moveTo(X+c,Y);x.lineTo(X+w,Y);x.lineTo(X+w,Y+h-c);x.lineTo(X+w-c,Y+h);x.lineTo(X,Y+h);x.lineTo(X,Y+c);x.closePath();const g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,hot?'rgba(200,20,26,.95)':'rgba(40,6,8,.92)');g.addColorStop(1,hot?'rgba(110,4,10,.95)':'rgba(8,2,3,.94)');x.fillStyle=g;x.fill();x.lineWidth=3;x.strokeStyle='#120204';x.stroke();x.lineWidth=1.5;x.strokeStyle='#e8302c';x.stroke();
  if(s==='<'||s==='>'){const k=s==='<'?-1:1,A=X+w/2,B=Y+h/2;x.globalAlpha*=on?1:.25;x.fillStyle='#ffe6e2';x.beginPath();x.moveTo(A+k*9,B);x.lineTo(A-k*7,B-12);x.lineTo(A-k*7,B+12);x.fill();x.globalAlpha/=on?1:.25}
  else text(s,X+w/2,Y+h/2+size*.36,{f:'Nostra',size,al:'center',fill:'#fff',lw:4,track:.6})}
 const plateName=(a,d)=>{const y=touch?352:392;text(d.name,W-22-(1-a)*-40,y,{f:'Nostra',size:big?20:17,al:'right',fill:chrome(y,big?15:13),lw:5,track:.6});text(d.rank,W-22-(1-a)*-40,y+(big?22:19),{size:15,al:'right',fill:'#e6cfcc'})};
 /* the pieces of the side screens */
 function heading(s,L){text(s,L,72,{f:'Nostra',size:36,fill:chrome(72,26),lw:6,track:2});const g=x.createLinearGradient(L,0,L+330,0);g.addColorStop(0,'#ff5a48');g.addColorStop(.6,'#a80c14');g.addColorStop(1,'rgba(120,6,10,0)');x.fillStyle=g;x.fillRect(L,86,330,3)}
 function bar(L,y,w,h,open=true){const g=x.createLinearGradient(L-12,0,L-12+w,0);g.addColorStop(0,open?'rgba(176,14,22,.95)':'rgba(92,28,30,.92)');g.addColorStop(1,open?'rgba(90,4,8,.10)':'rgba(44,12,14,.08)');x.fillStyle=g;x.fillRect(L-12,y-h/2,w,h);x.fillStyle=open?'#ff8a7a':'#a8706a';x.fillRect(L-12,y-h/2,4,h)}
 function backRow(L,y,on){if(touch)return;if(on)bar(L,y,212,32);text('Back',L+4,y+6,{f:'HerosIt',size:18,fill:on?'#ffffff':'#c8aaa6'})}
 const backBtn=a=>{if(hasBack()){x.globalAlpha=a;button(backR(),'BACK',{hot:now-pressT<.2});x.globalAlpha=1}};
 function padlock(X,Y,col){x.save();x.translate(X,Y);x.lineJoin='round';x.beginPath();x.moveTo(-4,0);x.lineTo(-4,-4);x.arc(0,-4,4,Math.PI,0);x.lineTo(4,0);x.lineWidth=5.5;x.strokeStyle='#120204';x.stroke();x.lineWidth=2.4;x.strokeStyle=col;x.stroke();
  x.fillStyle='#120204';x.fillRect(-8,-2,16,12);x.fillStyle=col;x.fillRect(-6.5,-.5,13,9);x.fillStyle='#120204';x.fillRect(-1,2,2,4);x.restore()}
 function tick(X,Y,col){x.save();x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(X-5,Y);x.lineTo(X-1.5,Y+4);x.lineTo(X+6,Y-5);x.lineWidth=5.5;x.strokeStyle='#120204';x.stroke();x.lineWidth=2.6;x.strokeStyle=col;x.stroke();x.restore()}
 /* the placeholder each mode opens for now */
 function subHud(a){if(a<=.01)return;backBtn(a);const it=ITEMS[cur];x.globalAlpha=a;const L=34+(1-a)*-40;
  heading(it.name,L);text('This mode is not built yet.',L,132,{size:20,fill:'#ffffff'});text(it.desc,L,164,{size:big?20:16});
  backRow(L,backY,true);plateName(a,CHAR[st.who]);x.globalAlpha=1}
 /* campaign select: one row per campaign that is listed, then what the chosen one is and what opens it */
 const listGeo=n=>({n,P:big?38:touch?34:32,y0:big?116:112,RW:big?360:300});
 function rows(){const R=listGeo(camps().length),yd=R.y0+(R.n-1)*R.P+(big?46:40);return{...R,yd,by:yd+(big?24:22)+44}}
 /* Free mode: the characters, then the weapon, up to three lines about it, and four stat bars; packed closer once the secret characters make the list longer than three */
 function fgeo(){const R=listGeo(chars().length),t=R.n>3,wy=R.y0+(R.n-1)*R.P+(big?(t?38:46):(t?34:40)),lh=big?22:19,ay=wy+(big?26:22),sy=ay+2*lh+(big?(t?24:32):(t?22:28)),sp=big?(t?19:22):(t?17:19);return{...R,wy,ay,lh,sy,sp,by:sy+3*sp+(t?30:40)}}
 /* the battle screen: the battle's name and place, one row per army (then Back on a desktop), what the character does in the chosen one, and his opening line */
 function sgeo(){const R=listGeo(FB.sides.length),y0=big?184:176,yd=y0+(R.n-1)*R.P+(big?42:36),lh=big?22:19;return{...R,y0,yd,lh,qy:yd+lh*2+(big?24:20),by:yd+lh*2+(big?96:84)}}
 function campHud(a){if(a<=.01)return;backBtn(a);const R=rows(),list=camps(),L=34+(1-a)*-40,fs=big?22:19,c=list[cc],k=now-noT,shake=calm||k>.4?0:Math.sin(k*70)*5*(1-k/.4);x.globalAlpha=a;
  heading('CAMPAIGN',L);
  if(c)bar(L,hy,R.RW,R.P-4,isOpen(c));
  list.forEach((q,i)=>{const y=R.y0+i*R.P,o=isOpen(q),on=i===cc,dx=on&&!o?shake:0,rx=L-12+R.RW-16;
   text(q.name,L+6+dx,y+fs*.36,{f:'Nostra',size:fs,fill:o?(on?'#ffffff':'#e6cfcc'):(on?'#c09a96':'#866461'),line:o&&on?'#6a0008':'#120405',lw:4,track:.8});
   if(!o)padlock(rx-4+dx,y,on?'#ff6a5a':'#9a6460');
   else if(isWon(q.id)){tick(rx-4,y,'#ff8a7a');text('COMPLETE',rx-18,y+5,{f:'Nostra',size:12,al:'right',fill:'#ffb4a4',lw:3,track:.6,sh:false})}
   else if(q.hidden){x.globalAlpha=a*(calm?1:.6+.4*Math.sin(now*5));text('NEW',rx+4,y+5,{f:'Nostra',size:13,al:'right',fill:on?'#ffe0d8':'#ff5a48',lw:3,track:1,sh:false});x.globalAlpha=a}});
  if(c){const s=big?20:16;text(c.who,L,R.yd,{size:s,fill:'#ffffff'});text(status(c),L,R.yd+(big?24:22),{size:s,fill:isWon(c.id)?'#ffb4a4':isOpen(c)?'#d8bcb8':'#ff6a5a'})}
  backRow(L,R.by,cc>=R.n);plateName(a,CHAR[st.who]);x.globalAlpha=1}
 /* the placeholder a campaign opens for now */
 function csubHud(a){if(a<=.01)return;backBtn(a);const c=camps()[cc]||CAMPS[0],L=34+(1-a)*-40;x.globalAlpha=a;
  text('CAMPAIGN',L+2,36,{f:'Nostra',size:15,fill:'#ff5a48',lw:3,track:2});heading(c.name,L);
  text('This campaign is not built yet.',L,132,{size:20,fill:'#ffffff'});text(c.who,L,164,{size:big?20:16});
  backRow(L,backY,true);plateName(a,CHAR[st.who]);x.globalAlpha=1}
 /* words wrapped to a width, in the font set last */
 function wrap(s,w){const out=[];let line='';for(const word of s.split(' ')){const t=line?line+' '+word:word;if(line&&x.measureText(t).width>w){out.push(line);line=word}else line=t}if(line)out.push(line);return out}
 /* Free mode: the characters, and what the chosen one fights with */
 function freeHud(a){if(a<=.01)return;backBtn(a);const R=fgeo(),list=chars(),L=34+(1-a)*-40,fs=big?22:19,c=list[fc]||CHAR[st.who];x.globalAlpha=a;
  heading('FREE MODE',L);
  if(list[fc])bar(L,hy,R.RW,R.P-4);
  list.forEach((q,i)=>{const y=R.y0+i*R.P,on=i===fc,rx=L-12+R.RW-16;text(q.name,L+6,y+fs*.36,{f:'Nostra',size:fs,fill:on?'#ffffff':'#e6cfcc',line:on?'#6a0008':'#120405',lw:4,track:.8});
   /* a secret character is marked NEW, as Catharsis is in the campaign list */
   if(q.secret){x.globalAlpha=a*(calm?1:.6+.4*Math.sin(now*5));text('NEW',rx+4,y+5,{f:'Nostra',size:13,al:'right',fill:on?'#ffe0d8':'#ff5a48',lw:3,track:1,sh:false});x.globalAlpha=a}});
  text(c.weapon,L,R.wy,{f:'HerosIt',size:big?20:16,fill:'#ffb4a4'});
  const as=big?18:15;x.font=as+'px Heros';x.letterSpacing='0px';wrap(c.about,R.RW).slice(0,3).forEach((l,k)=>text(l,L,R.ay+k*R.lh,{size:as,fill:'#e6cfcc',lw:3}));
  const bx=L+(big?112:92),bw=R.RW-(bx-L)-12;
  c.stats.forEach(([n,v],k)=>{const y=R.sy+k*R.sp;text(n,L,y+5,{f:'Nostra',size:big?14:12,fill:'#d0b4b0',lw:3,track:1,sh:false});
   x.fillStyle='rgba(10,2,3,.85)';x.fillRect(bx-1,y-4,bw+2,9);const g=x.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,'#7a0810');g.addColorStop(1,'#ff4a36');x.fillStyle=g;x.fillRect(bx,y-3,bw*v,7);x.fillStyle='#ffd6cc';x.fillRect(bx+bw*v-2,y-3,2,7)});
  backRow(L,R.by,fc>=list.length);plateName(a,CHAR[st.who]);x.globalAlpha=1}
 /* the battle screen a character opens: the battle, the army to fight for and what he does in it, and the line he opens a battle with */
 function fsubHud(a){if(a<=.01)return;backBtn(a);const c=chars()[fc]||CHAR[st.who],R=sgeo(),L=34+(1-a)*-40,fs1=big?22:19,tw=big?Math.min(W*.5,470):330;x.globalAlpha=a;
  text('FREE MODE',L+2,36,{f:'Nostra',size:15,fill:'#ff5a48',lw:3,track:2});heading(c.name,L);
  text(FB.name,L,120,{f:'Nostra',size:big?20:17,fill:'#ffffff',line:'#6a0008',lw:4,track:.6});text(FB.where,L,(big?146:142),{f:'HerosIt',size:big?18:15,fill:'#ffb4a4',lw:3});
  if(fs<R.n)bar(L,hy,R.RW,R.P-4);
  FB.sides.forEach((sd,i)=>{const y=R.y0+i*R.P,on=i===fs;text(sd.n,L+6,y+fs1*.36,{f:'Nostra',size:fs1,fill:on?'#ffffff':'#e6cfcc',line:on?'#6a0008':'#120405',lw:4,track:.8})});
  const sd=FB.sides[fs],role=sd&&FB.role[c.id]?FB.role[c.id][fs]:'';
  if(sd){const z=big?18:15;x.font=z+'px Heros';x.letterSpacing='0px';wrap(role,tw).slice(0,2).forEach((l,k)=>text(l,L,R.yd+k*R.lh,{size:z,fill:'#e6cfcc',lw:3}))}
  /* the line he opens a battle with */
  if(line){const q='\u201c'+line.t+'\u201d',n=Math.min(2,wrapF(q,'16px HerosIt',tw-22).length);x.fillStyle='#ff2a22';x.fillRect(L,R.qy-15,3,n*20+2);wrapF(q,'16px HerosIt',tw-22).slice(0,2).forEach((l,k)=>text(l,L+14,R.qy+k*20,{f:'HerosIt',size:16,fill:'#ffffff',lw:3}))}
  backRow(L,R.by,fs>=R.n);plateName(a,CHAR[st.who]);x.globalAlpha=1}

 /* word wrap in a given font, remembered per string; a paragraph of it; and the biggest of these sizes at which paragraphs fit */
 const wraps=new Map();
 function wrapF(s,font,w){const k=font+w+s;if(wraps.has(k))return wraps.get(k);x.font=font;x.letterSpacing='0px';const out=wrap(s,w);wraps.set(k,out);return out}
 function para(s,X,Y,w,lh,o){for(const l of wrapF(s,`${o.size}px ${o.f||'Heros'}`,w)){text(l,X,Y,o);Y+=lh}return Y}
 const fits=new Map();
 function fit(ps,w,h,sizes,gap=8){const k=ps[0]+w+h+sizes;if(!fits.has(k))fits.set(k,sizes.find(z=>ps.reduce((n,p)=>n+wrapF(p,z+'px Heros',w).length*Math.round(z*1.24)+gap,0)<=h)||sizes.at(-1));const z=fits.get(k);return[z,Math.round(z*1.24)]}
 const rule=(L,y,w)=>{const g=x.createLinearGradient(L,0,L+w,0);g.addColorStop(0,'#ff5a48');g.addColorStop(.6,'#a80c14');g.addColorStop(1,'rgba(120,6,10,0)');x.fillStyle=g;x.fillRect(L,y,w,3)};
 const newMark=(X,y,on,a)=>{x.globalAlpha=a*(calm?1:.6+.4*Math.sin(now*5));text('NEW',X,y+5,{f:'Nostra',size:13,al:'right',fill:on?'#ffe0d8':'#ff5a48',lw:3,track:1,sh:false});x.globalAlpha=a};
 /* Options: Nostra Tactics 2's settings, in this game's colours */
 function optHud(a){if(a<=.01)return;backBtn(a);x.globalAlpha=a;const L=34+(1-a)*-40;heading('OPTIONS',L);
  OPTS.forEach((o,i)=>{const y=rowY(i),on=i===opt;if(on)bar(L,y,touch?450:352,rS*.76);
   text(o.n,L+4,y+6,{f:'HerosIt',size:touch?21:18,fill:on?'#ffffff':'#c8aaa6'});
   if(o.max){for(let q=0;q<o.max;q++){x.fillStyle=q<cfg[o.k]?(on?'#ffb4a4':'#b0303a'):'rgba(0,0,0,.6)';const hh=(8+q*1.1)*(touch?1.5:1);x.fillRect(L+sX+q*sP,y+(touch?14:9)-hh,sP-4,hh)}}
   else if(o.list){const X=L+(touch?268:252);text(o.list[value(o)],X,y+6,{size:touch?20:17,al:'center',fill:on?'#ffffff':'#b88e8a'});x.fillStyle=on?'#ffb4a4':'#8a3a3a';for(const s of[-1,1]){const m=touch?1.5:1,a0=touch?66:58;x.beginPath();x.moveTo(X+s*(a0+10*m),y);x.lineTo(X+s*a0,y-7*m);x.lineTo(X+s*a0,y+7*m);x.fill()}}});
  /* what the chosen difficulty means, under the list while it is picked */
  if(OPTS[opt].k==='diff')text(DIFFS[cfg.diff].d,L+4,rowY(OPTS.length)-rS*.3,{f:'HerosIt',size:touch?17:15,fill:'#ffd970',lw:3});
  plateName(a,CHAR[st.who]);x.globalAlpha=1}
 /* Codex: the list, then an entry's pages, as in Nostra Tactics 2 */
 function codexHud(a){if(a<=.01)return;backBtn(a);x.globalAlpha=a;const L=34+(1-a)*-40,list=cx(),e=list[row];
  if(mode==='codex'){heading('CODEX',L);
   [...list.map(c=>c.name),...(touch?[]:['Back'])].forEach((n,i)=>{if(i<cTop||i>=cTop+cVis)return;const y=cY(i),on=i===row;if(on)bar(L,y,352,touch?38:28);
    text(n,L+4,y+6,i<list.length?{f:'Nostra',size:touch?19:16,fill:on?'#ffffff':'#e6cfcc',line:on?'#6a0008':'#120405',track:.4}:{f:'HerosIt',size:17,fill:on?'#ffffff':'#c8aaa6'});
    if(list[i]&&list[i].secret)newMark(L-12+352-12,y,on,a)});
   for(const s of[-1,1]){if(s<0?cTop<=0:cTop>=cMax())continue;const Y=cArrowY(s),C=L+176,k=touch?9:6;x.fillStyle='#ff8a7a';x.beginPath();x.moveTo(C,Y+s*k);x.lineTo(C-k*1.6,Y-s*k);x.lineTo(C+k*1.6,Y-s*k);x.fill()}
   if(e){if(!touch)para(e.brief,L+4,384,330,20,{size:16,fill:'#e6cfcc',lw:3});plateName(a,e);if(st.who!==e.who)text('Receiving hologram',W-22,touch?328:372,{size:14,al:'right',fill:'#ff8a7a',lw:3})}
   else plateName(a,CHAR[st.who]);x.globalAlpha=1;return}
  if(!e){x.globalAlpha=1;return}
  const p=e.pages[page],k=sstep(0,.2,now-pageT);
  text(e.name,L,58,{f:'Nostra',size:24,fill:chrome(58,17),lw:5,track:1});text(e.rank,L,80,{size:15,fill:'#e0aaa2',lw:3});rule(L,90,340);
  x.globalAlpha=a*k;const X=L+(1-k)*12;text(p.h,X,120,{f:'Nostra',size:15,fill:'#ff8a7a',lw:4,track:.8});let y=145;const tw=big?Math.min(W*.5,470):342;
  if(p.facts){for(const[f,v]of p.facts){const z=big?18:15,q=big?22:19;text(f,X,y,{size:z,fill:'#c89a94',lw:3});y=Math.max(y+q,para(v,X+z*5.6,y,tw-z*5.6,q,{size:z,fill:/Good$/.test(v)?'#7fc4ff':/Evil$/.test(v)?'#ff7d6c':'#f8eceb',lw:3}))+5}
   if(p.q){y+=8;x.fillStyle='#ff2a22';const n=wrapF('\u201c'+p.q+'\u201d','16px HerosIt',tw-22).length;x.fillRect(X,y-14,3,n*20+2);para('\u201c'+p.q+'\u201d',X+14,y+1,tw-22,20,{f:'HerosIt',size:16,fill:'#ffffff',lw:3})}}
  else{const[z,q]=touch?fit(p.p,tw,422-y,[20,19,18,17,16,15]):[15,19];for(const t of p.p)y=para(t,X,y,tw,q,{size:z,fill:'#f8eceb',lw:3})+8}
  x.globalAlpha=a;const n=e.pages.length,Y=404;
  if(touch){button(pageR(-1),'<',{on:page>0});button(pageR(1),'>',{on:page<n-1});text((page+1)+' / '+n,W-219,421,{f:'HerosIt',size:18,al:'center',fill:'#fff'});x.globalAlpha=1;return}
  text('Back',L+4,Y+6,{f:'HerosIt',size:17,fill:'#f0d2ce'});text((page+1)+' / '+n,300,Y+6,{f:'HerosIt',size:17,al:'center',fill:'#ffffff'});
  for(const s of[-1,1]){const on=s<0?page>0:page<n-1,C=300+s*52;x.globalAlpha=a*(on?1:.25);x.fillStyle='#ff8a7a';x.beginPath();x.moveTo(C+s*7,Y);x.lineTo(C-s*6,Y-9);x.lineTo(C-s*6,Y+9);x.fill()}x.globalAlpha=1}

 /* --- loop --- */
 let last=performance.now(),tile=4,due=0;const T0=last;
 const ease=(a,b,r,dt)=>a+(b-a)*(1-Math.exp(-r*dt));
 function frame(ms){requestAnimationFrame(frame);if(battling){last=ms;return}if(touch){if(ms<due)return;due=ms+12}const dt=Math.min(.05,(ms-last)/1000);last=ms;now=(ms-T0)/1000;pads();
  if(pending&&now>pending){pending=null;if(cur===0)openCamp();else if(cur===1)openFree();
   else if(cur===2){go('options');opt=0;tell('Options. '+OPTS[0].n+' '+OPTS[0].list[value(OPTS[0])])}
   else{go('codex');row=0;cTop=0;const e=cx()[0];beam(e.who);tell('Codex. '+e.name+'. '+e.rank)}}
  const inMenu=mode==='menu',sub=side(),conf=pending!==null,pk=sstep(0,.22,now-modeT);
  if(mode==='camp'){const R=rows();hy=ease(hy,R.y0+Math.min(cc,R.n-1)*R.P,calm?60:20,dt)}
  if(mode==='free'){const R=fgeo();hy=ease(hy,R.y0+Math.min(fc,R.n-1)*R.P,calm?60:20,dt)}
  if(mode==='fsub'){const R=sgeo();hy=ease(hy,R.y0+Math.min(fs,R.n-1)*R.P,calm?60:20,dt)}
  /* the beam-in fades, and the newcomer turns to face front */
  st.swap*=Math.exp(-5*dt);if(st.swap<.01)st.swap=0;
  /* in the Codex the character turns slowly on the table, as in Nostra Tactics 2 */
  const inCodex=mode==='codex'||mode==='entry';if(inCodex&&!calm)st.turn=(st.turn+dt*.24)%6.2832;else st.turn=ease(st.turn,st.turn>Math.PI?6.2832:0,5,dt);readK=ease(readK,mode==='entry'?1:0,9,dt);
  if(cur!==lastCur){lastCur=cur;descT=now;lockK=0}
  for(let i=0;i<4;i++){const on=inMenu&&i===cur&&now-modeT>.5;st.sel[i]=ease(st.sel[i],on?1:0,9,dt);const want=inMenu&&!(conf&&i!==cur)&&now-modeT>.12+i*.09;st.rise[i]=ease(st.rise[i],want?1:0,want?6:7,dt);st.spin[i]=ease(st.spin[i],on?Math.PI:0,8,dt);st.hit[i]*=Math.exp(-3*dt)}
  /* he looks towards the chosen standard */
  const ly=inMenu?[-.50,-.34,.34,.50][cur]:sub?-.3:0;st.look[0]=ease(st.look[0],ly+S.def(st.who).rig.yaw,4.5,dt);st.look[1]=ease(st.look[1],ly*.28,3,dt);
  st.flare*=Math.exp(-2.6*dt);st.flash[3]*=Math.exp(-7*dt);if(!(mode==='title'&&now<.2))introFade=ease(introFade,1,2.2,dt);st.fade=introFade*(leaving===null?1:1-sstep(.1,.65,now-leaving));
  logoK=ease(logoK,inMenu?1:0,5,dt);hudK=ease(hudK,inMenu&&!conf&&now-modeT>.45?1:0,9,dt);subK=ease(subK,sub?1:0,7,dt);st.dim=subK*.28;st.lens=(1-subK)*introFade;if(inMenu&&now-modeT>.3)lockK=ease(lockK,1,9,dt);
  const c=st.cam,tg=sub?{x:-.55,y:.12,z:-1.5,tx:-.62,ty:.22}:mode==='title'?{x:0,y:.05,z:-.1,tx:0,ty:.08}:{x:0,y:0,z:conf?-.5:0,tx:0,ty:conf?.12:0};for(const k in tg)c[k]=ease(c[k],tg[k],sub?3.5:3,dt);
  tile-=dt;if(tile<0){tile=2.2;S.flipTile()}

  x.clearRect(0,0,W,LINES);
  if(mode==='title'){const g=x.createLinearGradient(0,170,0,LINES);g.addColorStop(0,'rgba(12,2,3,0)');g.addColorStop(.4,'rgba(12,2,3,.72)');g.addColorStop(1,'rgba(6,1,2,.9)');x.fillStyle=g;x.fillRect(0,170,W,LINES-170)}
  if(subK>.02){x.globalAlpha=subK;const sw=big?560:430,g=x.createLinearGradient(0,0,sw,0);g.addColorStop(0,'rgba(12,2,3,.86)');g.addColorStop(.7,'rgba(12,2,3,.6)');g.addColorStop(1,'rgba(12,2,3,0)');x.fillStyle=g;x.fillRect(0,0,sw,LINES);
   if(readK>.02){x.globalAlpha=readK*subK;const r=x.createLinearGradient(0,0,sw+10,0);r.addColorStop(0,'rgba(12,2,3,.75)');r.addColorStop(.82,'rgba(12,2,3,.68)');r.addColorStop(1,'rgba(12,2,3,0)');x.fillStyle=r;x.fillRect(0,0,sw+10,LINES)}x.globalAlpha=1}
  if(logoK>.03){const g=x.createLinearGradient(0,0,0,78);g.addColorStop(0,`rgba(10,2,3,${.62*logoK})`);g.addColorStop(1,'rgba(10,2,3,0)');x.fillStyle=g;x.fillRect(0,0,W,78)}
  logo(logoK,(1-subK)*sstep(.3,1,introFade));
  menuHud(hudK);subHud(mode==='sub'?subK*pk:0);campHud(mode==='camp'?subK*pk:0);csubHud(mode==='csub'?subK*pk:0);freeHud(mode==='free'?subK*pk:0);fsubHud(mode==='fsub'?subK*pk:0);optHud(mode==='options'?subK*pk:0);codexHud(inCodex?subK:0);
  if(mode==='title'){const b=calm?1:.55+.45*Math.sin(now*4);x.globalAlpha=b*introFade;text(touch?'TAP TO START':'PRESS START',W/2,386,{f:'Nostra',size:21,al:'center',fill:'#ffe6e2',line:'#6a0008',lw:5,track:2});x.globalAlpha=1}
  footer(introFade,touch?null:inMenu?['Arrows: choose','Enter: confirm']:mode==='camp'||mode==='free'?['Arrows: choose    Esc: back','Enter: confirm']:mode==='fsub'?['Arrows: choose    Esc: back','Enter: fight']:mode==='options'?['Arrows: change','Esc: back']:mode==='codex'?['Arrows: choose','Esc: back']:mode==='entry'?['Arrows: turn page','Esc: back']:sub?['','Esc: back']:null);
  S.render(calm?now*.5:now,st,hud,tv)}
 /* NT3.finish('human') marks a campaign finished, NT3.reset() clears every one: for trying the unlocks until the campaigns exist */
 window.NT3={get W(){return W},get mode(){return mode},get cur(){return cur},get cc(){return cc},get fc(){return fc},get who(){return st.who},get won(){return won.slice()},st,act,
  get chars(){return chars().map(c=>c.id)},
  finish(...ids){for(const id of ids)if(NAME[id]&&!won.includes(id))won.push(id);saveProg();cc=Math.min(cc,camps().length);fc=Math.min(fc,chars().length)},reset(){won=[];saveProg();cc=Math.min(cc,camps().length);fc=Math.min(fc,chars().length)}};
 /* index.html#free=<character> opens straight on Free mode, on that character */
 {const m=/^#free(?:=([\w-]+))?/.exec(location.hash);if(m){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}cur=1;hint.hidden=true;openFree();const i=chars().findIndex(c=>c.id===m[1]);if(i>0){fc=i;hy=fgeo().y0+i*fgeo().P;beam(chars()[i].id);tellFree()}}}
 tv.focus({preventScroll:true});requestAnimationFrame(frame)}
}
