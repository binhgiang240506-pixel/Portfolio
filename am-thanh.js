/* The sounds of the workshop, made in the browser instead of downloaded: silk coming off its roll, a jewellery box
   being unlatched and opened, and a đàn tranh string for every button fastened. Each recipe returns plain samples. */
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
   puff(o,sr,.10,.03,3200,.5,3);strike(o,sr,.10,brass,.20);strike(o,sr,.165,brass.map(([f,d,g])=>[f*.84,d*1.3,g]),.30);strike(o,sr,.165,[[240,.030,1],[410,.018,.6]],.35);puff(o,sr,.165,.04,1500,.6,5);
   // an old hinge sticks and slips: single ticks, speeding up, heard through the wood of the box
   const r=noise(23);let at=.40;while(at<.98){const k=(at-.40)/.58,g=Math.sin(Math.PI*k)*(.7+.3*r());strike(o,sr,at,[[430+230*k,.010,1],[905+330*k,.007,.75],[1720+300*k,.004,.35]],.105*g);at+=(.030-.017*Math.sin(Math.PI*k*.9))*(1+.16*r())}
   const n=noise(61),v=band(sr,.9);for(let i=0;i<o.length;i++){const t=i/sr;o[i]+=v(n(),2600+500*Math.sin(t*9))*env(t,.62,1.62)*.085}
   strike(o,sr,1.13,[[118,.060,1],[196,.045,.8],[327,.028,.45],[590,.014,.25]],.5);puff(o,sr,1.13,.06,520,.55,17);
   return finish(o,.55)},
  // đàn tranh: a plucked steel string (Karplus-Strong) bent slightly after the pluck, as the left hand does
  khuy(sr,notes=[392]){const step=.115,T=1.7+step*(notes.length-1),o=new Float32Array(T*sr);
   notes.forEach((f,j)=>{const s=Math.floor(j*step*sr),size=Math.ceil(sr/f*1.1)+2,line=new Float32Array(size),n=noise(11+j*7);let w=0,last=0,soft=0;const P=sr/f;
    for(let i=0;i<P;i++){soft+=.55*(n()-soft);line[i]=soft*Math.sin(Math.PI*i/P)}w=Math.floor(P);
    for(let i=0;s+i<o.length;i++){const t=i/sr,bend=1+.0045*Math.sin(TAU*5.2*t)*Math.min(1,Math.max(0,(t-.16)*4))*Math.exp(-t*1.3);
     const pos=w-P/bend+size*4,a=Math.floor(pos),q=pos-a,x=line[a%size]*(1-q)+line[(a+1)%size]*q,y=.9968*(.72*x+.28*last);last=x;line[w%size]=y;w++;if(w>=size*2)w-=size;
     o[s+i]+=x*Math.exp(-t*1.5)}});
   const floor=low(sr,130);for(let i=0;i<o.length;i++)o[i]-=floor(o[i]);
   return finish(o,.42)}
 };
 // Sol La Đô Rê Mi: the five notes of the pentatonic scale, one for each of the five buttons
 make.scale=[392,440,523.25,587.33,659.25];
 if(typeof module!=='undefined'){module.exports=make;return}

 const KEY='am-thanh',buffers={};let ctx,out,on=true;try{on=localStorage.getItem(KEY)!=='tat'}catch{}
 const wake=()=>{if(!ctx){const A=root.AudioContext||root.webkitAudioContext;if(!A)return false;ctx=new A();out=ctx.createGain();out.gain.value=.55;out.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume();return true};
 const buffer=(name,key,arg)=>buffers[key]??=(()=>{const d=make[name](ctx.sampleRate,arg),b=ctx.createBuffer(1,d.length,ctx.sampleRate);b.copyToChannel(d,0);return b})();
 // returns a function that fades the sound out, for a reader who skips the animation
 root.playSound=(name,{note,all,from=0}={})=>{if(!on||!wake())return()=>{};
  const notes=all?make.scale:[make.scale[note||0]],src=ctx.createBufferSource(),g=ctx.createGain();
  src.buffer=buffer(name,name==='khuy'?'khuy'+(all?'all':note||0):name,notes);src.connect(g).connect(out);src.start(0,from);
  return()=>{g.gain.setTargetAtTime(0,ctx.currentTime,.045);src.stop(ctx.currentTime+.3)}};
 const ICON='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z"/><path class="wave" d="M15.300 9a4.500 4.500 0 0 1 0 6M17.900 6.400a8 8 0 0 1 0 11.200"/><path class="mute" d="m16 9.500 5 5m0-5-5 5"/></svg>';
 const sync=()=>document.querySelectorAll('[data-sound]').forEach(b=>{b.setAttribute('aria-pressed',on);const vi=(document.documentElement.lang||'vi')==='vi';b.title=vi?(on?'Tắt âm thanh':'Bật âm thanh'):(on?'Sound off':'Sound on');b.setAttribute('aria-label',vi?'Âm thanh':'Sound')});
 root.soundButton=()=>{const b=document.createElement('button');b.type='button';b.className='sound';b.dataset.sound='';b.innerHTML=ICON;return b};root.syncSound=sync;
 document.addEventListener('click',e=>{const b=e.target.closest('[data-sound]');if(!b)return;on=!on;try{localStorage.setItem(KEY,on?'bat':'tat')}catch{}if(on)root.playSound('khuy',{note:2});else ctx?.suspend();sync()});
 document.querySelector('#lua .lua-table').append(root.soundButton());sync();
})(typeof window!=='undefined'?window:globalThis);
