/* Scroll-linked project gallery. The first scene lays every project along one ribbon;
   the following scenes visit them one by one. The silk is a still image that only moves with the reader. */
(()=>{
 const $=s=>document.querySelector(s),gallery=$('#silk-gallery'),stage=$('#silk-stage'),track=$('#projects'),band=$('#silk-band');
 if(!gallery||!stage||!track)return;
 const mq=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const portrait=$('.thread-portrait'),craft=$('.craft-feature'),meter=$('#silk-meter-fill'),nav=$('#silk-navigation'),previous=$('#silk-prev'),next=$('#silk-next');
 let scenes=[],parts=[],shades=[],pinned=false,step=320,top=76,height=0,pos=0,target=0,goal=0,then=0,start=0,selected=-1,visible=false,raf=0,snapTimer=0,heading=null,once=false,seen=false;
 function setSelected(i){
  i=clamp(i,0,scenes.length-1);if(i===selected)return;selected=i;if(i)seen=true;
  nav.querySelectorAll('[data-scene-index]').forEach((b,k)=>b.setAttribute('aria-current',k===i?'true':'false'));
  previous.disabled=i===0;next.disabled=i===scenes.length-1;
  if(pinned)scenes.forEach((s,k)=>{s.inert=k!==i});
 }
 function layout(){
  scenes=Array.from(track.querySelectorAll('.silk-scene'));if(!scenes.length)return;
  parts=scenes.map(s=>[...s.querySelectorAll('.scene-copy,.scene-art')]);shades=[];
  // Phones and short windows show the full ribbon only: every project is one tap away.
  pinned=innerWidth>900&&innerHeight>620&&!mq.matches;
  top=$('header').getBoundingClientRect().height;
  stage.style.top=pinned?top+'px':'';gallery.classList.toggle('is-pinned',pinned);
  height=stage.clientHeight;step=clamp(height*.42,280,380);
  gallery.style.height=pinned?(once?height:height+step*(scenes.length-1))+'px':'auto';
  selected=-1;
  measure();
  if(pinned){updateTarget();target=clamp(target,0,scenes.length-1);goal=pos=target;setSelected(Math.round(pos));applyTrack()}
  else{track.style.transform='none';scenes.forEach((s,i)=>{s.inert=i>0;s.style.visibility='';for(const el of parts[i])el.style.opacity=''})}
  window.layRibbon?.(!pinned);request();
 }
 // where the ribbon starts is measured once, not on every scroll, so scrolling never forces a new layout
 function measure(){start=gallery.getBoundingClientRect().top+scrollY-top}
 function updateTarget(){if(pinned&&!once)goal=target=clamp((scrollY-start)/step,0,scenes.length-1)}
 function applyTrack(){
  const base=Math.floor(pos),soft=clamp((pos-base-.12)/.76,0,1),display=base+soft*soft*(3-2*soft);
  // in % of the track itself, so a scrollbar that comes or goes can never push the scenes off centre
  track.style.transform=`translate3d(${-display*100}%,0,0)`;
  meter.style.transform=`scaleX(${(display+1)/scenes.length})`;
  // the ribbon drifts far slower than the projects, so the eye stays on the work
  band.style.transform=`translate3d(${-display/(scenes.length-1)*42}%,0,0)`;band.style.opacity=clamp(display*1.6-.5,0,1);
  setSelected(Math.round(display));
  // only the two or three scenes near the eye are touched; the rest are not even painted
  scenes.forEach((s,i)=>{const far=Math.abs(i-display),k=far>1.6?-1:Math.round((1-clamp(far,0,1)*.45)*100)/100;if(shades[i]===k)return;const was=shades[i];shades[i]=k;if((k<0)!==(was<0)||was===undefined)s.style.visibility=k<0?'hidden':'';if(k>=0)for(const el of parts[i])el.style.opacity=k});
 }
 function otherMotion(){
  if(mq.matches)return;
  for(const [el,name,range] of [[portrait,'--portrait-y',6],[craft,'--craft-y',8]]){if(!el)continue;const p=el.getBoundingClientRect();if(p.top<innerHeight&&p.bottom>0)el.style.setProperty(name,clamp((innerHeight/2-(p.top+p.height/2))/innerHeight*range,-range/2,range/2)+'%')}
 }
 // the easing follows the clock, so it feels the same on a 60 Hz and a 120 Hz screen, and catches up after a slow frame
 function frame(now){const dt=Math.min(100,now-then||16);raf=0;then=now;otherMotion();if(!pinned)return;pos+=(goal-pos)*(1-Math.exp(-dt/85));if(Math.abs(goal-pos)<.001)pos=goal;applyTrack();if(!once&&seen&&target<.02&&pos<.1)release();else if(pos!==goal)request();else then=0}
 function request(){if(!raf)raf=requestAnimationFrame(frame)}
 /* The reader walks the whole ribbon once. After that, back at "all projects", the section folds down to a
    single screen: scrolling goes straight on, and the names and arrows move the ribbon instead. */
 function release(){
  if(!pinned||once)return;once=true;clearTimeout(snapTimer);heading=null;goal=0;
  const root=document.documentElement,after=gallery.nextElementSibling||gallery.parentElement.nextElementSibling,past=gallery.getBoundingClientRect().bottom<=top+1,at=after.getBoundingClientRect().top;
  root.style.overflowAnchor='none';target=0;layout();
  if(past)window.scrollBy({top:after.getBoundingClientRect().top-at,behavior:'instant'});
  requestAnimationFrame(()=>{root.style.overflowAnchor=''});
 }
 const align=behavior=>window.scrollTo({top:scrollY+gallery.getBoundingClientRect().top-top,behavior});
 window.showAllProjects=()=>{if(pinned){release();goal=target=pos=0;applyTrack()}else{const r=gallery.getBoundingClientRect();if(r.top<innerHeight*.7&&r.bottom>top)return}align('instant')};
 function jump(i){i=clamp(i,0,scenes.length-1);clearTimeout(snapTimer);if(once){goal=target=i;request();if(Math.abs(gallery.getBoundingClientRect().top-top)>2)align('smooth');return}
  heading=i;window.scrollTo({top:scrollY+gallery.getBoundingClientRect().top-top+i*step,behavior:'smooth'})}
 function settle(){
  // back at the very top the visit starts over, so the ribbon opens to its full length again (it is far below the screen here)
  if(pinned&&once&&scrollY<innerHeight*.4&&gallery.getBoundingClientRect().top>innerHeight){once=seen=false;layout();return}
  if(!pinned||once||heading!==null||$('#case').open)return;
  if(gallery.getBoundingClientRect().bottom<=top){release();return}
  if(!visible)return;
  const r=gallery.getBoundingClientRect();if(r.top>top||r.bottom<top+height)return;
  // the ribbon itself glides to the nearest project; the page stays exactly where the reader left it
  goal=Math.round(target);request();
 }
 addEventListener('scroll',()=>{updateTarget();request();clearTimeout(snapTimer);if(heading!==null&&Math.abs(target-heading)<.02)heading=null;if(heading===null)snapTimer=setTimeout(settle,180)},{passive:true});
 // a jump in progress always wins over snapping, until the reader takes the scroll back
 for(const type of ['wheel','touchstart','keydown'])addEventListener(type,()=>{heading=null},{passive:true});
 addEventListener('resize',layout,{passive:true});mq.addEventListener?.('change',layout);
 nav.addEventListener('click',e=>{const b=e.target.closest('[data-scene-index]');if(b)jump(Number(b.dataset.sceneIndex))});
 previous.addEventListener('click',()=>jump(selected-1));next.addEventListener('click',()=>jump(selected+1));
 new IntersectionObserver(e=>{visible=e[0].isIntersecting;stage.classList.toggle('is-seen',visible)},{threshold:0}).observe(stage);
 // a few petals drift over the table; they rest whenever the ribbon is out of sight
 if(!mq.matches)stage.querySelector('.hoa-roi').innerHTML=Array.from({length:8},(_,i)=>`<i style="--x:${(i*37+9)%100}%;--d:${11+(i*5)%8}s;--w:-${(i*47)%17}s;--s:${(.7+(i*31%7)/10).toFixed(2)};--r:${(i*83)%360}deg"><b></b></i>`).join('');
 // pictures that load above the ribbon push it down
 new ResizeObserver(()=>{measure();updateTarget();request()}).observe(document.body);
 window.syncSilkGallery=layout;layout();
})();
