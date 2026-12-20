'use strict';
/* Every texture except the hero is painted here at load time, at 2004-sized resolutions. */
const Paint=(()=>{
 let seed=7;const R=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};
 /* tileable fractal noise, 0..1 */
 function fbm(n,base,oct){const out=new Float32Array(n*n);let amp=1,tot=0;
  for(let o=0,f=base;o<oct;o++,f*=2,amp*=.5){const g=Array.from({length:f*f},R);tot+=amp;
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/n*f,Y=y/n*f,i=X|0,j=Y|0,u=X-i,v=Y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),k=(p,q)=>g[(q%f)*f+p%f];
    out[y*n+x]+=amp*lerp(lerp(k(i,j),k(i+1,j),a),lerp(k(i,j+1),k(i+1,j+1),a),b)}}
  let lo=9,hi=-9;for(const v of out){lo=Math.min(lo,v);hi=Math.max(hi,v)}return out.map(v=>(v-lo)/(hi-lo))}
 const ramp=(stops,t)=>{let i=0;while(i<stops.length-2&&t>stops[i+1][0])i++;const[a,c]=stops[i],[b,d]=stops[i+1],k=clamp((t-a)/(b-a));return c.map((v,q)=>lerp(v,d[q],k))};
 function fromNoise(n,f,stops,alpha){const[c,x]=cv(n,n),d=x.createImageData(n,n);for(let i=0;i<n*n;i++){const r=ramp(stops,f[i]);d.data.set([r[0],r[1],r[2],alpha?f[i]*255:255],i*4)}x.putImageData(d,0,0);return c}

 const noise=()=>fromNoise(256,fbm(256,4,6),[[0,[0,0,0]],[1,[255,255,255]]]);
 function metal(stops,scr=50){const a=fbm(128,4,5),b=fbm(128,32,2),c=fromNoise(128,a.map((v,i)=>v*.6+b[i]*.4),stops),x=c.getContext('2d');
  for(let i=0;i<scr;i++){x.strokeStyle=`rgba(${R()<.5?'220,235,255':'4,6,12'},${.08+R()*.16})`;x.lineWidth=.6;x.beginPath();const X=R()*128,Y=R()*128;x.moveTo(X,Y);x.lineTo(X+R()*30-8,Y+R()*6-3);x.stroke()}return c}
 const steel=()=>metal([[0,[34,38,50]],[.45,[84,92,110]],[.75,[138,150,170]],[1,[206,218,232]]]);
 const iron=()=>metal([[0,[14,16,24]],[.5,[38,42,54]],[1,[84,92,108]]]);
 /* landing-deck plates: seams, bolts, scorch, a few running lights */
 function deck(){const n=256,a=fbm(n,4,5),b=fbm(n,32,3),c=fromNoise(n,a.map((v,i)=>v*.6+b[i]*.4),[[0,[16,12,14]],[.5,[42,34,36]],[1,[88,76,78]]]),x=c.getContext('2d');
  const plate=(X,Y,w,h,sh)=>{x.fillStyle=`rgba(${sh>0?'190,200,220':'0,0,8'},${Math.abs(sh)})`;x.fillRect(X,Y,w,h);x.strokeStyle='rgba(2,3,8,.95)';x.lineWidth=3;x.strokeRect(X,Y,w,h);x.strokeStyle='rgba(170,185,215,.35)';x.lineWidth=1;x.beginPath();x.moveTo(X+2.5,Y+h-3);x.lineTo(X+2.5,Y+2.5);x.lineTo(X+w-3,Y+2.5);x.stroke();
   x.fillStyle='rgba(6,8,14,.9)';for(const[i,j]of[[8,8],[w-8,8],[8,h-8],[w-8,h-8]]){x.beginPath();x.arc(X+i,Y+j,2.2,0,7);x.fill()}};
  plate(0,0,160,96,.06);plate(160,0,96,160,-.14);plate(0,96,96,160,-.08);plate(96,160,160,96,.08);plate(96,96,64,64,-.28);
  x.fillStyle='#0a0c14';for(let i=0;i<5;i++)x.fillRect(102+i*11,104,6,48);
  x.fillStyle='#ff4a30';x.fillRect(176,78,64,4);x.fillStyle='#c01818';x.fillRect(20,232,40,4);return c}

 /* sky and skyline share one mapping: each covers 1/0.7 of a 4:3 screen. Horizon at v=HZ.
    Carax, the Grek capital, circling Sagittarius A*, as Nostra Tactics 2's Siege of Carax shows it: a red sky, the black hole's
    shadow with its photon ring, the accretion disc across it (brighter on the side turning towards you) and the disc's far side
    lensed up over the top. ECL is the black hole; dx, dy the bright point the lens flare comes from */
 const HZ=.40, ECL={x:512,y:64,r:34};
 function sky(){const W=1024,H=538,[c,x]=cv(W,H),hz=HZ*H;let g=x.createLinearGradient(0,0,0,H);
  [[0,'#070103'],[.10,'#100206'],[.20,'#210408'],[.28,'#3e070a'],[.34,'#6a0f0c'],[.375,'#a2200f'],[HZ,'#d24a22'],[HZ+.012,'#4a0d0a'],[.6,'#1c0506'],[1,'#090203']].forEach(q=>g.addColorStop(...q));x.fillStyle=g;x.fillRect(0,0,W,H);
  /* stars, thinning towards the burning horizon */
  for(let i=0;i<220;i++){const y=R()**1.5*hz*.8;x.fillStyle=`rgba(255,${190+R()*50|0},${170+R()*40|0},${(1-y/hz)*(.25+R()*.6)})`;const q=R()<.07?2:1;x.fillRect(R()*W,y,q,q)}
  /* long low streaks of red haze */
  for(let i=0;i<14;i++){const y=hz*(.45+R()*.5),w=120+R()*260,X=R()*W;g=x.createRadialGradient(X,y,0,X,y,w);g.addColorStop(0,`rgba(${150+R()*60|0},24,16,${.10+R()*.12})`);g.addColorStop(1,'rgba(120,10,10,0)');x.save();x.translate(X,y);x.scale(1,.08+R()*.06);x.translate(-X,-y);x.fillStyle=g;x.fillRect(X-w,y-w,w*2,w*2);x.restore()}
  const{x:X,y:Y,r}=ECL,tilt=-.16;
  /* the hole's glow on the sky */
  x.globalCompositeOperation='lighter';
  g=x.createRadialGradient(X,Y,r*.9,X,Y,r*5.5);[[0,'rgba(255,150,90,.55)'],[.12,'rgba(230,70,40,.32)'],[.4,'rgba(150,20,24,.16)'],[1,'rgba(60,0,10,0)']].forEach(q=>g.addColorStop(...q));x.fillStyle=g;x.fillRect(0,0,W,H);
  /* the accretion disc: rings of hot gas, white within, red without, brighter on the left where it comes towards you */
  const disc=(a0,a1)=>{for(let i=0;i<34;i++){const k=i/33,q=1.28+k*3.9,hot=1-k;
    const s=x.createLinearGradient(X-r*q,0,X+r*q,0);s.addColorStop(0,`rgba(255,${200+hot*55|0},${120+hot*110|0},${(.30+.5*hot)*(.55+R()*.45)})`);s.addColorStop(.5,`rgba(255,${110+hot*90|0},${50+hot*80|0},${(.16+.36*hot)*(.55+R()*.45)})`);s.addColorStop(1,`rgba(220,${50+hot*70|0},${30+hot*40|0},${(.08+.22*hot)*(.55+R()*.45)})`);
    x.strokeStyle=s;x.lineWidth=1.6+hot*1.2;x.beginPath();x.ellipse(X,Y,r*q,r*q/4.2,tilt,a0,a1);x.stroke()}};
  disc(Math.PI,Math.PI*2);
  /* the far side of the disc, bent up over the top of the shadow */
  for(let i=0;i<10;i++){const q=1.18+i*.07;x.strokeStyle=`rgba(255,${150+i*8},${90+i*6},${.20-i*.016})`;x.lineWidth=2.2;x.beginPath();x.arc(X,Y,r*q,Math.PI+.05,-.05);x.stroke()}
  /* the shadow, and the thin photon ring round it */
  x.globalCompositeOperation='source-over';x.fillStyle='#000';x.beginPath();x.arc(X,Y,r,0,7);x.fill();
  x.globalCompositeOperation='lighter';x.strokeStyle='rgba(255,226,190,.95)';x.lineWidth=1.6;x.beginPath();x.arc(X,Y,r*1.03,0,7);x.stroke();x.strokeStyle='rgba(255,150,100,.35)';x.lineWidth=4;x.beginPath();x.arc(X,Y,r*1.06,0,7);x.stroke();
  /* the near side of the disc, across the front of the shadow */
  disc(0,Math.PI);
  const dx=X-r*1.55,dy=Y+r*.30;g=x.createRadialGradient(dx,dy,0,dx,dy,46);g.addColorStop(0,'#fff');g.addColorStop(.12,'rgba(255,236,210,.9)');g.addColorStop(.4,'rgba(255,140,80,.3)');g.addColorStop(1,'rgba(255,60,40,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.globalCompositeOperation='source-over';ECL.dx=dx/W;ECL.dy=dy/H;return c}
 /* far layer: the Bastion of Carax, Am-Grek's black tower of five floors, at the end of the grand avenue: red light in its slits,
    a ledge at every floor with a spike at each corner, a spire burning red. Around it the red-lit Grek halls, obelisks and braziers
    along the avenue, and grey rock split by glowing forge-cracks */
 function far(){const W=1024,H=538,[c,x]=cv(W,H),hz=HZ*H,poly=(pts,col)=>{x.fillStyle=col;x.beginPath();pts.forEach(p=>x.lineTo(...p));x.fill()};
  const glow=(X,Y,rad,col,a)=>{const o=x.globalCompositeOperation;x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,rad);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.35,`rgba(${col},${a*.35})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(X-rad,Y-rad,rad*2,rad*2);x.globalCompositeOperation=o};
  /* the rock ridges round the city, with forge-cracks glowing in them */
  const ridge=(base,amp,col,k)=>{const pts=[[0,hz+30]];for(let i=0;i<=W;i+=12){const y=hz-base-amp*(Math.abs(Math.sin(i*.011*k+k))*.55+R()*.45)*(.35+.65*Math.min(1,Math.abs(i-512)/360));pts.push([i,y])}pts.push([W,hz+30]);poly(pts,col);return pts};
  const back=ridge(10,48,'#2a0b0d',1.3);
  x.strokeStyle='rgba(255,110,40,.75)';x.lineWidth=1.2;for(let i=0;i<22;i++){let X=R()*W,Y=hz-4-R()*16;x.beginPath();x.moveTo(X,Y);for(let s=0;s<6;s++){X+=(R()-.5)*16;Y+=R()*4-1;x.lineTo(X,Y)}x.stroke()}
  /* Grek halls: stepped blocks of dark stone with red-lit windows */
  const hall=(X,w,h,col)=>{const y=hz+6;poly([[X-w/2,y],[X-w/2,y-h],[X+w/2,y-h],[X+w/2,y]],col);poly([[X-w*.35,y-h],[X-w*.35,y-h-h*.18],[X+w*.35,y-h-h*.18],[X+w*.35,y-h]],col);
   for(let r=0;r<h/9-1;r++)for(let q=0;q<w/7-1;q++)if(R()<.45){x.fillStyle=`rgba(255,${40+R()*50|0},24,${.45+R()*.5})`;x.fillRect(X-w/2+4+q*7,y-h+5+r*9,2.6,3.4)}
   if(R()<.5){x.fillStyle=col;x.fillRect(X-.8,y-h-h*.18-16,1.6,16);x.fillStyle='rgba(255,60,30,.9)';x.fillRect(X-1.2,y-h-h*.18-18,2.4,2.4)}};
  for(let i=0;i<26;i++){const s=R()<.5?-1:1,d=150+R()*360,w=18+R()*34,h=16+R()*(70-d*.08);hall(512+s*d,w,Math.max(14,h),R()<.5?'#1a080b':'#140608')}
  ridge(2,16,'#1c0608',2.3);
  /* the grand avenue: obelisks with gold caps, and red braziers between them, closing on the Bastion's door */
  for(const s of[-1,1])for(let k=0;k<6;k++){const X=512+s*(140+k*62),h=26+k*11,w=3+k*.9,y=hz+6+k*2.4;
   poly([[X-w,y],[X-w*.62,y-h],[X,y-h-w*1.4],[X+w*.62,y-h],[X+w,y]],'#2a2224');poly([[X-w*.62,y-h],[X,y-h-w*1.4],[X+w*.62,y-h]],'#c89440');
   x.fillStyle=s<0?'rgba(255,90,60,.35)':'rgba(0,0,0,.35)';x.fillRect(s<0?X+w*.2:X-w,y-h,w*.8,h);
   const bx=X+s*31,by=y+1,bw=2.2+k*.5;poly([[bx-bw,by],[bx-bw*.5,by-bw*3],[bx+bw*.5,by-bw*3],[bx+bw,by]],'#160608');poly([[bx-bw*1.4,by-bw*3],[bx+bw*1.4,by-bw*3],[bx+bw,by-bw*3.8],[bx-bw,by-bw*3.8]],'#2a0c0c');
   x.fillStyle='rgba(255,140,60,.95)';x.fillRect(bx-bw*.8,by-bw*4.6,bw*1.6,bw*.9);glow(bx,by-bw*4.4,10+k*3,'255,70,30',.9)}
  /* ---- the Bastion ---- */
  const C=512,base=hz+18,FH=30,ws=[250,212,174,136,98],slit='255,36,20';
  const face=(x0,x1,y0,y1)=>{const g=x.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#2a0a0c');g.addColorStop(.06,'#120507');g.addColorStop(.5,'#0b0405');g.addColorStop(.94,'#080304');g.addColorStop(1,'#1a0607');x.fillStyle=g;x.fillRect(x0,y0,x1-x0,y1-y0)};
  for(let f=0;f<5;f++){const w=ws[f],y1=base-f*FH,y0=y1-FH,x0=C-w/2,x1=C+w/2;face(x0,x1,y0,y1);
   /* faint courses of stone, and red slits in a row across the floor */
   x.fillStyle='rgba(255,60,50,.05)';for(let y=y0+7;y<y1;y+=7)x.fillRect(x0,y,w,1);
   const n=Math.floor((w-14)/12);for(let i=0;i<n;i++){const sx=C-(n-1)*6+i*12,sy=y0+FH*.34;glow(sx,sy+5,9,slit,.22);x.fillStyle=`rgba(${slit},.95)`;x.fillRect(sx-1.1,sy,2.2,10);x.fillStyle='rgba(255,170,130,.9)';x.fillRect(sx-.5,sy+2,1,6)}
   /* the ledge at the top of the floor, catching the red light, with a spike at each corner */
   const lw=w+12,ly=y0-4;x.fillStyle='#24181a';x.fillRect(C-lw/2,ly,lw,5);x.fillStyle='rgba(255,90,60,.55)';x.fillRect(C-lw/2,ly,lw,1.2);x.fillStyle='#050203';x.fillRect(C-lw/2,ly+4,lw,1.4);
   for(const s of[-1,1]){const sx=C+s*(lw/2-3);poly([[sx-3,ly],[sx-2,ly-7],[sx,ly-13],[sx+2,ly-7],[sx+3,ly]],'#0e0506');x.fillStyle='rgba(255,90,60,.6)';x.fillRect(sx-.5+s*-.8,ly-11,1,9)}}
  /* the door, red behind its frame */
  x.fillStyle='#050203';x.fillRect(C-13,base-26,26,26);x.fillStyle=`rgba(${slit},.9)`;x.fillRect(C-9,base-22,18,22);glow(C,base-12,40,slit,.35);
  /* crown: a block, the spire, and the red light burning at its tip */
  const top=base-5*FH-4;face(C-17,C+17,top-22,top);x.fillStyle='rgba(255,90,60,.5)';x.fillRect(C-17,top-22,34,1.2);
  poly([[C-7,top-22],[C-4,top-58],[C-2,top-72],[C+2,top-72],[C+4,top-58],[C+7,top-22]],'#0c0405');x.fillStyle='rgba(255,90,60,.4)';x.fillRect(C-5,top-56,1,32);
  const tip=top-78;x.fillStyle='rgba(255,60,30,1)';x.fillRect(C-2.6,tip,5.2,8);x.fillStyle='rgba(255,220,190,1)';x.fillRect(C-1,tip+2,2,4);glow(C,tip+4,46,'255,50,24',.9);glow(C,tip+4,14,'255,200,160',.8);
  x.strokeStyle='rgba(255,120,90,.5)';x.lineWidth=1;x.beginPath();x.moveTo(C,tip);x.lineTo(C,tip-14);x.stroke();
  /* red smoke and the forge-glow settling over the foot of it all */
  const f=x.createLinearGradient(0,hz-16,0,hz+46);f.addColorStop(0,'rgba(190,40,28,0)');f.addColorStop(.5,'rgba(110,20,18,.55)');f.addColorStop(1,'rgba(52,10,10,1)');x.globalCompositeOperation='source-atop';x.fillStyle=f;x.fillRect(0,hz-16,W,70);x.globalCompositeOperation='source-over';return c}

 /* holographic war table: hex sectors, black against blood red */
 const MAP=[];{const s=46;for(let q=-5;q<=5;q++)for(let r=-5;r<=5;r++){const x=s*(q+r/2),y=s*.866*r,d=Math.hypot(x,y);if(d<196&&R()>.07)MAP.push({x:256+x,y:256+y,blue:y>24})}}
 const hexP=(x,X,Y,r)=>{x.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath()};
 function table(c){const[cc,x]=c?[c,c.getContext('2d')]:cv(512,512);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,512,512);
  const g=x.createRadialGradient(256,256,20,256,256,256);g.addColorStop(0,'#200608');g.addColorStop(.86,'#0c0405');g.addColorStop(.9,'#060203');x.fillStyle=g;x.beginPath();x.arc(256,256,256,0,7);x.fill();
  x.strokeStyle='#40302f';x.lineWidth=22;x.beginPath();x.arc(256,256,243,0,7);x.stroke();x.strokeStyle='#140a0b';x.lineWidth=3;for(const r of[231,254]){x.beginPath();x.arc(256,256,r,0,7);x.stroke()}
  for(let i=0;i<24;i++){const a=i/24*6.2832;x.lineWidth=i%6?5:9;x.strokeStyle=i%6?'#ff4436':'#ffd2c4';x.beginPath();x.arc(256,256,243,a,a+(i%6?.12:.17));x.stroke()}
  x.strokeStyle='rgba(255,50,40,.45)';x.lineWidth=2;for(const r of[222,150,80]){x.beginPath();x.arc(256,256,r,0,7);x.stroke()}
  for(const t of MAP){hexP(x,t.x,t.y,23);x.fillStyle=t.blue?'#120607':'#6e0a10';x.fill();hexP(x,t.x,t.y,15);x.fillStyle=t.blue?'#22100f':'#b8121c';x.fill();hexP(x,t.x,t.y,22.5);x.lineWidth=3;x.strokeStyle=t.blue?'#4a2224':'#ff4a3c';x.stroke()}
  return cc}
 /* the layer of light floating over it */
 function holo(c){const[cc,x]=c?[c,c.getContext('2d')]:cv(512,512);x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,512,512);x.lineWidth=2.5;
  for(const t of MAP){hexP(x,t.x,t.y,22);x.strokeStyle=t.blue?'#3a0c0c':'#e0201c';x.stroke()}
  x.globalCompositeOperation='lighter';for(let i=0;i<40;i++){x.fillStyle=`rgba(255,40,30,${.5*(1-i/40)**2})`;x.beginPath();x.moveTo(256,256);x.arc(256,256,216,-i*.028-.03,-i*.028);x.fill()}return cc}

 const EMBLEM={ // drawn in a 100x100 box
  campaign(x){ // command spire under a ringed world
   const P=[[50,0],[55,26],[62,30],[65,52],[78,57],[82,78],[94,82],[94,94],[6,94],[6,82],[18,78],[22,57],[35,52],[38,30],[45,26]];x.moveTo(...P[0]);P.slice(1).forEach(p=>x.lineTo(...p));x.closePath();x.moveTo(44,94);x.lineTo(56,94);x.lineTo(56,76);x.lineTo(50,70);x.lineTo(44,76);x.closePath()},
  free(x){for(const s of[1,-1]){const p=(a,b)=>[50+s*a,b];x.moveTo(...p(46,2));x.lineTo(...p(44,20));x.lineTo(...p(-14,75));x.lineTo(...p(-9,84));x.lineTo(...p(-16,90));x.lineTo(...p(-23,81));x.lineTo(...p(-36,94));x.lineTo(...p(-44,86));x.lineTo(...p(-31,73));x.lineTo(...p(-40,66));x.lineTo(...p(-34,59));x.lineTo(...p(-25,64));x.lineTo(...p(30,4));x.closePath()}},
  options(x){for(let i=0;i<6;i++){const a=i/6*6.2832,w=.27,q=(t,r)=>[50+Math.cos(t)*r,50+Math.sin(t)*r];if(!i)x.moveTo(...q(a-w,46));else x.lineTo(...q(a-w,46));x.lineTo(...q(a+w,46));x.lineTo(...q(a+w+.1,34));x.lineTo(...q(a+6.2832/6-w-.1,34))}x.closePath();for(let i=6;i>=0;i--){const a=i*Math.PI/3;x[i===6?'moveTo':'lineTo'](50+Math.cos(a)*16,50+Math.sin(a)*16)}x.closePath()},
  codex(x){for(const s of[1,-1]){const p=(a,b)=>[50+s*a,b];x.moveTo(...p(3,24));x.lineTo(...p(14,14));x.lineTo(...p(47,14));x.lineTo(...p(47,72));x.lineTo(...p(16,72));x.lineTo(...p(3,86));x.closePath();if(s<0){/* lines on both pages */}}
   for(const s of[1,-1])for(let i=0;i<3;i++){const a=50+s*17,b=50+s*38,y=27+i*14;x.moveTo(a,y);x.lineTo(a,y+5);x.lineTo(b,y+5);x.lineTo(b,y);x.closePath()}}};
 /* standards are projected light: black glass with a field of blood red in the middle, the emblem cut out of it in black.
    lit: the chosen standard, its red burning brighter */
 function banner(kind,lit){const W=160,H=260,[c,x]=cv(W,H),C=lit?{r0:'rgba(226,22,28,.96)',r1:'rgba(132,4,10,.92)',e:'#ff3a2c',m:'#ff6a54',k:'#ffb4a4',hx:.16}:{r0:'rgba(128,8,14,.92)',r1:'rgba(58,2,6,.88)',e:'#2a0a0c',m:'#a01c1e',k:'#c8342c',hx:.09};
  const path=o=>{x.beginPath();x.moveTo(2+o,-2);x.lineTo(W-2-o,-2);x.lineTo(W-2-o,H-6-o*2.2);x.lineTo(W/2,H-56-o);x.lineTo(2+o,H-6-o*2.2);x.closePath()};
  path(0);x.save();x.clip();let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(12,6,7,1)');g.addColorStop(.5,'rgba(2,1,1,1)');g.addColorStop(1,'rgba(14,6,7,1)');x.fillStyle=g;x.fillRect(0,0,W,H);
  /* the red middle */
  path(27);g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,C.r0);g.addColorStop(.5,C.r1);g.addColorStop(1,C.r0);x.fillStyle=g;x.fill();
  x.strokeStyle='#ff4a3a';x.globalAlpha=C.hx;x.lineWidth=1.2;for(let j=-1;j<16;j++)for(let i=-1;i<9;i++){hexP(x,i*20+(j&1)*10,j*17.3,11.2);x.stroke()}x.globalAlpha=1;
  x.restore();x.lineWidth=lit?5:3;x.strokeStyle=C.e;path(2);x.stroke();x.lineWidth=1.6;x.strokeStyle=C.m;path(27);x.stroke();
  x.fillStyle=C.m;x.fillRect(27,20,28,4);x.fillRect(59,20,8,4);x.fillRect(W-35,20,8,4);
  x.save();x.translate(30,52);x.beginPath();EMBLEM[kind](x);x.lineJoin='miter';x.shadowColor=lit?'#ff2a1a':'#000';x.shadowBlur=lit?14:6;x.lineWidth=3;x.strokeStyle=C.k;x.stroke();x.shadowBlur=0;x.fillStyle='#070203';x.fill(kind==='free'?'nonzero':'evenodd');x.restore();return c}
 const white=()=>{const[c,x]=cv(4,4);x.fillStyle='#fff';x.fillRect(0,0,4,4);return c};
 const grad=()=>{const[c,x]=cv(8,64),g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#000');g.addColorStop(.75,'#444');g.addColorStop(1,'#fff');x.fillStyle=g;x.fillRect(0,0,8,64);return c};
 const ghost=()=>{const[c,x]=cv(64,64);hexP(x,32,32,29);const g=x.createRadialGradient(32,32,4,32,32,30);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,.8)');x.fillStyle=g;x.fill();x.lineWidth=2;x.strokeStyle='#fff';x.stroke();return c};
 function ship(){const[c,x]=cv(128,40),p=(pts,col)=>{x.fillStyle=col;x.beginPath();pts.forEach(q=>x.lineTo(...q));x.fill()};p([[4,22],[22,14],[58,10],[70,4],[84,4],[88,12],[112,14],[124,20],[112,26],[60,32],[24,28]],'#160a16');p([[40,28],[70,28],[60,38],[48,36]],'#100710');for(let i=0;i<9;i++){x.fillStyle=i%3?'#ffb868':'#ff6a40';x.fillRect(34+i*8,18+(i%2)*3,3,1.6)}return c}
 function glow(){const[c,x]=cv(64,64),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return c}
 function star(){const[c,x]=cv(128,128);x.globalCompositeOperation='lighter';const g=x.createRadialGradient(64,64,0,64,64,30);g.addColorStop(0,'#fff');g.addColorStop(.3,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  for(const[a,l,w]of[[0,64,2.4],[Math.PI/2,40,1.8],[.78,22,1.2],[-.78,22,1.2]]){x.save();x.translate(64,64);x.rotate(a);const k=x.createLinearGradient(-l,0,l,0);k.addColorStop(0,'rgba(255,255,255,0)');k.addColorStop(.5,'#fff');k.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=k;x.beginPath();x.moveTo(-l,0);x.lineTo(0,-w);x.lineTo(l,0);x.lineTo(0,w);x.fill();x.restore()}return c}
 function smoke(){const n=128,f=fbm(n,4,5),[c,x]=cv(n,n),d=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const r=Math.hypot(i-64,j-64)/64,a=clamp(1-r)*sstep(.25,.8,f[j*n+i]);d.data.set([255,255,255,a*255],(j*n+i)*4)}x.putImageData(d,0,0);return c}
 /* sphere map: burning horizon below, Carax's red sky above */
 function env(){const[c,x]=cv(64,64),g=x.createLinearGradient(0,0,0,64);[[0,'#080203'],[.2,'#4a1a1a'],[.34,'#ffe0d4'],[.43,'#a86a5c'],[.5,'#e0401c'],[.56,'#140607'],[.8,'#6a1414'],[1,'#070202']].forEach(s=>g.addColorStop(...s));x.fillStyle=g;x.fillRect(0,0,64,64);return c}
 return{fbm,noise,deck,steel,iron,white,grad,ghost,ship,sky,far,table,holo,MAP,ECL,banner,glow,star,smoke,env,HZ,R}})();
