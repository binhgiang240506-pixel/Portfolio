/* Sewing an áo together: it starts as the chalk outline from the opening table. Every project box holds one of the
   five buttons (Nhân, Nghĩa, Lễ, Trí, Tín). The reader slips the button through its loop and the silk climbs one fifth
   higher; with all five in place the áo thanks its maker and a short piece of music plays. */
(()=>{
 const KEY='ao-ngu-than',say=(vi,en)=>lang==='vi'?vi:en;
 const silks=[['son','#a3212f','Đỏ son','Vermilion'],['ngoc','#1f7060','Xanh ngọc','Jade'],['nghe','#c0831d','Vàng nghệ','Turmeric'],['cham','#2f4688','Xanh chàm','Indigo'],['tim','#74407f','Tím Huế','Huế purple']];
 let state={opened:[],silk:'son'};try{Object.assign(state,JSON.parse(localStorage.getItem(KEY)))}catch{}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
 // the five groups are read from the story section, so the two can never disagree
 const groups=[...document.querySelectorAll('#ngu-khuy li')].map(li=>({li,name:li.querySelector('h3'),ids:[...li.querySelectorAll('[data-id]')].map(b=>b.dataset.id)}));
 // loose: found in a box that has just been opened, not yet slipped through its loop
 let loose=[];const fastened=g=>!loose.includes(g)&&g.ids.some(id=>state.opened.includes(id)),count=()=>groups.filter(fastened).length;
 const spots=[[0,92],[-43,185],[-118,277],[-91,414],[-124,540]];
 const body='M-46 88L-92 112C-190 190-290 320-392 452L-344 494C-262 408-188 330-122 272C-120 330-100 372-88 418C-98 470-120 505-126 548C-146 700-168 850-196 1010Q0 1036 196 1010C168 850 146 700 126 548C120 505 98 470 88 418C100 372 120 330 122 272C188 330 262 408 344 494L392 452C290 320 190 190 92 112L46 88C20 108-20 108-46 88Z';
 const collar='M-40 62C-34 22 34 22 40 62L46 88C20 108-20 108-46 88Z';
 const drawAo=big=>`<svg class="ao" viewBox="-410 20 820 1020" aria-hidden="true">${big?`<g class="ao-uom"><path d="${body}"/><path d="${collar}"/></g>`:''}<g class="ao-silk"><path d="${body}"/><path d="${collar}"/>${big?'<path class="ao-fold" d="M-60 560C-76 700-88 860-96 1016M10 540C8 700 4 860 0 1022M74 560C88 700 100 860 108 1014M-250 330C-226 306-196 280-166 244M250 330C226 306 196 280 166 244"/>':''}</g><g class="ao-chalk"><path d="${body}"/><path d="${collar}"/><path d="M0 103C-4 160-70 208-122 272"/></g>${big?spots.map(([x,y],i)=>`<g class="ao-khuy" data-khuy="${i}"><circle cx="${x}" cy="${y}" r="21"/><image href="assets/craft/khuy-${i%2?'ngoc':'do'}.svg" x="${x-28}" y="${y-28}" width="56" height="56"/></g>`).join(''):''}</svg>`;

 const chip=document.createElement('button');chip.className='ao-chip';chip.type='button';chip.setAttribute('popovertarget','ao-panel');chip.innerHTML=drawAo(false)+'<em></em><span></span>';
 const dock=document.createElement('div');dock.className='ao-dock';if(window.soundButton)dock.append(soundButton());dock.append(chip);
 const panel=document.createElement('section');panel.id='ao-panel';panel.setAttribute('popover','');panel.setAttribute('aria-labelledby','ao-title');
 const khuy=document.createElement('button');khuy.type='button';khuy.className='ao-loose';khuy.innerHTML='<i class="track"><img class="loop" src="assets/craft/khuyet-vang.svg" alt=""><img class="knot" alt=""></i><span></span>';
 const note=document.createElement('p');note.className='ao-note';note.setAttribute('role','status');
 const invite=document.createElement('section');invite.className='ao-invite';invite.setAttribute('aria-labelledby','ao-invite-title');
 const room=document.querySelector('#case'),lua=document.querySelector('#lua');
 // in the top bar on a wide screen, by the thumb on a narrow one, and inside a project while one is open
 const wide=matchMedia('(min-width:1001px)'),place=()=>{const host=room.open?room:document.body;if(panel.parentElement!==host)host.append(panel,note,khuy);
  const home=!wide.matches?host:room.open?room.querySelector('.dialog-top'):document.querySelector('.head-actions');
  if(dock.parentElement===home)return;if(home===host)home.append(dock);else home.insertBefore(dock,room.open?home.querySelector('.case-project-controls'):home.firstChild)};document.body.append(invite);place();wide.addEventListener('change',place);

 const paint=()=>{const n=count(),silk=silks.find(s=>s[0]===state.silk)||silks[0];
  for(const el of [chip,panel]){el.style.setProperty('--silk',silk[1]);el.style.setProperty('--left',100-n*20+'%');el.classList.toggle('is-done',n===5)}
  chip.querySelector('span').textContent=`${n}/5`;chip.querySelector('em').textContent=say('May áo','Sew');chip.setAttribute('aria-label',say(`Tấm áo đang may, đã cài ${n} trên 5 khuy`,`The áo in progress, ${n} of 5 buttons fastened`));
  panel.querySelectorAll('.ao-khuy').forEach((k,i)=>k.classList.toggle('is-on',fastened(groups[i])));
  groups.forEach(g=>g.li.classList.toggle('is-fastened',fastened(g)));
  document.querySelectorAll('.hop-card').forEach(c=>c.classList.toggle('is-opened',state.opened.includes(c.dataset.id||c.dataset.related)));
 };
 window.renderAo=()=>{const n=count(),done=n===5,
   silkRow=`<div class="ao-silks" role="group" aria-label="${say('Chọn màu lụa','Choose the silk')}"><span>${say('Chọn màu lụa','Choose the silk')}: <b>${say(...(silks.find(s=>s[0]===state.silk)||silks[0]).slice(2))}</b></span>${silks.map(s=>`<button type="button" data-silk="${s[0]}" style="--c:${s[1]}" aria-label="${say(s[2],s[3])}" title="${say(s[2],s[3])}" aria-pressed="${s[0]===state.silk}"></button>`).join('')}</div>`,named=id=>portfolio.find(p=>p.id===id).name;
  panel.innerHTML=`<button type="button" class="ao-close" popovertarget="ao-panel" popovertargetaction="hide" aria-label="${say('Đóng','Close')}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button><div class="ao-figure">${drawAo(true)}</div><div class="ao-words">
   <h2 id="ao-title">${done?say('Áo đã thành','The áo is done'):say('Cùng may một tấm áo','Sew an áo with me')}</h2>
   ${done?`<p class="hand ao-tho"><span>${say('Cảm ơn người đã chung tay','Thank you for lending a hand')}</span><span>${say('Năm khuy cài đủ, áo này nên duyên','five buttons fastened, and the áo is whole')}</span></p>`:`<p>${n?say('Mỗi hộp dự án giữ một chiếc khuy. Mở hộp lấy khuy rồi cài vào áo, đủ năm khuy là áo thành.','Every project box holds a button. Open a box, take the button and fasten it. Five buttons, and the áo is done.'):say('Trước hết, mời chọn màu lụa cho tấm áo. Sau đó mở các hộp dự án lấy khuy về cài, đủ năm khuy là áo thành.','First, choose a silk for the áo. Then open the project boxes, take the buttons and fasten them. Five buttons, and the áo is done.')}</p>`}
   ${n?'':silkRow}
   ${done?`<p class="ao-five">${say('Nhân, Nghĩa, Lễ, Trí, Tín đều đã cài. Chạm vào từng chiếc khuy trên áo để gảy đàn tranh.','All five virtues are fastened. Touch each button on the áo to pluck a đàn tranh string.')}</p>`:`<ul class="ao-list">${groups.map((g,i)=>{const on=fastened(g),next=g.ids.find(id=>!state.opened.includes(id));return `<li class="${on?'is-on':''}"><img src="assets/craft/khuy-${i%2?'ngoc':'do'}.svg" alt=""><b>${g.name.dataset[lang]}</b>${on?`<span>${say('đã cài','fastened')}</span>`:loose.includes(g)?`<button type="button" data-fasten>${say('Cài khuy này','Fasten this button')}</button>`:`<button type="button" data-open="${next}">${say('Mở','Open')} ${named(next)}</button>`}</li>`}).join('')}</ul>`}
   ${n?silkRow:`<div class="ao-end"><a class="cta" href="#work" data-boxes>${say('Xem các hộp','See the boxes')}</a></div>`}
   ${done?`<div class="ao-end"><button type="button" class="cta" data-music></button><a href="#contact" data-go>${say('Đến phần liên hệ','Get in touch')}</a><button type="button" class="ao-again">${say('May lại từ đầu','Start again')}</button></div>`:''}</div>`;
  invite.innerHTML=`<h2 id="ao-invite-title">${say('Mời cùng may tấm áo','Come sew an áo with me')}</h2><p>${say('Áo ngũ thân có năm khuy, mỗi khuy nằm trong một hộp dự án. Mời chọn màu lụa trước rồi mình bắt đầu.','An áo ngũ thân has five buttons, each kept in a project box. Choose your silk first and we can begin.')}</p><div><button type="button" class="cta" data-start>${say('Chọn màu lụa','Choose the silk')}</button><button type="button">${say('Để sau','Later')}</button></div>`;
  paint();musicLabel()};
 panel.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
  if(b.dataset.music!==undefined){if(music)music();else{window.setSound?.(true);play()}}
  else if(b.dataset.boxes!==undefined)panel.hidePopover();
  else if(b.dataset.fasten!==undefined)fasten();
  else if(b.dataset.open){panel.hidePopover();openCase(b.dataset.open,room.open?null:chip,true,true)}
  else if(b.dataset.silk){state.silk=b.dataset.silk;save();panel.querySelectorAll('[data-silk]').forEach(s=>s.setAttribute('aria-pressed',s===b));panel.querySelector('.ao-silks b').textContent=b.title;window.playSound?.('khuy',{note:silks.findIndex(s=>s[0]===state.silk)});paint()}
  else if('go' in b.dataset){panel.hidePopover();if(room.open){e.preventDefault();$('#close').click();for(const ms of [500,1100])setTimeout(()=>document.querySelector('#contact').scrollIntoView({behavior:'instant'}),ms)}}
  else if(b.matches('.ao-again')){music?.();state.opened=[];loose=[];state.seen=false;save();renderAo();panel.querySelector('[data-open]').focus()}
 });

 // The button found in a box waits beside the reading: tap it, or draw it through its loop. Nobody has to.
 // Left alone it folds away into the little áo, and it is fastened when the reader leaves the project.
 let timer=0,waiting=0,folding=0,music=null;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tell=(text,ms)=>{note.textContent=text;note.classList.add('is-on');clearTimeout(timer);timer=setTimeout(()=>note.classList.remove('is-on'),ms)};
 const names=list=>list.map(g=>g.name.dataset[lang]).join(', ');
 const fold=()=>{clearTimeout(folding);khuy.classList.remove('is-on');khuy.inert=true};fold();
 const offer=()=>{if(!loose.length)return;khuy.querySelector('span').innerHTML=say(`<b>Khuy ${names(loose)}</b> nằm trong hộp này. Chạm để cài vào áo`,`<b>${names(loose)}</b> was in this box. Tap to fasten it`);
  khuy.querySelector('.knot').src=`assets/craft/khuy-${groups.indexOf(loose[0])%2?'ngoc':'do'}.svg`;khuy.style.setProperty('--pull','0px');khuy.classList.remove('is-through');khuy.inert=false;khuy.classList.add('is-on');clearTimeout(folding);folding=setTimeout(fold,12000)};
 const fasten=()=>{const now=loose;if(!now.length)return;clearTimeout(waiting);loose=[];khuy.classList.add('is-through');setTimeout(fold,calm?0:650);renderAo();const left=5-count();
  chip.classList.remove('is-sewing','is-waiting');void chip.offsetWidth;chip.classList.add('is-sewing');
  window.playSound?.('khuy',left?{note:4-left}:{all:true});
  if(left)setTimeout(()=>tell(say(`Đã cài khuy ${names(now)}, còn ${left} khuy nữa là xong áo`,`${names(now)} fastened, ${left} more to finish the áo`),4200),calm?0:700);
  else setTimeout(finale,1500)};
 let from=null,drawn=false;const TRACK=58;
 khuy.addEventListener('pointerdown',e=>{from=e.clientX;drawn=false;khuy.setPointerCapture(e.pointerId)});
 khuy.addEventListener('pointermove',e=>{if(from===null)return;const d=Math.max(0,Math.min(TRACK,e.clientX-from));if(d>5)drawn=true;khuy.style.setProperty('--pull',d+'px')});
 for(const type of ['pointerup','pointercancel'])khuy.addEventListener(type,e=>{if(from===null)return;const d=e.clientX-from;from=null;if(drawn){if(type==='pointerup'&&d>TRACK*.55)fasten();else khuy.style.setProperty('--pull','0px')}});
 khuy.addEventListener('click',()=>{if(!drawn)fasten();drawn=false});

 // All five: the áo speaks up by itself, says thank you and plays. It sits beside the page, which stays free to scroll.
 const musicLabel=()=>{const b=panel.querySelector('[data-music]');if(b)b.textContent=music?say('Dừng nhạc','Stop the music'):say('Nghe khúc nhạc','Play the music');panel.classList.toggle('is-playing',!!music)};
 const play=()=>{if(music||!window.soundOn?.())return;let over=false;const stop=window.playSound('nhac',{ended:()=>{over=true;if(music===quit){music=null;musicLabel()}}});const quit=()=>{if(!over)stop(.25);if(music===quit){music=null;musicLabel()}};music=quit;musicLabel()};
 const finale=()=>{if(count()<5)return;state.seen=true;save();fold();note.classList.remove('is-on');place();renderAo();if(!panel.matches(':popover-open'))panel.showPopover?.();panel.scrollTop=0;panel.classList.remove('is-born');void panel.offsetWidth;panel.classList.add('is-born');play()};
 document.addEventListener('play',()=>music?.(),true);
 panel.addEventListener('pointerdown',e=>{const k=e.target.closest('.ao-khuy.is-on');if(!k)return;window.playSound?.('khuy',{note:4-k.dataset.khuy});k.classList.remove('is-plucked');void k.getBoundingClientRect();k.classList.add('is-plucked')});

 window.sewButton=(id,boxed)=>{leave();fold();note.classList.remove('is-on');music?.();place();if(!state.opened.includes(id)){const g=groups.find(g=>g.ids.includes(id));if(g&&!fastened(g)&&!loose.includes(g))loose.push(g);state.opened.push(id);save()}
  renderAo();chip.classList.toggle('is-waiting',loose.length>0);clearTimeout(waiting);waiting=setTimeout(offer,boxed&&!calm?2500:900)};
 panel.addEventListener('toggle',e=>{if(e.newState==='open'){note.classList.remove('is-on');fold();if(count()===5){state.seen=true;save()}}});
 // back among the boxes: a button still in hand is fastened now, so nothing is ever lost
 window.showSewn=()=>{clearTimeout(waiting);note.classList.remove('is-on');fold();place();setTimeout(()=>{if(room.open)return;if(loose.length)fasten();else if(count()===5&&!state.seen)finale()},650)};

 // A first-time reader is told what the little áo is for, once
 function leave(){if(!invite.classList.contains('is-on'))return;invite.classList.remove('is-on');chip.classList.remove('is-calling');state.met=true;save()}
 window.afterOpening=()=>{if(state.met||count())return;setTimeout(()=>{if(room.open||lua.hidden===false||scrollY>innerHeight*.6)return;invite.classList.add('is-on');chip.classList.add('is-calling')},1300)};
 invite.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;leave();if(b.dataset.start!==undefined)panel.showPopover?.()});chip.addEventListener('click',leave);
 addEventListener('scroll',()=>{if(scrollY>innerHeight*.8)leave()},{passive:true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')leave()});

 // On the opening table the chalk really writes, under a mouse or a finger, and it can be heard; the line is dusted off after a moment
 const table=document.querySelector('.lua-table');
 if(!calm){
  const c=document.createElement('canvas');c.className='lua-dust';c.setAttribute('aria-hidden','true');table.querySelector('.lua-title').before(c);
  const x=c.getContext('2d');let pts=[],on=false,last=null,pressed=false;
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);c.width=innerWidth*d;c.height=innerHeight*d;x.setTransform(d,0,0,d,0,0)};
  const frame=now=>{pts=pts.filter(p=>now-p.t<p.life);x.clearRect(0,0,innerWidth,innerHeight);x.lineCap='round';x.strokeStyle=x.fillStyle='#f6ecd6';
   for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],k=Math.min(1,(1-(now-b.t)/b.life)*1.6);if(b.s!==a.s||b.t-a.t>140)continue;
    x.globalAlpha=k*(b.hard?.86:.6);x.lineWidth=b.hard?4:2.6;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();
    x.globalAlpha=k*.4;for(const g of b.g)x.fillRect(b.x+g[0],b.y+g[1],1.3,1.3)}
   if(pts.length&&!lua.hidden)requestAnimationFrame(frame);else{on=false;pts=[];x.clearRect(0,0,innerWidth,innerHeight)}};
  let stroke=0;const dot=(e,q)=>pts.push({x:q.clientX,y:q.clientY,t:performance.now(),s:stroke,hard:pressed,life:pressed?5200:2400,g:Array.from({length:3},()=>[Math.random()*12-6,Math.random()*12-6])});
  const wakeUp=()=>{if(!on){on=true;size();requestAnimationFrame(frame)}};
  table.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button'))return;pressed=true;stroke++;last=null;window.chalk?.press();dot(e,e);wakeUp()});
  for(const type of ['pointerup','pointercancel'])addEventListener(type,()=>{if(pressed){pressed=false;stroke++;last=null;window.chalk?.lift()}});
  lua.addEventListener('pointermove',e=>{if(e.target.closest('.lua-roll')||e.buttons&&!pressed)return;
   for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])dot(e,q);wakeUp();
   const t=e.timeStamp;if(last&&t>last.t){const v=Math.hypot(e.clientX-last.x,e.clientY-last.y)/(t-last.t);if(v>.03&&t-last.t<140)window.chalk?.move(pressed?v*1.25:v*.7)}last={x:e.clientX,y:e.clientY,t}});
 }
 if(lua.hidden&&!location.hash.startsWith('#project-'))addEventListener('load',()=>window.afterOpening());
})();
