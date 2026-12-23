/* Opening a project: an old jewellery box unlatches, the lid swings back and the cover rises out,
   then travels to its place on the project page. Click, tap or press any key to skip. */
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const box=document.createElement('dialog');box.id='hop';box.setAttribute('aria-label','Project box');
 box.innerHTML=`<div class="hop-dim"></div><div class="hop-stage"><div class="hop-body">
  <i class="hf floor"></i><i class="hf back-in"></i><i class="hf left"></i><i class="hf right"></i><i class="hf left-in"></i><i class="hf right-in"></i>
  <img class="hop-cover" alt=""><i class="hf front"></i>
  <div class="hop-lid"><i class="lid-in"><i class="lid-coin"></i></i><i class="lid-out"></i><i class="lid-lip"></i><i class="lid-side l"></i><i class="lid-side r"></i></div>
  <i class="hop-tassel"></i></div></div><img class="hop-fly" alt="">`;
 document.body.append(box);
 const q=s=>box.querySelector(s),dim=q('.hop-dim'),stage=q('.hop-stage'),body=q('.hop-body'),lid=q('.hop-lid'),cover=q('.hop-cover'),tassel=q('.hop-tassel'),fly=q('.hop-fly');
 const out='cubic-bezier(.16,1,.3,1)',swing='cubic-bezier(.3,0,.15,1)';let playing=0,hush=null;
 const stop=()=>{playing++;hush?.();hush=null;box.getAnimations({subtree:true}).forEach(a=>a.cancel());if(box.open)box.close()};
 box.addEventListener('cancel',e=>{e.preventDefault();stop()});box.addEventListener('click',stop);
 box.addEventListener('keydown',e=>{e.preventDefault();stop()});
 window.openHop=async({cover:src,target})=>{
  if(reduce.matches||!box.animate)return;
  stop();const run=playing,live=()=>run===playing;
  cover.src=fly.src=src;box.showModal();
  await Promise.race([cover.decode().catch(()=>{}),new Promise(r=>setTimeout(r,500))]);if(!live())return;
  hush=window.playSound?.('hop');
  const h=body.offsetHeight,go=(el,frames,duration,delay=0,easing=out)=>el.animate(frames,{duration,delay,easing,fill:'both'});
  go(stage,[{opacity:0,transform:'translateY(34px) scale(.94)'},{opacity:1,transform:'none'}],420);
  go(body,[{transform:'rotateX(-27deg) rotateY(-27deg)'},{transform:'rotateX(-24deg) rotateY(0deg)'}],1150,120,swing);
  go(tassel,[{transform:'translateZ(var(--front)) rotateZ(0)'},{transform:'translateZ(var(--front)) rotateZ(11deg)',offset:.3},{transform:'translateZ(var(--front)) rotateZ(-7deg)',offset:.65},{transform:'translateZ(var(--front)) rotateZ(2deg)'}],1300,120,'ease-in-out');
  go(lid,[{transform:'translateZ(var(--back)) rotateX(90deg)'},{transform:'translateZ(var(--back)) rotateX(197deg)'}],820,330,swing);
  const rise=go(cover,[{opacity:0,transform:`translate(-50%,-50%) translateY(${h*.42}px) rotateX(90deg) scale(.86)`},{opacity:1,offset:.12},{opacity:1,transform:`translate(-50%,-50%) translateY(${-h*1.15}px) translateZ(20px) rotateX(24deg) scale(1.06)`}],760,720);
  await rise.finished.catch(()=>{});if(!live())return;
  const a=cover.getBoundingClientRect(),b=target()?.getBoundingClientRect();
  const seen=b&&b.top<innerHeight*.9&&b.bottom>0&&b.width>0;
  go(dim,[{opacity:1},{opacity:0}],480,seen?90:0,'ease-out');go(stage,[{opacity:1},{opacity:0}],260,0,'ease-out');
  let last;
  if(seen){Object.assign(fly.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});
   last=go(fly,[{opacity:1,transform:'none'},{opacity:1,transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(${b.width/a.width},${b.height/a.height})`,offset:.86},{opacity:0,transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(${b.width/a.width},${b.height/a.height})`}],640)}
  else last=go(fly,[{opacity:0},{opacity:0}],480);
  await last.finished.catch(()=>{});if(live()){hush=null;stop()}
 };
})();
