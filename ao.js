/* Opening: the front of an áo dài, closed by five knotted buttons. It stays closed until the reader
   undoes it. The outer flap swings away first and shows the red inner panel, the fifth one, then the page. */
(()=>{
 const ao=document.querySelector('#ao'),q=s=>ao.querySelector(s),open=q('#ao-open'),flap=q('.ao-flap'),under=q('.ao-under'),khuy=q('.ao-khuy'),khuyet=q('.ao-khuyet');
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches,ease='cubic-bezier(.62,.02,.2,1)';
 const names=['Nhân','Nghĩa','Lễ','Trí','Tín'];let busy=false,running=[];
 khuy.innerHTML=names.map(n=>`<span class="ao-point"><b>${n}</b><i></i></span>`).join('');khuyet.innerHTML=names.map((_,i)=>`<span class="ao-point">${i?'':'<em></em>'}<i></i></span>`).join('');
 const NS='http://www.w3.org/2000/svg',probe=document.createElementNS(NS,'path');
 function cut(){
  const W=ao.clientWidth,H=ao.clientHeight;if(!W)return;
  const cx=W/2,s=Math.min(W*.36,430),x=cx-s,neck=Math.min(H*.21,170),band=Math.min(54,W*.12),cw=Math.min(W*.25,175),arm=H*.47;
  const edge=`M${cx} ${neck}C${cx-8} ${neck+(arm-neck)*.42} ${x+s*.34} ${neck+(arm-neck)*.52} ${x} ${arm}C${x-6} ${H*.64} ${x-10} ${H*.8} ${x-20} ${H+20}`;
  q('.ao-cloth').style.clipPath=`path('${edge}L${W+80} ${H+20}L${W+80} -20L${cx} -20Z')`;
  q('.ao-side').style.clipPath=`path('${edge.replace(/-?\d+(\.\d+)?(?= )/g,v=>+v+46)}L-80 ${H+20}L-80 -20L${cx+46} -20Z')`;
  const throat=o=>`M${cx-cw-o} -20C${cx-cw-o} ${neck*.62+o*.5} ${cx-cw*.5} ${neck-band+o} ${cx} ${neck-band+o}C${cx+cw*.5} ${neck-band+o} ${cx+cw+o} ${neck*.62+o*.5} ${cx+cw+o} -20`;
  const set=(c,d)=>q(c).setAttribute('d',d);
  set('.ao-neck',throat(0)+'Z');set('.ao-collar',throat(band/2));q('.ao-collar').style.strokeWidth=band;set('.ao-collar-pipe',throat(1)+throat(band));set('.ao-pipe',edge);set('.ao-stitch',edge);
  q('.ao-stitch').style.transform='translate(13px,3px)';
  // Buttons: one on the collar, one across the chest, one at the arm, two down the side
  probe.setAttribute('d',edge);const L=probe.getTotalLength(),at=y=>{let a=0,b=L;for(let i=0;i<22;i++){const m=(a+b)/2;probe.getPointAtLength(m).y<y?a=m:b=m}return a};
  [neck-band/2,neck+(arm-neck)*.56,arm+H*.02,H*.67,H*.86].forEach((y,i)=>{let p={x:cx,y},turn=0;if(i){const l=at(y),a=probe.getPointAtLength(l-4),b=probe.getPointAtLength(l+4);p=probe.getPointAtLength(l);turn=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI-90}
   for(const g of [khuy,khuyet]){const e=g.children[i];e.style.left=p.x+'px';e.style.top=p.y+'px';e.style.setProperty('--turn',turn+'deg')}});
 }
 function done(){running.forEach(a=>a.cancel());running=[];ao.hidden=true;busy=false;document.documentElement.classList.remove('ao-on')}
 function undo(){
  if(busy||ao.hidden)return;busy=true;const go=(e,k,duration,delay,easing=ease)=>{const a=e.animate(k,{duration,delay,easing,fill:'both'});running.push(a);return a};
  names.forEach((_,i)=>{const t=i*135;go(khuy.children[i].querySelector('i'),[{transform:'none'},{transform:'translateX(-30px) rotate(-110deg)'}],420,t);if(!i)go(khuyet.querySelector('em'),[{transform:'none'},{transform:'translateX(-30px) rotate(-110deg)'}],420,t);go(khuyet.children[i].querySelector('i'),[{transform:'scaleX(-1)'},{transform:'scaleX(-1.12) rotate(7deg)',offset:.4},{transform:'scaleX(-.94) rotate(-9deg)'}],460,t);go(khuy.children[i].querySelector('b'),[{opacity:.0},{opacity:1}],260,t)});
  go(q('.ao-title'),[{opacity:1},{opacity:0}],420,420,'ease-out');
  const w=ao.clientWidth;go(flap,[{transform:'none'},{transform:`translateX(${w*.05}px) rotate(1deg)`,offset:.18},{transform:`translateX(${w*1.12}px) rotate(9deg)`}],1350,760);
  go(under,[{transform:'none'},{transform:`translateX(${-w*1.12}px) rotate(-5deg)`}],1150,1350).finished.then(done,()=>{});
 }
 window.closeAo=()=>{if(still)return;done();ao.hidden=false;document.documentElement.classList.add('ao-on');cut();open.focus({preventScroll:true})};
 open.onclick=undo;khuy.onclick=khuyet.onclick=undo;
 document.addEventListener('keydown',e=>{if(ao.hidden)return;if(e.key==='Escape')undo();else if(e.key==='Tab'){e.preventDefault();open.focus()}});
 addEventListener('resize',()=>{if(!ao.hidden)cut()});
 if(still||location.hash.startsWith('#project-'))ao.hidden=true;else window.closeAo();
})();
