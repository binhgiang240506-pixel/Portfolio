/* Sewing an áo together: it starts as the chalk outline from the opening table. Every project box holds one of the
   five buttons (Nhân, Nghĩa, Lễ, Trí, Tín); opening a box fastens its button and the silk climbs one fifth higher. */
(()=>{
 const KEY='ao-ngu-than',say=(vi,en)=>lang==='vi'?vi:en;
 const silks=[['son','#a3212f','Đỏ son','Vermilion'],['ngoc','#1f7060','Xanh ngọc','Jade'],['nghe','#c0831d','Vàng nghệ','Turmeric'],['cham','#2f4688','Xanh chàm','Indigo'],['tim','#74407f','Tím Huế','Huế purple']];
 let state={opened:[],silk:'son'};try{Object.assign(state,JSON.parse(localStorage.getItem(KEY)))}catch{}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
 // the five groups are read from the story section, so the two can never disagree
 const groups=[...document.querySelectorAll('#ngu-khuy li')].map(li=>({li,name:li.querySelector('h3'),ids:[...li.querySelectorAll('[data-id]')].map(b=>b.dataset.id)}));
 const fastened=g=>g.ids.some(id=>state.opened.includes(id)),count=()=>groups.filter(fastened).length;
 const spots=[[0,92],[-43,185],[-118,277],[-91,414],[-124,540]];
 const body='M-46 88L-92 112C-190 190-290 320-392 452L-344 494C-262 408-188 330-122 272C-120 330-100 372-88 418C-98 470-120 505-126 548C-146 700-168 850-196 1010Q0 1036 196 1010C168 850 146 700 126 548C120 505 98 470 88 418C100 372 120 330 122 272C188 330 262 408 344 494L392 452C290 320 190 190 92 112L46 88C20 108-20 108-46 88Z';
 const collar='M-40 62C-34 22 34 22 40 62L46 88C20 108-20 108-46 88Z';
 const drawAo=big=>`<svg class="ao" viewBox="-410 20 820 1020" aria-hidden="true"><g class="ao-silk"><path d="${body}"/><path d="${collar}"/>${big?'<path class="ao-fold" d="M-60 560C-76 700-88 860-96 1016M10 540C8 700 4 860 0 1022M74 560C88 700 100 860 108 1014M-250 330C-226 306-196 280-166 244M250 330C226 306 196 280 166 244"/>':''}</g><g class="ao-chalk"><path d="${body}"/><path d="${collar}"/><path d="M0 103C-4 160-70 208-122 272"/></g>${big?spots.map(([x,y],i)=>`<g class="ao-khuy" data-khuy="${i}"><circle cx="${x}" cy="${y}" r="21"/><image href="assets/craft/khuy-${i%2?'ngoc':'do'}.svg" x="${x-28}" y="${y-28}" width="56" height="56"/></g>`).join(''):''}</svg>`;

 const chip=document.createElement('button');chip.className='ao-chip';chip.type='button';chip.setAttribute('popovertarget','ao-panel');chip.innerHTML=drawAo(false)+'<span></span>';
 const panel=document.createElement('section');panel.id='ao-panel';panel.setAttribute('popover','');panel.setAttribute('aria-labelledby','ao-title');
 const note=document.createElement('p');note.className='ao-note';note.setAttribute('role','status');
 document.body.append(panel,note);
 // in the top bar on a wide screen, by the thumb on a narrow one
 const wide=matchMedia('(min-width:1001px)'),place=()=>wide.matches?document.querySelector('.head-actions').prepend(chip):document.body.append(chip);place();wide.addEventListener('change',place);

 const paint=()=>{const n=count(),silk=silks.find(s=>s[0]===state.silk)||silks[0];
  for(const el of [chip,panel]){el.style.setProperty('--silk',silk[1]);el.style.setProperty('--left',100-n*20+'%');el.classList.toggle('is-done',n===5)}
  chip.querySelector('span').textContent=`${n}/5`;chip.setAttribute('aria-label',say(`Tấm áo đang may, đã cài ${n} trên 5 khuy`,`The áo in progress, ${n} of 5 buttons fastened`));
  panel.querySelectorAll('.ao-khuy').forEach((k,i)=>k.classList.toggle('is-on',fastened(groups[i])));
  groups.forEach(g=>g.li.classList.toggle('is-fastened',fastened(g)));
  document.querySelectorAll('.hop-card').forEach(c=>c.classList.toggle('is-opened',state.opened.includes(c.dataset.id||c.dataset.related)));
 };
 window.renderAo=()=>{const n=count(),done=n===5,named=id=>portfolio.find(p=>p.id===id).name;
  panel.innerHTML=`<div class="ao-figure">${drawAo(true)}</div><div class="ao-words">
   <h2 id="ao-title">${done?say('Áo đã thành','The áo is done'):say('Cùng may một tấm áo','Sew an áo with me')}</h2>
   ${done?`<p class="hand ao-tho"><span>${say('Cảm ơn người đã chung tay','Thank you for lending a hand')}</span><span>${say('Năm khuy cài đủ, áo này nên duyên','five buttons fastened, and the áo is whole')}</span></p>`:`<p>${say('Mỗi hộp dự án giữ một chiếc khuy. Mở hộp nào thì cài được khuy ấy, đủ năm khuy là áo thành.','Every project box holds a button. Open one and its button fastens. Five buttons, and the áo is done.')}</p>`}
   ${done?`<p class="ao-five">${say('Nhân, Nghĩa, Lễ, Trí, Tín đều đã cài. Tấm áo này giữ màu lụa của người may.','All five virtues are fastened. This áo keeps the silk its maker chose.')}</p>`:`<ul class="ao-list">${groups.map((g,i)=>{const on=fastened(g),next=g.ids.find(id=>!state.opened.includes(id));return `<li class="${on?'is-on':''}"><img src="assets/craft/khuy-${i%2?'ngoc':'do'}.svg" alt=""><b>${g.name.dataset[lang]}</b>${on?`<span>${say('đã cài','fastened')}</span>`:`<button type="button" data-open="${next}">${say('Mở','Open')} ${named(next)}</button>`}</li>`}).join('')}</ul>`}
   <div class="ao-silks" role="group" aria-label="${say('Chọn màu lụa','Choose the silk')}"><span>${say('Chọn màu lụa','Choose the silk')}</span>${silks.map(s=>`<button type="button" data-silk="${s[0]}" style="--c:${s[1]}" aria-label="${say(s[2],s[3])}" title="${say(s[2],s[3])}" aria-pressed="${s[0]===state.silk}"></button>`).join('')}</div>
   ${done?`<div class="ao-end"><a class="cta" href="#contact" data-go>${say('Đến phần liên hệ','Get in touch')}</a><button type="button" class="ao-again">${say('May lại từ đầu','Start again')}</button></div>`:''}</div>`;
  paint()};
 panel.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
  if(b.dataset.open){panel.hidePopover();openCase(b.dataset.open,chip,true,true)}
  else if(b.dataset.silk){state.silk=b.dataset.silk;save();panel.querySelectorAll('[data-silk]').forEach(s=>s.setAttribute('aria-pressed',s===b));paint()}
  else if('go' in b.dataset)panel.hidePopover();
  else if(b.matches('.ao-again')){state.opened=[];save();renderAo();panel.querySelector('[data-open]').focus()}
 });

 let fresh=[],timer=0;
 window.sewButton=id=>{if(state.opened.includes(id))return;const g=groups.find(g=>g.ids.includes(id));if(g&&!fastened(g))fresh.push(g);state.opened.push(id);save()};
 // the new button is fastened once the reader is back among the boxes and can see it happen
 window.showSewn=()=>{const now=fresh;fresh=[];setTimeout(()=>{
  renderAo();if(!now.length)return;
  chip.classList.remove('is-sewing');void chip.offsetWidth;chip.classList.add('is-sewing');
  const left=5-count();if(!left){panel.showPopover?.();return}
  const names=now.map(g=>g.name.dataset[lang]).join(', ');
  note.textContent=say(`Đã cài khuy ${names}, còn ${left} khuy nữa là xong áo`,`${names} fastened, ${left} more to finish the áo`);
  note.classList.add('is-on');clearTimeout(timer);timer=setTimeout(()=>note.classList.remove('is-on'),4200)},650)};

 // On the opening table the chalk really writes; the line is dusted off after a moment
 const table=document.querySelector('.lua-table'),lua=document.querySelector('#lua');
 if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const c=document.createElement('canvas');c.className='lua-dust';c.setAttribute('aria-hidden','true');table.querySelector('.lua-title').before(c);
  const x=c.getContext('2d'),LIFE=2400;let pts=[],on=false;
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);c.width=innerWidth*d;c.height=innerHeight*d;x.setTransform(d,0,0,d,0,0)};
  const frame=now=>{pts=pts.filter(p=>now-p.t<LIFE);x.clearRect(0,0,innerWidth,innerHeight);x.lineCap='round';x.strokeStyle=x.fillStyle='#f6ecd6';
   for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],k=1-(now-b.t)/LIFE;if(b.t-a.t>140)continue;
    x.globalAlpha=k*.62;x.lineWidth=2.6;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();
    x.globalAlpha=k*.4;for(const g of b.g)x.fillRect(b.x+g[0],b.y+g[1],1.3,1.3)}
   if(pts.length&&!lua.hidden)requestAnimationFrame(frame);else{on=false;pts=[];x.clearRect(0,0,innerWidth,innerHeight)}};
  lua.addEventListener('pointermove',e=>{if(e.buttons)return;for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])pts.push({x:q.clientX,y:q.clientY,t:performance.now(),g:Array.from({length:3},()=>[Math.random()*12-6,Math.random()*12-6])});
   if(!on){on=true;size();requestAnimationFrame(frame)}});
 }
})();
