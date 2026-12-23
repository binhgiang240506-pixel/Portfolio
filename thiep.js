/* The card a reader takes home when the áo is finished: cream paper, the áo in the silk they chose, their own name.
   Everything is drawn on a canvas in their browser; the name is never sent or stored anywhere. */
(()=>{
 const W=1200,H=1500,files={},get=src=>files[src]??=new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
 const TITLE='"Style Script"',HAND='"Charm"',TEXT='"Be Vietnam Pro"',INK='#4a1a16';
 const AO={x:360,y:236,k:1.0};let turn=0;
 const shade=(hex,k)=>'#'+[1,3,5].map(i=>Math.round(Math.min(255,Math.max(0,parseInt(hex.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');
 window.drawThiep=async(cv,{name,silk,shape,words})=>{
  const mine=++turn,[spray,butterfly,red,jade,sign]=await Promise.all(['craft/theu-nhanh.webp','craft/theu-buom.webp','craft/khuy-do.svg','craft/khuy-ngoc.svg','chu-ky.svg'].map(f=>get('assets/'+f)));
  await Promise.all([`90px ${TITLE}`,`700 40px ${HAND}`,`500 28px ${TEXT}`,`700 28px ${TEXT}`].map(f=>document.fonts.load(f,'Gửi ờạ').catch(()=>{})));if(mine!==turn)return;
  if(cv.width!==W){cv.width=W;cv.height=H}const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);
  // paper with a woven border
  const paper=x.createRadialGradient(W*.45,H*.38,80,W/2,H/2,H*.72);paper.addColorStop(0,'#fdf5e2');paper.addColorStop(1,'#efdfbd');x.fillStyle=paper;x.fillRect(0,0,W,H);
  let s=5;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<1500;i++){x.fillStyle=r()<.5?'#9a6f3a14':'#ffffff30';x.fillRect(r()*W,r()*H,1+r()*26,1.2)}
  for(const [d,w,c] of [[34,5,'#a4262f'],[48,2,'#c9973f']]){x.strokeStyle=c;x.lineWidth=w;x.strokeRect(d,d,W-2*d,H-2*d)}
  for(const [cx,cy] of [[34,34],[W-34,34],[34,H-34],[W-34,H-34]])if(red)x.drawImage(red,cx-24,cy-24,48,48);
  // the áo
  const body=new Path2D(shape.body),collar=new Path2D(shape.collar);x.save();x.translate(AO.x,AO.y-40);x.scale(.74,.86);
  x.save();x.shadowColor='#5a2a1059';x.shadowBlur=34;x.shadowOffsetY=20;x.fillStyle=silk;x.fill(body);x.restore();
  const g=x.createLinearGradient(-390,0,390,0);[[0,.72],[.28,1.12],[.42,.86],[.52,1.2],[.68,.88],[1,.7]].forEach(([p,k])=>g.addColorStop(p,shade(silk,k)));x.fillStyle=g;x.fill(body);
  x.save();x.clip(body);x.lineCap='round';for(const [x0,x1,c,w] of [[-60,-120,'#fff',30],[22,30,'#000',22],[60,96,'#fff',34],[-104,-170,'#000',22],[104,160,'#000',22]]){x.strokeStyle=c;x.globalAlpha=c==='#fff'?.13:.15;x.lineWidth=w;x.filter='blur(9px)';x.beginPath();x.moveTo(x0,520);x.quadraticCurveTo(x0+(x1-x0)*.3,760,x1,1040);x.stroke()}x.filter='none';x.globalAlpha=1;x.restore();
  x.fillStyle=shade(silk,.82);x.fill(collar);x.strokeStyle='#e9c47c';x.lineWidth=5;x.lineJoin='round';x.stroke(body);x.stroke(collar);
  x.beginPath();x.moveTo(0,103);x.bezierCurveTo(-4,165,-72,216,-128,286);x.stroke();
  x.save();x.strokeStyle=shade(silk,.55);x.lineWidth=4;x.beginPath();x.moveTo(0,112);x.lineTo(0,1018);x.stroke();x.restore();
  shape.spots.forEach(([a,b],i)=>{const k=i%2?jade:red;if(!k)return;x.strokeStyle='#e9c47c';x.lineWidth=7;x.beginPath();x.moveTo(a-34,b+5);x.lineTo(a+34,b-5);x.stroke();x.drawImage(k,a-27,b-24,54,47)});x.restore();
  if(spray){x.save();x.translate(968,650);x.rotate(.16);x.drawImage(spray,-170,-300,330,546);x.restore()}
  if(butterfly){x.save();x.translate(640,190);x.rotate(-.35);x.drawImage(butterfly,-62,-56,124,111);x.restore()}
  // the words
  const line=(t,size,font,y,o={})=>{x.fillStyle=o.color||INK;x.textAlign=o.align||'left';x.font=`${o.weight||400} ${size}px ${font}`;while(o.max&&x.measureText(t).width>o.max&&size>30){size-=3;x.font=`${o.weight||400} ${size}px ${font}`}x.fillText(t,o.x??96,y)};
  line(words.to(name),92,TITLE,1158,{max:W-192,color:'#8f1f28'});
  words.poem.forEach((t,i)=>line(t,39,HAND,1224+i*54,{weight:700}));
  x.strokeStyle='#c9973f';x.lineWidth=2;x.beginPath();x.moveTo(96,1318);x.lineTo(W-96,1318);x.stroke();
  line('Nguyễn Thị Bình Giang',30,TEXT,1366,{weight:700});line(words.role,25,TEXT,1402,{weight:500});line('0355 196 506   ·   binhgiang240506@gmail.com',25,TEXT,1437,{weight:500});
  if(sign){const c=document.createElement('canvas');c.width=300;c.height=254;const q=c.getContext('2d');q.drawImage(sign,0,0,300,254);q.globalCompositeOperation='source-in';q.fillStyle='#8f1f28';q.fillRect(0,0,300,254);x.drawImage(c,W-96-226,1118,226,191)}
 };
 // which button of the áo lies under a tap on the card
 window.thiepKhuy=(cv,e,spots)=>{const b=cv.getBoundingClientRect(),px=(e.clientX-b.left)/b.width*W,py=(e.clientY-b.top)/b.height*H;let best=-1,d=70;spots.forEach(([a,c],i)=>{const q=Math.hypot(AO.x+a*.74-px,AO.y-40+c*.86-py);if(q<d){d=q;best=i}});return best};
 window.saveThiep=async(cv,title)=>{const blob=await new Promise(ok=>cv.toBlob(ok,'image/png'));if(!blob)return false;const file=new File([blob],'thiep-binh-giang.png',{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title});return true}catch(e){if(e.name==='AbortError')return false}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return true};
})();
