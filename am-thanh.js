/* The sounds of the workshop, made in the browser instead of downloaded: chalk on the table, silk coming off its roll,
   a jewellery box being unlatched and opened, a đàn tranh string for every button fastened, a short piece of music
   for the finished áo, and a longer, quieter one that plays while the reader looks around. Each recipe returns plain samples. The same file runs as a worker, which prepares every sound
   while the page is still being looked at, so nothing has to be worked out at the moment of a tap. */
(root=>{
 const TAU=Math.PI*2,env=(t,a,b)=>t<a||t>b?0:Math.sin(Math.PI*(t-a)/(b-a));
 const noise=seed=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2147483648-1};
 // two-pole filter whose centre may move while it runs
 const band=(sr,q)=>{let l=0,b=0;return (x,f)=>{const k=2*Math.sin(Math.PI*Math.min(f,sr/6.5)/sr);const h=x-l-b/q;b+=k*h;l+=k*b;return b/q}};
 const low=(sr,f)=>{const a=1-Math.exp(-TAU*f/sr);let y=0;return x=>y+=a*(x-y)};
 const finish=(o,peak)=>{let m=0;for(const v of o)m=Math.max(m,Math.abs(v));for(let i=0;i<o.length;i++)o[i]*=peak/m;const n=Math.min(o.length,900);for(let i=0;i<n;i++)o[o.length-1-i]*=i/n;return o};
 // a struck piece of wood or metal: a few fading partials
 const strike=(o,sr,at,parts,gain)=>{const s=Math.floor(at*sr);for(const [f,d,g] of parts)for(let i=0;s+i<o.length&&i<sr*d*7;i++)o[s+i]+=gain*g*Math.sin(TAU*f*i/sr)*Math.exp(-i/sr/d)*Math.min(1,i/24)};
 const puff=(o,sr,at,len,f,gain,seed)=>{const n=noise(seed),b=band(sr,1.2),s=Math.floor(at*sr);for(let i=0;i<len*sr&&s+i<o.length;i++)o[s+i]+=gain*b(n(),f)*Math.exp(-i/sr/(len/5))};

 // a plucked steel string (Karplus-Strong) bent slightly after the pluck, as the left hand does on a đàn tranh
 const pluck=(o,sr,at,f,gain,fade,seed)=>{const s=Math.floor(at*sr),size=Math.ceil(sr/f*1.1)+2,line=new Float32Array(size),n=noise(seed),P=sr/f,end=Math.min(o.length-s,sr*6/fade|0);let last=0,soft=0,w=Math.floor(P),bend=1,die=1;const cool=Math.exp(-fade/sr);
  for(let i=0;i<P;i++){soft+=.55*(n()-soft);line[i]=soft*Math.sin(Math.PI*i/P)*gain}
  for(let i=0;i<end;i++){if(!(i&31)){const t=i/sr;bend=1+.0045*Math.sin(TAU*5.2*t)*Math.min(1,Math.max(0,(t-.16)*4))*Math.exp(-t*1.3)}
   const pos=w-P/bend+size*4,a=Math.floor(pos),q=pos-a,x=line[a%size]*(1-q)+line[(a+1)%size]*q,y=.9968*(.72*x+.28*last);last=x;line[w%size]=y;w++;if(w>=size*2)w-=size;
   o[s+i]+=x*(die*=cool)}};

 // the room: four echoes that feed themselves and two that blur them
 const room=(o,sr,wetness,lead=0)=>{const wet=new Float32Array(o.length);for(const [d,g] of [[.0297,.80],[.0371,.78],[.0411,.76],[.0437,.75]]){const L=d*sr|0,l=new Float32Array(L);let dull=0;for(let i=-lead,p=0;i<o.length;i++){const j=i<0?i+o.length:i,y=l[p];dull+=.45*(y-dull);l[p]=o[j]+dull*g;if(++p===L)p=0;if(i>=0)wet[i]+=y*.25}}
  for(const [d,g] of [[.005,.7],[.0017,.7]]){const L=d*sr|0,l=new Float32Array(L);for(let i=0;i<wet.length;i++){const y=l[i%L],x=wet[i];l[i%L]=x+y*g;wet[i]=y-g*x}}
  const floor=low(sr,70);for(let i=0;i<o.length;i++){const v=o[i]+wet[i]*wetness;o[i]=v-floor(v)}};

 const make={
  // cloth: hiss that opens up as the roll gathers speed, broken by folds that slap down more and more quickly
  lua(sr){const T=2.75,o=new Float32Array(T*sr),n=noise(7),m=noise(91),hi=band(sr,.8),mid=band(sr,1.1),wood=low(sr,150),slow=low(sr,9);let turn=0;
   for(let i=0;i<o.length;i++){const t=i/sr,k=Math.min(1,Math.max(0,(t-.22)/2.25)),speed=Math.sin(Math.PI*Math.pow(k,1.12)),x=n();
    turn+=(3.2+8*speed)/sr;const fold=Math.pow(.5+.5*Math.sin(TAU*turn),5),grain=.62+Math.min(.5,Math.max(-.5,slow(m())*9));
    const bow=env(t,0,.26);
    o[i]=hi(x,1900+2600*speed)*(speed*(.36+.5*fold)*grain+bow*.5)+mid(x,620+500*speed)*speed*(.3+.75*fold)*grain+wood(x)*speed*(.9+.9*fold)}
   strike(o,sr,2.42,[[86,.09,1],[139,.05,.5]],.16);return finish(o,.5)},
  // latch, hinge, lid coming to rest, velvet
  hop(sr){const T=1.75,o=new Float32Array(T*sr);
   const brass=[[1870,.030,1],[2930,.024,.7],[4410,.016,.55],[6120,.010,.35]];
   puff(o,sr,.012,.03,3200,.5,3);strike(o,sr,.012,brass,.20);strike(o,sr,.09,brass.map(([f,d,g])=>[f*.84,d*1.3,g]),.30);strike(o,sr,.09,[[240,.030,1],[410,.018,.6]],.35);puff(o,sr,.09,.04,1500,.6,5);
   // an old hinge sticks and slips: single ticks, speeding up, heard through the wood of the box
   const r=noise(23);let at=.40;while(at<.98){const k=(at-.40)/.58,g=Math.sin(Math.PI*k)*(.7+.3*r());strike(o,sr,at,[[430+230*k,.010,1],[905+330*k,.007,.75],[1720+300*k,.004,.35]],.105*g);at+=(.030-.017*Math.sin(Math.PI*k*.9))*(1+.16*r())}
   const n=noise(61),v=band(sr,.9);for(let i=0;i<o.length;i++){const t=i/sr;o[i]+=v(n(),2600+500*Math.sin(t*9))*env(t,.62,1.62)*.085}
   strike(o,sr,1.13,[[118,.060,1],[196,.045,.8],[327,.028,.45],[590,.014,.25]],.5);puff(o,sr,1.13,.06,520,.55,17);
   return finish(o,.55)},
  // đàn tranh: one string for a button, all five in a run for the finished áo
  khuy(sr,notes=[392]){const step=.115,o=new Float32Array((1.7+step*(notes.length-1))*sr);notes.forEach((f,j)=>pluck(o,sr,j*step,f,1,1.5,11+j*7));
   const floor=low(sr,130);for(let i=0;i<o.length;i++)o[i]-=floor(o[i]);return finish(o,.42)},
  // chalk dragged over cloth on a wooden table: a dry, grainy hiss that loops without a seam
  phan(sr){const T=1.5,N=T*sr|0,F=.12*sr|0,raw=new Float32Array(N+F),n=noise(37),m=noise(71),hi=band(sr,1.5),mid=band(sr,2.2),slow=low(sr,14);let next=0,g=0;
   for(let i=0;i<raw.length;i++){if(i>=next){g=.45+.55*Math.abs(m());next=i+sr*(.004+.009*Math.abs(m()))}g*=1-26/sr;const x=n(),w=.75+Math.max(-.4,Math.min(.4,slow(m())*7));
    raw[i]=(hi(x,3900)*.9+mid(x,1750)*.55)*(.3+g)*w}
   const o=raw.slice(0,N);for(let i=0;i<F;i++){const k=i/F;o[i]=raw[i]*Math.sqrt(k)+raw[N+i]*Math.sqrt(1-k)}
   let p=0;for(const v of o)p=Math.max(p,Math.abs(v));return o.map(v=>v*.5/p)},
  cham(sr){const o=new Float32Array(.16*sr);strike(o,sr,.002,[[310,.012,1],[720,.008,.6],[1650,.004,.4]],.5);puff(o,sr,.002,.05,3000,.5,9);return finish(o,.4)},
  // Music for the finished áo, written for this page on the same five notes: a đàn tranh, joined by a bamboo flute
  nhac(sr){const B=.74,G=392,A=440,C=523.25,D=587.33,E=659.25,o=new Float32Array((26*B+3.4)*sr),flute=new Float32Array(o.length);
   const tune=[[0,G,.5],[.5,A,.5],[1,C,1],[2,D,.5],[2.5,C,.5],[3,A,1],[4,C,.5],[4.5,D,.5],[5,E,1],[6,G*2,.5],[6.5,E,.5],[7,D,1],
    [8,E,1.5],[9.5,G*2,.5],[10,A*2,1],[11,G*2,1],[12,E,.5],[12.5,D,.5],[13,C,1],[14,D,.5],[14.5,E,.5],[15,A,1],
    [16,C,.5],[16.5,A,.5],[17,G,1],[18,A,.5],[18.5,C,.5],[19,D,1],[20,E,.5],[20.5,D,.5],[21,C,.5],[21.5,A,.5],[22,G,2]];
   tune.forEach(([t,f,d],j)=>{const late=(j%3)*.006;pluck(o,sr,t*B+late,f,t>=8&&t<16?.55:.9,d>=1?1.15:1.9,31+j*5);if(d>=1&&t<22)pluck(o,sr,(t+d/2)*B+late,f/2,.34,1.6,97+j*3)});
   [[0,G/2],[2,D/2],[4,C/2],[6,G/2],[8,C/2],[10,A/2],[12,C/2],[14,A/2],[16,A/2],[18,D/2],[20,C/2],[22,G/2]].forEach(([t,f],j)=>pluck(o,sr,t*B,f/ (f>240?2:1),.6,.95,211+j*3));
   // the closing sweep across the strings, then the last chord
   [G/2,A/2,C/2,D/2,E/2,G,A,C,D,E,G*2,A*2,C*2,D*2].forEach((f,j)=>pluck(o,sr,(23.1*B)+j*.052,f,.34+j*.02,1.2,311+j));
   [G/2,D/2*2,G,G*2].forEach((f,j)=>pluck(o,sr,24.4*B+j*.03,f,.7,.75,401+j));
   const breath=noise(5),air=band(sr,1.4);let ph=0,f0=E,amp=0;
   const song=tune.filter(([t])=>t>=8&&t<16||t>=20);
   for(let i=0;i<flute.length;i++){const t=i/sr/B,now=song.find(([s,,d])=>t>=s&&t<s+d*.97),lead=now?(t-now[0])*B:0;
    if(now)f0+=(now[1]-f0)*(1-Math.exp(-1/(sr*.022)));amp+=((now?1:0)-amp)*(1-Math.exp(-1/(sr*(now?.05:.09))));
    const f=f0*(1+.007*Math.sin(TAU*5.1*i/sr)*Math.min(1,lead*1.6));ph+=TAU*f/sr;
    if(amp>.001)flute[i]=amp*(Math.sin(ph)+.32*Math.sin(2*ph)+.12*Math.sin(3*ph)+.05*Math.sin(4*ph)+air(breath(),f*2)*.22)*(.92+.08*Math.sin(TAU*5.1*i/sr))}
   for(let i=0;i<o.length;i++)o[i]+=flute[i]*.115;
   for(let b=2;b<24;b+=4)strike(o,sr,b*B,[[1180,.018,1],[1930,.011,.6],[2870,.006,.4]],.10);
   for(let b=4;b<24;b+=4)strike(o,sr,b*B,[[92,.11,1],[151,.06,.4]],.20);
   room(o,sr,.30);
   const tail=sr*2.2|0;for(let i=0;i<tail;i++)o[o.length-1-i]*=Math.min(1,i/tail);return finish(o,.5)},
  // Music to browse by, eighty seconds that close into a circle: whatever still rings at the end is laid over the beginning.
  // The same five notes again, so a button plucked at any moment is always in tune with it
  // (too long to work out on a phone: assets/nhac-nen.mp3 is this very recipe, rendered once at 22050 Hz)
  nen(sr){const B=.84,BARS=24,L=Math.round(BARS*4*B*sr),TAIL=7*sr|0,o=new Float32Array(L+TAIL),fl=new Float32Array(L+TAIL),n=[196,220,261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,880];
   // a slow broken chord per bar: which open strings, never the same order twice in a row
   const roots=[[0,3,5],[2,4,7],[1,4,6],[0,3,5],[2,5,7],[3,6,8],[1,4,6],[0,5,7]],ways=[[0,1,2,1],[0,2,1,2],[0,1,2,2],[0,2,2,1]],r=noise(1009);
   for(let b=0;b<BARS;b++){const c=roots[b%8],way=ways[(b*3+(b>>2))%4],quiet=b>=8&&b<16?.62:.8;way.forEach((k,j)=>{if(b%4===3&&j===3)return;pluck(o,sr,(b*4+j)*B+.012+Math.abs(r())*.022,n[c[k]],quiet*(j?.62:.85),.85,501+b*7+j)});pluck(o,sr,b*4*B,n[c[0]]/2,.42,.7,901+b)}
   // the đàn tranh sings first (bars 1-8), the bamboo flute answers (9-16), then they take turns (17-24). [beat, note, length]
   const A=[[2,7,1],[3,8,1],[4,9,2],[7,8,1],[8,7,1.5],[9.5,6,.5],[10,5,2],[14,6,1],[15,7,1],[16,8,2],[18,9,1],[19,10,1],[20,9,2.5],[24,8,1],[25,7,1],[26,6,2],[29,5,.5],[29.5,6,.5],[30,5,2]],
    F=[[32,9,3],[35,8,1],[36,7,2],[38,8,1],[39,9,1],[40,10,3.5],[44,9,1],[45,8,1],[46,7,2],[49,6,1],[50,7,2],[52,8,3],[55,9,.5],[55.5,8,.5],[56,7,2],[58,6,2],[60,5,3.4]],
    T=[[66,7,.5],[66.5,8,.5],[67,9,1],[68,10,2],[74,9,.5],[74.5,8,.5],[75,7,1],[76,6,2],[82,8,1],[83,9,1],[84,8,2],[90,6,.5],[90.5,7,.5],[91,6,1],[92,5,3]],F2=[[70,9,2.4],[72.5,8,1],[78,7,1],[79,8,2.4],[86,9,1],[87,7,2.6]];
   for(const [t,k,d] of [...A,...T]){pluck(o,sr,t*B+.01,n[k],.95,d>=2?.8:1.3,1301+t*9|0);if(d>=2)for(let j=0;j<3;j++)pluck(o,sr,(t+1+j*.17)*B,n[Math.min(11,k+j%2)],.2+.05*j,1.6,1701+t*9+j|0)}
   const breath=noise(77),air=band(sr,1.4),song=[...F,...F2];let ph=0,f0=n[9],amp=0;
   for(let i=32*B*sr|0;i<L;i++){const t=i/sr/B,now=song.find(([s,,d])=>t>=s&&t<s+d*.96),lead=now?(t-now[0])*B:0;if(now)f0+=(n[now[1]]-f0)*(1-Math.exp(-1/(sr*.035)));amp+=((now?1:0)-amp)*(1-Math.exp(-1/(sr*(now?.10:.16))));
    if(amp<.001)continue;const vib=Math.sin(TAU*4.7*i/sr)*Math.min(1,lead*.9);ph+=TAU*f0*(1+.0065*vib)/sr;fl[i]=amp*(Math.sin(ph)+.26*Math.sin(2*ph)+.09*Math.sin(3*ph)+air(breath(),f0*2)*.18)*(.9+.1*vib)}
   for(let i=0;i<o.length;i++)o[i]+=fl[i]*.085;
   for(let b=0;b<BARS;b+=2)strike(o,sr,(b*4+2)*B,[[1180,.020,1],[1930,.012,.5]],.045);
   const loop=o.slice(0,L);for(let i=0;i<TAIL;i++)loop[i]+=o[L+i];room(loop,sr,.42,sr*3);
   let m=0;for(const v of loop)m=Math.max(m,Math.abs(v));return loop.map(v=>v*.5/m)}
 };
 // Sol La Đô Rê Mi: the five notes of the pentatonic scale, one for each of the five buttons
 make.scale=[392,440,523.25,587.33,659.25];
 const list=[['cham'],['phan'],['lua'],['hop'],...make.scale.map((f,i)=>['khuy',i,[f]]),['khuy','all',make.scale],['nhac']],RATE=44100;
 if(typeof module!=='undefined'){module.exports=make;return}
 if(typeof document==='undefined'){for(const [name,key='',arg] of list){const d=make[name](RATE,arg);root.postMessage([name+key,d],[d.buffer])}root.close();return}

 const KEY='am-thanh',ready={},buffers={};let ctx,out,on=true;try{on=localStorage.getItem(KEY)!=='tat'}catch{}
 try{const w=new Worker(document.currentScript.src);w.onmessage=e=>{ready[e.data[0]]=e.data[1]};w.onerror=e=>e.preventDefault()}catch{}
 // A sound card opened before the reader's own press stays stuck for seconds even after it, so that one is thrown away
 // and the press opens a new one. (A finger only counts as a press once it lifts.)
 let ran=false,born=false,stale=false;const drop=()=>{const old=ctx;old.onstatechange=null;if(bed){tune.at=(old.currentTime-bed.t)%LOOP;bed=null}line=null;ctx=null;ran=born=stale=false;old.close()?.catch(()=>{})};
 // a reader who once asked for sound gets it on every visit, also with an iPhone's side switch on silent
 const loudly=()=>{try{navigator.audioSession.type=on?'playback':'auto'}catch{}};try{if(localStorage.getItem(KEY)==='bat')loudly()}catch{}
 const wake=()=>{const live=navigator.userActivation?.isActive??true;if(ctx&&live&&(stale||!ran&&!born))drop();if(!ctx){born=live;const A=root.AudioContext||root.webkitAudioContext;if(!A)return false;ctx=new A({latencyHint:'interactive'});out=ctx.createGain();out.gain.value=.55;out.connect(ctx.destination);ctx.onstatechange=()=>{if(ctx.state==='running')ran=true;tune();sync()}}if(ctx.state!=='running')ctx.resume()?.catch(()=>{});tune();return true};
 const buffer=(name,key='',arg)=>buffers[name+key]??=(()=>{const d=ready[name+key]||make[name](RATE,arg),b=ctx.createBuffer(1,d.length,RATE);b.copyToChannel(d,0);delete ready[name+key];return b})();
 // the finger coming down opens the sound card, so the tap that follows is already heard.
 // slept: this very press is what woke the sound, so a press on the loudspeaker must not switch it off again
 let slept=false;const asleep=()=>on&&(!ran||stale);
 for(const type of ['pointerdown','touchend','keydown'])addEventListener(type,()=>{if(type!=='touchend')slept=on&&(stale||ctx?.state!=='running');if(on)wake()},{capture:true,passive:true});
 // a browser that already trusts this page lets it sound before any press; the others wait, and the page says so
 addEventListener('load',()=>{if(on&&navigator.userActivation&&!ctx){wake();setTimeout(()=>{if(ctx&&!ran&&!born)drop();sync()},1200)}sync()});
 // Coming back to the page: a phone may have taken the sound card away and still call it "running". Only a clock that
 // moves proves it plays; until then the page shows itself as silent, and the next press opens a new card.
 const back=()=>{if(!ctx||!on||!ran)return;stale=true;const mine=ctx;mine.resume()?.catch(()=>{});let from=-1,tries=0;const look=()=>{if(ctx!==mine||!stale||document.hidden)return;const t=mine.currentTime;if(mine.state==='running'&&from>=0&&t>from){stale=false;tune();sync();return}from=mine.state==='running'?t:-1;if(++tries===3)sync();if(tries<50)setTimeout(look,200)};look()};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)back();else ctx?.suspend()?.catch(()=>{})});
 addEventListener('pageshow',e=>{if(e.persisted)back()});
 // returns a function that fades the sound out, for a reader who skips the animation
 root.playSound=(name,{note=0,all,from=0,ended}={})=>{if(!on||!wake())return()=>{};
  const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=name==='khuy'?buffer(name,all?'all':note,all?make.scale:[make.scale[note]]):buffer(name);
  src.connect(g).connect(out);src.onended=()=>ended?.();src.start(0,from);
  const own=ctx;return(fade=.045)=>{if(own.state==='closed')return;g.gain.setTargetAtTime(0,own.currentTime,fade);src.stop(own.currentTime+fade*7)}};
 root.soundReady=()=>on&&ctx?.state==='running';
 root.soundOn=()=>on;
 // switched off, the card keeps running silently for a moment, so that switching it on again is instant
 let nap=0;const level=v=>{if(ctx)out.gain.setTargetAtTime(v,ctx.currentTime,.03)};
 root.setSound=yes=>{if(on===yes)return;on=yes;try{localStorage.setItem(KEY,on?'bat':'tat')}catch{}clearTimeout(nap);if(on){wake();level(.55)}else{root.chalk.stop();level(0);nap=setTimeout(()=>{if(!on)ctx?.suspend()},15000)}sync()};
 // Background music: it comes in softly with the first touch (no browser allows it sooner), loops, and steps aside
 // while a film plays or while the finished áo has its own piece. Each reason to be quiet is kept by name.
 const LEVEL=.27,LOOP=80.64,hushed=new Set();let bed=null,tape=null,asked=false;
 // fetched and decoded while the opening is still on the table; the file carries half a second extra at both ends, so the loop has no seam
 const fetchTape=()=>{if(asked||!on)return;asked=true;const O=root.OfflineAudioContext||root.webkitOfflineAudioContext;fetch('assets/nhac-nen.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,no)=>new O(1,1,RATE).decodeAudioData(b,ok,no))).then(b=>{tape=b;tune()}).catch(()=>{asked=false})};
 if(document.readyState==='complete')fetchTape();else addEventListener('load',fetchTape);
 function tune(){if(!on||ctx?.state!=='running'||bed||hushed.size)return;if(!tape){fetchTape();return}const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=tape;src.loop=true;src.loopStart=.25;src.loopEnd=.25+LOOP;g.gain.value=0;src.connect(g).connect(out);src.start(0,.55+(tune.at||0));g.gain.setTargetAtTime(LEVEL,ctx.currentTime+.1,1.1);bed={src,g,t:ctx.currentTime-(tune.at||0)};sync()}
 root.restMusic=(why,yes)=>{if(yes)hushed.add(why);else hushed.delete(why);if(!yes){tune();return}if(!bed)return;const {src,g,t}=bed;tune.at=(ctx.currentTime-t)%LOOP;g.gain.cancelScheduledValues(ctx.currentTime);g.gain.setTargetAtTime(0,ctx.currentTime,.22);src.stop(ctx.currentTime+1.6);bed=null;sync()};
 for(const [type,yes] of [['play',true],['pause',false],['ended',false]])document.addEventListener(type,e=>{if(e.target.tagName==='VIDEO'&&!e.target.muted)root.restMusic('film',yes)},true);
 root.musicOn=()=>!!bed;
 // The chalk sounds only while it moves, louder and brighter the faster it goes. Browsers stay silent until the first press.
 let line=null,rest=0;
 root.chalk={press(){root.playSound('cham')},move(speed){if(!on||ctx?.state!=='running')return;
   if(!line){const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=buffer('phan');src.loop=true;g.gain.value=0;src.connect(g).connect(out);src.start();line={src,g}}
   const k=Math.min(1,speed/1.6),t=ctx.currentTime;line.g.gain.setTargetAtTime(.16+.62*k,t,.018);line.src.playbackRate.setTargetAtTime(.86+.34*k,t,.03);clearTimeout(rest);rest=setTimeout(root.chalk.lift,70)},
  lift(){line?.g.gain.setTargetAtTime(0,ctx.currentTime,.03)},stop(){clearTimeout(rest);if(!line)return;root.chalk.lift();line.src.stop(ctx.currentTime+.3);line=null}};
 const ICON='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/><path class="wave" d="M15.300 9a4.500 4.500 0 0 1 0 6M17.900 6.400a8 8 0 0 1 0 11.200"/><path class="mute" d="m16 9.500 5 5m0-5-5 5"/></svg>';
 const sync=()=>{document.querySelectorAll('[data-sound]').forEach(b=>{b.setAttribute('aria-pressed',on);b.classList.toggle('is-playing',!!bed&&on);b.classList.toggle('is-asleep',asleep());const vi=(document.documentElement.lang||'vi')==='vi',loud=on&&!asleep();b.title=vi?(loud?'Tắt nhạc và âm thanh':'Bật nhạc và âm thanh'):(loud?'Turn music and sound off':'Turn music and sound on');b.setAttribute('aria-label',vi?'Nhạc và âm thanh':'Music and sound')});
  const m=document.querySelector('.moi-nghe');if(m){const vi=(document.documentElement.lang||'vi')==='vi',loud=on&&!asleep();m.classList.toggle('is-loud',loud);m.removeAttribute('aria-label');m.lastElementChild.textContent=vi?(loud?'Đang có nhạc, nhấn để tắt':'Bật tiếng để trải nghiệm tốt nhất'):(loud?'Music is on, press to turn it off':'Turn the sound on for the best experience')}};
 root.soundButton=()=>{const b=document.createElement('button');b.type='button';b.className='sound';b.dataset.sound='';b.innerHTML=ICON;return b};root.syncSound=sync;
 document.addEventListener('click',e=>{const b=e.target.closest('[data-sound]');if(!b)return;if(on&&slept){slept=false;wake();sync()}else root.setSound(!on);
  try{localStorage.setItem(KEY,on?'bat':'tat')}catch{}loudly();if(on)root.playSound('khuy',{note:2})});
 document.querySelector('#lua .lua-table').append(root.soundButton());document.querySelector('.moi-nghe').insertAdjacentHTML('afterbegin',ICON);sync();
})(typeof window!=='undefined'?window:globalThis);
