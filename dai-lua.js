/* The ribbon on a phone: one length of silk that comes in from the right, runs under every box and ends in its own roll.
   The reader's thumb unrolls it. The silk is one repeating strip of cloth, laid slice by slice along a curve,
   on a canvas that scrolls with the page, so silk and boxes can never slip apart. */
(()=>{
 const stage=document.querySelector('#silk-stage'),gallery=document.querySelector('#silk-gallery');if(!stage)return;
 const still=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const TW=320,TH=800,STEP=4,UP=130,cloth=document.createElement('canvas');cloth.width=TW;cloth.height=TH+48;
 const c=document.createElement('canvas'),g=c.getContext('2d');c.className='dai-lua';c.setAttribute('aria-hidden','true');
 let on=false,ready=false,wanted=false,path=[],cards=[],w=0,h=0,wide=0,dpr=1,head=0,energy=0,phase=0,lastY=0,raf=0,shade=null,wood=null,sewn=[],things=[];
 const motifs=['nhanh','vang','buom','hong','nga','buom'].map(n=>{const im=new Image();im.dataset.n=n;return im});

 function fetchCloth(){if(wanted)return;wanted=true;const img=new Image();for(const m of motifs){m.onload=wake;m.src=`assets/craft/theu-${m.dataset.n}.webp`}img.src='assets/craft/dai-lua.webp';img.decode().then(()=>{const x=cloth.getContext('2d');x.drawImage(img,0,0);x.drawImage(img,0,0,TW,48,0,TH,TW,48);ready=true;wake()}).catch(()=>{})}

 // Between two boxes the silk swings from one side to the other; under a box it runs straight down
 function measure(){
  const board=stage.querySelector('.ribbon-board'),box=stage.getBoundingClientRect();if(!board)return;
  w=stage.clientWidth;h=stage.clientHeight;wide=clamp(w*.40,120,250);dpr=Math.min(devicePixelRatio||1,1.6,Math.sqrt(5.5e6/(w*(h+UP))));
  c.width=Math.round(w*dpr);c.height=Math.round((h+UP)*dpr);c.style.height=h+UP+'px';c.style.top=-UP+'px';
  cards=[...board.querySelectorAll('.hop-card')].map(el=>{const r=el.querySelector('.hop-tray').getBoundingClientRect();return{el,x:r.left-box.left+r.width/2,y:el.offsetTop+board.offsetTop+(board.offsetParent===stage?0:board.offsetParent.offsetTop)+r.height/2}});
  const last=cards.at(-1),knots=[[w+wide*.95,w>600?14:-24],...cards.map(k=>[w/2+(k.x-w/2)*1.12,k.y]),[w*.5,Math.min(h-54,last.y+(h-54-last.y))]];
  const raw=[];for(let i=1;i<knots.length;i++){const [x0,y0]=knots[i-1],[x1,y1]=knots[i],n=Math.max(8,Math.ceil((y1-y0)/2));for(let j=0;j<n;j++){const k=j/n;raw.push([x0+(x1-x0)*(.5-.5*Math.cos(Math.PI*k)),y0+(y1-y0)*k])}}raw.push(knots.at(-1));
  path=[];let s=0,next=0;for(let i=1;i<raw.length;i++){const [x0,y0]=raw[i-1],[x1,y1]=raw[i],d=Math.hypot(x1-x0,y1-y0);while(next<=s+d){const k=(next-s)/d;path.push({x:x0+(x1-x0)*k,y:y0+(y1-y0)*k,a:Math.atan2(y1-y0,x1-x0)-Math.PI/2});next+=STEP}s+=d}
  // one motif in every gap between boxes, the tall spray where the silk first comes in; the tools lie in the corners the silk leaves free
  sewn=cards.map((k,i)=>{const before=i?cards[i-1].y:k.y-Math.min(210,w*.5),y=(before+k.y)/2,m=i?motifs[1+(i-1)%5]:motifs[0],wdt=wide*(i?[.58,.5,.56,.54,.46][(i-1)%5]:.62),mid=path.findIndex(p=>p.y>=y);return{m,mid,wdt,off:wide*(i?(i%2?-.12:.1):.02)}});
  things=[...board.parentElement.querySelectorAll('.do-nghe [class^="thuoc"],.do-nghe .chi,.do-nghe .keo,.do-nghe .dong-xu')];
  [2,4,6,8].forEach((n,j)=>{const a=cards[n-1],b=cards[n],el=things[j];if(!a||!b||!el)return;const right=a.x>w/2;el.style.cssText=`left:${right?'auto':'3vw'};right:${right?'3vw':'auto'};top:${Math.round((a.y+b.y)/2)}px`;el.dataset.y=(a.y+b.y)/2});
  shade=g.createLinearGradient(0,-.5,0,.5);[[0,'#1a0204e0'],[.14,'#48090e80'],[.33,'#ffd2a340'],[.41,'#ffe3c059'],[.52,'#ffd2a31a'],[.78,'#3a060b99'],[1,'#120103eb']].forEach(k=>shade.addColorStop(...k));
  wood=g.createLinearGradient(0,-.5,0,.5);[[0,'#4a2410'],[.34,'#d29a5a'],[.62,'#8a4f22'],[1,'#2c1206']].forEach(k=>wood.addColorStop(...k));
 }
 // how far down the silk should be out: always a little above the bottom of the screen
 const goal=()=>still.matches?h:clamp(innerHeight*.8-stage.getBoundingClientRect().top,0,h);
 function draw(){
  const top=stage.getBoundingClientRect().top,from=clamp(-top-420,-UP,h),to=clamp(innerHeight-top+420,0,h);if(to<=from)return;
  g.setTransform(dpr,0,0,dpr,0,UP*dpr);g.clearRect(0,from,w,to-from);g.save();g.beginPath();g.rect(0,from,w,to-from);g.clip();
  let end=path.findIndex(p=>p.y>=head);if(end<0)end=path.length-1;
  const swell=5+energy*11,at=i=>{const p=path[i],s=i*STEP,q=Math.sin(s*.0165+phase),m=swell*Math.sin(s*.011-phase*.8)*Math.min(1,(end-i)*STEP/160+.15);return{x:p.x+Math.cos(p.a)*m,y:p.y+Math.sin(p.a)*m,a:p.a+q*.03,q,k:wide*(.9+.1*Math.sin(s*.0083+phase*.5))}};
  // chalk marks where the silk has yet to lie, as a tailor would
  g.strokeStyle='#f6ecd6';g.globalAlpha=.34;g.lineWidth=1.5;g.setLineDash([9,8]);
  for(const side of [-1,1]){g.beginPath();for(let i=end;i<path.length;i+=4){const p=path[i];if(p.y>to+80)break;g.lineTo(p.x+Math.cos(p.a)*wide*.47*side,p.y+Math.sin(p.a)*wide*.47*side)}g.stroke()}
  g.setLineDash([]);g.globalAlpha=1;
  let first=path.findIndex(p=>p.y>=from-120);if(first<0)first=0;const seen=[];for(let i=first;i<=end;i++){if(path[i].y>to+120)break;seen.push(i)}
  if(ready&&seen.length>1){
   g.beginPath();for(let j=0;j<seen.length;j+=5){const p=at(seen[j]);g.lineTo(p.x,p.y+11)}g.strokeStyle='#00000059';g.lineWidth=wide*.98;g.lineJoin='round';g.stroke();
   const sh=STEP*TW/wide;
   for(const i of seen){const p=at(i),cos=Math.cos(p.a)*dpr,sin=Math.sin(p.a)*dpr;g.setTransform(cos,sin,-sin,cos,p.x*dpr,(p.y+UP)*dpr);
    g.drawImage(cloth,0,(i*sh)%TH,TW,sh*2.4,-p.k/2,-STEP,p.k,STEP*2.4);
    const l=p.q*.5+Math.sin(p.a)*.55;g.fillStyle=l<0?`rgba(18,2,4,${Math.min(.42,-l*.46)})`:`rgba(255,190,150,${Math.min(.15,l*.17)})`;g.fillRect(-p.k/2,-STEP,p.k,STEP*2.4)}
   // a second pass for the embroidery: thread lies on top of the cloth, and takes the same light
   for(const q of sewn){const m=q.m;if(!m.naturalWidth)continue;const tall=q.wdt*m.naturalHeight/m.naturalWidth,r=m.naturalHeight/tall,n=Math.ceil(tall/STEP),i0=q.mid-(n>>1);if(i0>seen.at(-1)||i0+n<seen[0])continue;
    for(let j=Math.max(0,seen[0]-i0);j<n&&i0+j<=end-3;j++){const i=i0+j,p=at(Math.max(0,i)),cos=Math.cos(p.a)*dpr,sin=Math.sin(p.a)*dpr,sy=j*STEP*r,cut=Math.min(STEP*1.3*r,m.naturalHeight-sy),l=p.q*.5+Math.sin(p.a)*.55;if(cut<=0)break;
     g.setTransform(cos,sin,-sin,cos,p.x*dpr,(p.y+UP)*dpr);g.globalAlpha=l<0?1-Math.min(.3,-l*.34):1;g.drawImage(m,0,sy,m.naturalWidth,cut,q.off-q.wdt/2,0,q.wdt,cut/r)}g.globalAlpha=1}
   // the roll it comes off: thinner the more has been laid
   const p=at(end),d=20+34*Math.sqrt(1-end/path.length),r=wide*1.1,cos=Math.cos(p.a),sin=Math.sin(p.a),put=(sx,sy)=>g.setTransform(cos*sx*dpr,sin*sx*dpr,-sin*sy*dpr,cos*sy*dpr,p.x*dpr,(p.y+UP)*dpr);
   put(1,1);g.fillStyle='#0006';g.beginPath();g.ellipse(0,d*.42,r*.52,d*.55,0,0,7);g.fill();
   put(1,d*.34);g.fillStyle=wood;g.fillRect(-r/2-15,-.5,r+30,1);
   put(1,1);g.beginPath();g.roundRect?.(-r/2,-d/2,r,d,6);g.save();g.clip();g.drawImage(cloth,0,(end*sh)%(TH-90),TW,90,-r/2,-d/2,r,d);put(1,d);g.fillStyle=shade;g.fillRect(-r/2,-.5,r,1);g.restore()}
  g.restore();
  for(const k of cards)k.el.classList.toggle('is-laid',head>k.y-8);for(const el of things)el.classList.toggle('is-laid',head>el.dataset.y-30);
 }
 function frame(){raf=0;if(!on)return;const y=scrollY,v=Math.abs(y-lastY);lastY=y;energy=still.matches?0:Math.min(1,energy*.94+v*.0035);phase+=.012*energy*4;const t=goal();head+=(t-head)*(Math.abs(t-head)>innerHeight?1:.2);if(Math.abs(t-head)<.4)head=t;draw();if(head!==t||energy>.02)raf=requestAnimationFrame(frame);else energy=0}
 function wake(){if(on&&!raf)raf=requestAnimationFrame(frame)}
 const near=()=>{const r=stage.getBoundingClientRect();return r.top<innerHeight*2&&r.bottom>-innerHeight};
 window.layRibbon=yes=>{yes=yes&&innerWidth<=900;on=yes;gallery.classList.toggle('has-ribbon',yes);if(!yes){c.remove();for(const el of things)el.style.cssText='';return}if(!c.isConnected)stage.prepend(c);measure();if(near())fetchCloth();wake()};
 addEventListener('scroll',()=>{if(!on||!near())return;fetchCloth();wake()},{passive:true});
 new ResizeObserver(()=>{if(on&&(stage.clientWidth!==w||stage.clientHeight!==h)){measure();wake()}}).observe(stage);
 still.addEventListener?.('change',wake);
})();
