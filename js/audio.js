'use strict';
/* Menu theme (assets/main_menu_theme.mp3: "The Catharsis" by cheafpicproductions, Nostra Tactics 3's main menu theme;
   to change it, drop a new file in under the same name), Nostra Tactics 2's synthesised menu sounds, and the characters' recorded
   lines (assets/voice, listed in js/combat.js), which play at the Effects volume as they did in Nostra Tactics 2. */
const Sound=(()=>{
 let ac=null,sfx,sverb,playing=false,stuck=false,lastFx={};const vol={music:6,sfx:8};
 /* a plain audio element: pages opened from disk may not route media files through Web Audio */
 const theme=new Audio('assets/main_menu_theme.mp3');theme.loop=true;theme.preload='auto';
 /* iPhones ignore audio.volume; there, hosted pages put the theme through Web Audio instead (pages opened from disk cannot) */
 const fixed=(()=>{const a=new Audio();a.volume=.5;return a.volume!==.5})();let lane=null;
 /* spoken lines share one element, which a phone only has to unlock once */
 const speech=new Audio();speech.preload='auto';const sayVol=()=>clamp((vol.sfx/10)**1.6*1.25);
 const loud=()=>(vol.music/10)**1.6*.9,run=a=>a.play().catch(()=>{stuck=true});
 function init(){if(ac){ac.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();build(ac)}
 let nz;
 function build(c){const out=c.createDynamicsCompressor();out.threshold.value=-12;out.ratio.value=5;out.connect(c.destination);sfx=c.createGain();sfx.connect(out);
  nz=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const ir=c.createBuffer(2,c.sampleRate*1.6,c.sampleRate);for(let k=0;k<2;k++){const a=ir.getChannelData(k);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**3}
  sverb=c.createConvolver();sverb.buffer=ir;const g=c.createGain();g.gain.value=.25;sverb.connect(g);g.connect(sfx);
  if(fixed&&/^http/.test(location.protocol))try{lane=c.createGain();c.createMediaElementSource(theme).connect(lane).connect(c.destination)}catch(e){lane=null}
  apply()}
 function apply(){stuck=false;const v=clamp(loud());if(lane)lane.gain.value=v;else theme.volume=v;theme.muted=!vol.music;speech.volume=sayVol();speech.muted=!vol.sfx;if(ac)sfx.gain.setTargetAtTime((vol.sfx/10)**1.6*.9,ac.currentTime,.02)}
 const env=(t,a,d,p)=>{const g=ac.createGain();g.gain.value=0;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0005,t+a+d);return g};
 function osc(type,f,t,dur,g,to){const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);o.connect(g);o.start(t);o.stop(t+dur+.05);return o}
 function noise(t,dur,type,f,q,p,dest,to){const s=ac.createBufferSource();s.buffer=nz;const b=ac.createBiquadFilter();b.type=type;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+dur);b.Q.value=q;const g=env(t,.002,dur,p);s.connect(b).connect(g);g.connect(dest);s.start(t,Math.random());s.stop(t+dur+.1);return g}
 const taikoTo=t=>{const g=env(t,.003,.6,.8);g.connect(sfx);g.connect(sverb);osc('sine',130,t,.6,g,50)};
 const E={
  move(){const t=ac.currentTime;const g=env(t,.001,.07,.16);g.connect(sfx);osc('square',1320,t,.05,g);const h=env(t+.045,.001,.12,.16);h.connect(sfx);h.connect(sverb);osc('square',1980,t+.045,.1,h);noise(t,.14,'bandpass',3200,5,.28,sfx,7800)},
  ok(){const t=ac.currentTime;noise(t,.28,'bandpass',1800,1.4,.75,sfx,8200);const G=env(t+.02,.004,1.7,.36);G.connect(sfx);G.connect(sverb);for(const[f,x]of[[98,1],[147.5,.7],[233,.45],[371,.28],[590,.16]]){const g=ac.createGain();g.gain.value=x;g.connect(G);osc('sine',f*1.01,t+.02,1.7,g,f)}noise(t+.02,.4,'highpass',5200,1,.16,sfx);const z=env(t,.01,.5,.22),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4200;z.connect(lp);lp.connect(sfx);lp.connect(sverb);osc('sawtooth',110,t,.42,z,1760);const b=env(t+.4,.004,.8,.8);b.connect(sfx);osc('sine',120,t+.4,.8,b,32)},
  back(){const t=ac.currentTime;const g=env(t,.002,.2,.4);g.connect(sfx);osc('square',880,t,.16,g,220);noise(t,.16,'bandpass',4200,4,.3,sfx,900)},
  /* a locked campaign: two low buzzes */
  no(){const t=ac.currentTime;for(const d of[0,.12]){const g=env(t+d,.002,.09,.3),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1100;g.connect(lp);lp.connect(sfx);osc('sawtooth',98,t+d,.1,g)}},
  start(){E.ok();const t=ac.currentTime;taikoTo(t+.02);taikoTo(t+.22);taikoTo(t+.34)}};
 return{init,vol,apply,
  fx(n){if(!ac||ac.state!=='running')return;const t=ac.currentTime;if(t-(lastFx[n]||0)<.045)return;lastFx[n]=t;try{E[n]()}catch(e){}},
  /* phones only let a sound start if a touch started it */
  unlock(){if(playing&&(stuck||theme.paused)&&!document.hidden)run(theme)},
  play(){if(playing){if(theme.paused&&!document.hidden)run(theme);return}playing=true;apply();run(theme)},
  /* a recorded line (src from js/combat.js's VOICE); a new line cuts off the last */
  say(src){speech.src=src;apply();speech.play().catch(()=>{})},shut(){speech.pause()},
  hush(h){if(ac)h?ac.suspend():ac.resume();if(h){theme.pause();speech.pause()}else if(playing)run(theme)}}})();
