/* Opening: a tailor's table. Every áo ngũ thân begins as a length of silk, so the reader unrolls one
   and the page appears on it. Press the button, or pull the roll down by hand. */
(()=>{
 const lua=document.querySelector('#lua'),q=s=>lua.querySelector(s),open=q('#lua-open'),table=q('.lua-table'),sheet=q('.lua-sheet'),roll=q('.lua-roll'),body=q('.lua-silk'),tie=q('.lua-tie');
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 let H=0,D=0,S=0,y0=0,end=0,y=0,busy=false,raf=0,untied=null,grab=null,hush=null;
 function measure(){H=lua.clientHeight;D=roll.offsetHeight;S=sheet.offsetHeight;y0=D*.36;end=H+S;draw(y0)}
 // y is the axis of the roll. Everything above it is already page, everything below it is still table.
 function draw(v){
  y=v;const t=clamp((y-y0)/(H+D-y0),0,1);
  // the cloth that leaves the roll makes it thinner: what is left is an area, so the width follows a square root
  const thin=Math.sqrt(1-.78*t),wide=1+.42*clamp(t/.14,0,1);
  table.style.clipPath=y>y0+.5?`inset(${Math.min(y,H)}px 0 0 0)`:'none';
  sheet.style.transform=`translate3d(0,${y-S}px,0)`;sheet.style.opacity=clamp((y-y0)/40,0,1);
  roll.style.transform=`translate3d(-50%,${y-D/2}px,0) scale(${wide},${thin})`;
  body.style.backgroundPositionY=(y-y0)*.8+'px';
 }
 function untie(){if(untied)return;untied=tie.animate([{transform:'none',opacity:1},{transform:'scale(1.14,.92)',opacity:1,offset:.3},{transform:'translateY(70px) scale(.5,1.2)',opacity:0}],{duration:460,easing:'cubic-bezier(.4,0,.7,1)',fill:'both'})}
 function run(to,ms,ease,then){const from=y,t0=performance.now();cancelAnimationFrame(raf);const f=now=>{const k=clamp((now-t0)/ms,0,1);draw(from+(to-from)*ease(k));if(k<1)raf=requestAnimationFrame(f);else then?.()};raf=requestAnimationFrame(f)}
 function done(){cancelAnimationFrame(raf);untied?.cancel();untied=null;lua.hidden=true;busy=false;document.documentElement.classList.remove('lua-on')}
 const inOut=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,2.4);
 function unroll(){
  if(busy||lua.hidden)return;busy=true;const started=y>y0+4;untie();window.chalk?.stop();hush?.(.1);hush=null;window.playSound?.('lua',{from:started?.95:0});
  setTimeout(()=>run(end,started?1500:2300,started?out:inOut,()=>{done();window.afterOpening?.()}),started?0:260);
 }
 roll.addEventListener('pointerdown',e=>{if(busy||e.button)return;grab={at:e.clientY,moved:0};roll.setPointerCapture(e.pointerId);cancelAnimationFrame(raf)});
 roll.addEventListener('pointermove',e=>{if(!grab)return;grab.moved=Math.max(0,e.clientY-grab.at);if(grab.moved>4&&!untied){untie();if(window.soundReady?.())hush=window.playSound('lua')}draw(y0+grab.moved)});
 const release=()=>{if(!grab)return;const {moved}=grab;grab=null;if(moved<5||moved>H*.16)unroll();else{hush?.(.1);hush=null;run(y0,360,out,()=>{untied?.cancel();untied=null})}};
 roll.addEventListener('pointerup',release);roll.addEventListener('pointercancel',release);
 window.showOpening=()=>{if(still)return;done();lua.hidden=false;document.documentElement.classList.add('lua-on');measure();open.focus({preventScroll:true})};
 open.onclick=unroll;
 document.addEventListener('keydown',e=>{if(lua.hidden)return;if(e.key==='Escape')unroll();else if(e.key==='Tab'){e.preventDefault();const s=lua.querySelector('.sound');(document.activeElement===open&&s?s:open).focus()}});
 addEventListener('resize',()=>{if(!lua.hidden&&!busy)measure()});
 // coming back in any way (reload, back button) is a fresh visit: the silk always unrolls onto the top of the page.
 // Only a link someone was sent, straight to a project, opens that project
 history.scrollRestoration='manual';
 if(performance.getEntriesByType('navigation')[0]?.type!=='navigate'){if(location.hash)history.replaceState(null,'',location.pathname+location.search);scrollTo({top:0,behavior:'instant'})}
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 if(still||location.hash.startsWith('#project-'))lua.hidden=true;else window.showOpening();
})();
