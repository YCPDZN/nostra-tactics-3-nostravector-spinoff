'use strict';
/* Nostra Tactics 3's battles: Nostra Tactics 2's battle engine, inside index.html. js/menu.js loads js/battle.bundle.js (the files of
   js/battle/, this one last, packed into one scope by tools/bundle_battle.py) the first time a battle is chosen, and calls
   NT3Battle.open({b, who, army, exit}). That goes straight to the battle's briefing (unit info, map, equipment, conditions) and the
   fight, both Nostra Tactics 2's (js/battle/campaign.js and battle.js), on a canvas of its own (#tvb) laid over the menu's, and calls
   exit() when it is over, to go back to Free mode. Adapted from Nostra Tactics 2's js/menu.js: its HUD helpers, input and frame loop,
   without its title, menu, Options and Codex, and recoloured to this game's blood red. Settings are Nostra Tactics 3's own (local
   storage nostra-tactics-3-settings), read each time a battle opens. */
const NT3BattleMake=()=>{
const tv=document.getElementById('tvb'),say=document.getElementById('say');
const COPY='\u00a92004 NOSTRAVECTOR';
const touch=matchMedia('(pointer: coarse)').matches;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the battle open now (who, army, and how to go back), and whether one is */
let job=null,active=false;
const home=()=>{if(!active)return;active=false;stopSound();tv.hidden=true;const j=job;job=null;if(j&&j.exit)j.exit()};
const stopSound=()=>{try{Sound.fight(0);Sound.war(0);Sound.cut(null);Sound.boss(null);Sound.shut();Sound.wind(0)}catch(e){}};
const cfg={music:6,sfx:8,tv:0,wide:0,diff:DIFF_DEFAULT};
const readCfg=()=>{try{Object.assign(cfg,JSON.parse(localStorage.getItem('nostra-tactics-3-settings')||'{}'))}catch(e){}if(!DIFFS[cfg.diff])cfg.diff=DIFF_DEFAULT;DIFF.i=cfg.diff};
readCfg();
const G=makeGL(tv);
let booted=null;
async function boot(){
 const S=makeScene(G),hud=document.createElement('canvas'),x=hud.getContext('2d');
 tv.addEventListener('webglcontextlost',e=>e.preventDefault());
 const font=(n,d)=>new FontFace(n,`url(data:font/woff;base64,${d})`).load().then(f=>document.fonts.add(f));
 await Promise.all([S.ready,...Object.entries(UI.fonts).map(([n,d])=>font(n,d))]);

 /* --- state --- */
 let now=0,lock=0,shown=0,failed='';
 const st={sel:[0,0,0,0],rise:[0,0,0,0],spin:[0,0,0,0],hit:[0,0,0,0],look:[S.def('darius').rig.yaw,0,0],who:'darius',swap:0,turn:0,flare:0,flash:[1,.42,.36,0],lens:0,fade:0,dim:0,cam:{x:-.55,y:.12,z:-1.5,tx:-.62,ty:.22},tv:cfg.tv,calm};
 Object.assign(Sound.vol,{music:cfg.music,sfx:cfg.sfx});

 /* --- sizing --- */
 let W=640,rot=false,big=false;const hint=document.getElementById('turn');
 function layout(){const u=innerWidth,v=innerHeight,r=touch&&v>u*1.05&&u<600;if(r!==rot||!r)hint.hidden=!r;rot=r;tv.style.setProperty('--turn',r?'90deg':'0deg');const w=r?v:u,h=r?u:v;
  W=touch?clamp(Math.round(240*w/h)*2,640,1040):cfg.wide?852:640;const asp=W/480;let cw=Math.min(w,h*asp),ch=cw/asp;tv.style.width=cw+'px';tv.style.height=ch+'px';big=touch&&W>=760&&ch<600;
  const d=Math.min(devicePixelRatio||1,touch?2.5:2,1600/ch);tv.width=Math.max(320,Math.round(cw*d));tv.height=Math.max(224,Math.round(ch*d));S.size(W);hud.width=W;hud.height=LINES}
 addEventListener('resize',()=>{if(active)layout()});addEventListener('orientationchange',()=>setTimeout(()=>{if(active)layout()},250));

 /* --- flow --- */
 const tell=s=>{say.textContent=s};
 function wake(){Sound.init();Sound.apply()}
 function act(a){if(!active)return;if(failed){if(a==='ok'||a==='back')home();return}if(now<lock)return;wake();C.act(a)}
 let want='darius';
 function beam(w){want=w;if(st.who===w)return;if(!S.def(w)){S.load(w).then(()=>{if(want===w)beam(w)},()=>{});return}st.who=w;st.swap=calm?0:1;st.turn=calm?0:6.0}
 const KEYS={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',Enter:'ok',Space:'ok',KeyZ:'ok',NumpadEnter:'ok',Escape:'back',Backspace:'back',KeyX:'back',KeyQ:'rotl',KeyE:'rotr'};
 addEventListener('keydown',e=>{if(!active||e.ctrlKey||e.metaKey||e.altKey)return;const a=KEYS[e.code];if(!a)return;e.preventDefault();if(e.repeat&&(a==='ok'||a==='back'))return;act(a)});
 /* pointer */
 const pos=e=>{const r=tv.getBoundingClientRect();return rot?[(e.clientY-r.top)/r.height*W,(r.right-e.clientX)/r.width*LINES]:[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*LINES]};
 const inR=(X,Y,r,m=6)=>X>=r[0]-m&&X<=r[0]+r[2]+m&&Y>=r[1]-m&&Y<=r[1]+r[3]+m;
 const backR=()=>[W-126,392,104,46];
 const hasBack=()=>touch&&C.canBack;
 let pressT=-9;
 tv.addEventListener('pointermove',e=>{if(!active)return;const[X,Y]=pos(e);tv.style.cursor=C.move(X,Y,e)||'default'});
 tv.addEventListener('pointerdown',e=>{if(!active||e.button)return;tv.focus({preventScroll:true});if(failed){home();return}if(now<lock)return;const[X,Y]=pos(e);hint.hidden=true;
  if(hasBack()&&inR(X,Y,backR())){pressT=now;act('back');return}
  wake();C.down(X,Y,e.pointerType==='touch')});
 const lift=()=>{if(active)C.up()};
 addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
 /* phones only start sound when a tap ends */
 for(const n of['touchend','click'])addEventListener(n,()=>{if(!active)return;wake();if(touch)Sound.unlock()});
 for(const n of['gesturestart','gesturechange','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
 tv.addEventListener('contextmenu',e=>{e.preventDefault();act('back')});
 document.addEventListener('visibilitychange',()=>{if(active)Sound.hush(document.hidden)});
 /* gamepad (the battle reads the pad itself while it runs) */
 let pad={};function pads(){const p=[...(navigator.getGamepads?.()||[])].find(Boolean);if(!p)return;const b=i=>p.buttons[i]?.pressed,ax=p.axes,n={left:b(14)||ax[0]<-.6,right:b(15)||ax[0]>.6,up:b(12)||ax[1]<-.6,down:b(13)||ax[1]>.6,ok:b(0)||b(9),back:b(1),rotl:b(4),rotr:b(5)};for(const k in n)if(n[k]&&!pad[k])act(k);pad=n}

 /* --- HUD helpers, as Nostra Tactics 2 lends them to its campaign screens and battles, in this game's blood red (js/menu.js) --- */
 const chrome=(y,h)=>{const g=x.createLinearGradient(0,y-h,0,y);g.addColorStop(0,'#ffffff');g.addColorStop(.46,'#ffc2b8');g.addColorStop(.54,'#9a1218');g.addColorStop(1,'#ffd6cc');return g};
 function text(s,X,Y,{f='Heros',size=15,fill='#f3e4e2',al='left',line='rgba(14,2,4,.95)',lw=4,track=0,sh=true}={}){x.font=`${size}px ${f}`;x.textAlign=al;x.textBaseline='alphabetic';x.letterSpacing=track+'px';x.lineJoin='round';
  if(sh){x.fillStyle='rgba(0,0,0,.55)';x.fillText(s,X+2,Y+2)}if(lw){x.lineWidth=lw;x.strokeStyle=line;x.strokeText(s,X,Y)}x.fillStyle=fill;x.fillText(s,X,Y);x.letterSpacing='0px'}
 function footer(a,keys){x.globalAlpha=a;const lf=hasBack();text(COPY,lf?22:W/2,lf?440:437,{size:13,al:lf?'left':'center',fill:'#e6cfcc',lw:3,track:.8});if(keys){text(keys[0],22,437,{size:13,fill:'#b88e8a',lw:3});text(keys[1],W-22,437,{size:13,al:'right',fill:'#b88e8a',lw:3})}x.globalAlpha=1}
 function button(r,s,{size=16,on=true,hot=false}={}){const[X,Y,w,h]=r,c=10;x.beginPath();x.moveTo(X+c,Y);x.lineTo(X+w,Y);x.lineTo(X+w,Y+h-c);x.lineTo(X+w-c,Y+h);x.lineTo(X,Y+h);x.lineTo(X,Y+c);x.closePath();const g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,hot?'rgba(200,20,26,.95)':'rgba(40,6,8,.92)');g.addColorStop(1,hot?'rgba(110,4,10,.95)':'rgba(8,2,3,.94)');x.fillStyle=g;x.fill();x.lineWidth=3;x.strokeStyle='#120204';x.stroke();x.lineWidth=1.5;x.strokeStyle='#e8302c';x.stroke();
  if(s==='<'||s==='>'){const k=s==='<'?-1:1,A=X+w/2,B=Y+h/2;x.globalAlpha*=on?1:.25;x.fillStyle='#ffe6e2';x.beginPath();x.moveTo(A+k*9,B);x.lineTo(A-k*7,B-12);x.lineTo(A-k*7,B+12);x.fill();x.globalAlpha/=on?1:.25}else text(s,X+w/2,Y+h/2+size*.36,{f:'Nostra',size,al:'center',fill:'#fff',lw:4,track:.6})}
 const fits=new Map();
 function fit(ps,w,h,sizes,gap=8){const k=ps[0]+w+h+sizes;if(!fits.has(k))fits.set(k,sizes.find(z=>ps.reduce((n,p)=>n+wrap(p,z+'px Heros',w).length*Math.round(z*1.24)+gap,0)<=h)||sizes.at(-1));const z=fits.get(k);return[z,Math.round(z*1.24)]}
 const wraps=new Map();
 function wrap(s,font,w){const k=font+w+s;if(wraps.has(k))return wraps.get(k);x.font=font;const out=[];let l='';for(const t of s.split(' ')){const n=l?l+' '+t:t;if(x.measureText(n).width>w&&l){out.push(l);l=t}else l=n}out.push(l);wraps.set(k,out);return out}
 function para(s,X,Y,w,lh,o){for(const l of wrap(s,`${o.size}px ${o.f||'Heros'}`,w)){text(l,X,Y,o);Y+=lh}return Y}
 const bar=(X,y,w,h2=16)=>{const h=x.createLinearGradient(X-12,0,X+w,0);h.addColorStop(0,'rgba(176,14,22,.95)');h.addColorStop(1,'rgba(90,4,8,.10)');x.fillStyle=h;x.fillRect(X-12,y-h2,w,h2*2);x.fillStyle='#ff8a7a';x.fillRect(X-12,y-h2,4,h2*2)};
 const rule=(L,y,w)=>{const g=x.createLinearGradient(L,0,L+w,0);g.addColorStop(0,'#ff5a48');g.addColorStop(.6,'#a80c14');g.addColorStop(1,'rgba(120,6,10,0)');x.fillStyle=g;x.fillRect(L,y,w,3)};
 const plateName=(a,d)=>{const y=touch?352:392;text(d.name,W-22-(1-a)*-40,y,{f:'Nostra',size:big?20:17,al:'right',fill:chrome(y,big?15:13),lw:5,track:.6});text(d.rank,W-22-(1-a)*-40,y+(big?22:19),{size:15,al:'right',fill:'#e6cfcc'})};
 const cS=touch?42:30;

 /* noFree: Nostra Tactics 2's Free mode screen is Nostra Tactics 3's own (js/menu.js), so wherever the battle would go back to it, it goes home */
 const C=makeCampaign({pos,x,S,st,text,chrome,para,wrap,fit,button,bar,rule,plateName,beam,calm,touch,tell,cfg,cY:i=>(touch?126:120)+i*cS,cS,exit:home,W:()=>W,big:()=>big,noFree:1,tv});

 /* --- loop --- */
 let last=performance.now(),due=0,T0=last;
 const ease=(a,b,r,dt)=>a+(b-a)*(1-Math.exp(-r*dt));
 function frame(ms){if(!active)return;requestAnimationFrame(frame);if(touch){if(ms<due)return;due=ms+12}const dt=Math.min(.05,(ms-last)/1000);last=ms;now=(ms-T0)/1000;pads();
  /* black until the briefing is up: the war table behind it is Nostra Tactics 2's */
  if(C.staged)shown=ease(shown,1,2.2,dt);
  st.swap*=Math.exp(-5*dt);if(st.swap<.01)st.swap=0;st.turn=0;st.flare*=Math.exp(-2.6*dt);st.flash[3]*=Math.exp(-7*dt);
  if(!failed)C.frame(dt,now);st.fade=shown*C.fade;
  x.clearRect(0,0,W,LINES);
  if(C.staged)C.hud(1);
  else{x.fillStyle='#000';x.fillRect(0,0,W,LINES);const b=calm?1:.55+.45*Math.sin(now*4);x.globalAlpha=failed?1:b;text(failed?'THIS BATTLE COULD NOT BE OPENED':'NOW LOADING',W/2,232,{f:'Nostra',size:21,al:'center',fill:'#ffe6e2',line:'#6a0008',lw:5,track:2});x.globalAlpha=1;
   if(failed)text('Press Enter or tap to go back to Free mode.',W/2,262,{size:16,al:'center'})}
  if(hasBack())button(backR(),'BACK',{hot:now-pressT<.2});
  if(C.staged&&C.footer)footer(shown,touch?null:C.hints());
  S.render(calm?now*.5:now,st,hud,tv)}
 window.NT3B={get W(){return W},get camp(){return C.screen},st,act,C};
 /* a battle starts: the settings as they are now, black until its briefing is up, and the frame loop running while it lasts */
 return o=>{readCfg();Object.assign(Sound.vol,{music:cfg.music,sfx:cfg.sfx});st.tv=cfg.tv;layout();Sound.apply();wake();
  shown=0;failed='';lock=0;last=performance.now();T0=last-now*1000;
  if(!C.quick(o.b||'expedition',o.army|0,o.who))failed='This battle could not be opened for '+o.who+'.';
  tell(failed||'Loading the battle.');tv.focus({preventScroll:true});requestAnimationFrame(frame)}}
return{
 /* open({b: battle, who: character, army: 0 or 1, exit()}): false if WebGL 2 is missing */
 open(o){if(!G)return false;job=o;active=true;tv.hidden=false;(booted||(booted=boot())).then(start=>{if(active&&job===o)start(o)});return true},
 get active(){return active}}};
window.NT3Battle=NT3BattleMake();
