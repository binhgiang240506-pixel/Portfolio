/* Sewing an áo together: it starts as the chalk outline from the opening table. Every project box holds one of the
   five buttons (Nhân, Nghĩa, Lễ, Trí, Tín), and each button stands for one thing the project shows about its author.
   The reader slips it through its loop and the silk climbs one fifth higher; with all five in place the áo turns into
   a thank-you card with the reader's name on it, and a short piece of music plays. */
(()=>{
 const KEY='ao-ngu-than',say=(vi,en)=>lang==='vi'?vi:en;
 const silks=[['son','#a3212f','Đỏ son','Vermilion'],['ngoc','#1f7060','Xanh ngọc','Jade'],['nghe','#c0831d','Vàng nghệ','Turmeric'],['cham','#2f4688','Xanh chàm','Indigo'],['tim','#74407f','Tím Huế','Huế purple']];
 // every visit starts with bare chalk, so nothing is kept once the page is left (older visits did keep it)
 let state={opened:[],silk:'son'};try{localStorage.removeItem(KEY)}catch{}
 // the five groups are read from the story section, so the two can never disagree
 const groups=[...document.querySelectorAll('#ngu-khuy li')].map(li=>({li,name:li.querySelector('h3'),ids:[...li.querySelectorAll('[data-id]')].map(b=>b.dataset.id)}));
 // loose: found in a box that has just been opened, not yet slipped through its loop
 let loose=[];const fastened=g=>!loose.includes(g)&&g.ids.some(id=>state.opened.includes(id)),count=()=>groups.filter(fastened).length;
 // the cut of an áo ngũ thân: no waist, opening like a bell to the hem, two front panels joined by a seam
 const spots=[[0,92],[-45,188],[-122,284],[-130,414],[-140,540]];
 const body='M-46 88L-92 112C-190 190-290 320-392 452L-344 494C-262 408-192 338-128 286C-132 340-132 390-136 440C-146 600-186 830-222 1000Q0 1040 222 1000C186 830 146 600 136 440C132 390 132 340 128 286C192 338 262 408 344 494L392 452C290 320 190 190 92 112L46 88C20 108-20 108-46 88Z';
 const collar='M-40 62C-34 22 34 22 40 62L46 88C20 108-20 108-46 88Z';
 const drawAo=big=>`<svg class="ao" viewBox="-410 20 820 1020" aria-hidden="true">${big?`<g class="ao-uom"><path d="${body}"/><path d="${collar}"/></g>`:''}<g class="ao-silk"><path d="${body}"/><path d="${collar}"/>${big?'<path class="ao-fold" d="M-70 520C-86 680-100 850-116 1012M76 520C90 680 106 850 122 1010M-250 330C-226 306-196 280-166 244M250 330C226 306 196 280 166 244"/><path class="ao-song" d="M0 112V1018"/>':''}</g><g class="ao-chalk"><path d="${body}"/><path d="${collar}"/><path d="M0 103C-4 165-72 216-128 286"/></g>${big?spots.map(([x,y],i)=>`<g class="ao-khuy" data-khuy="${i}"><circle cx="${x}" cy="${y}" r="21"/><image href="assets/craft/khuy-${i%2?'ngoc':'do'}.svg" x="${x-28}" y="${y-28}" width="56" height="56"/></g>`).join(''):''}</svg>`;

 const chip=document.createElement('button');chip.className='ao-chip';chip.type='button';chip.setAttribute('popovertarget','ao-panel');chip.innerHTML=drawAo(false)+'<em></em><span></span>';
 const dock=document.createElement('div');dock.className='ao-dock';if(window.soundButton)dock.append(soundButton());dock.append(chip);
 const panel=document.createElement('section');panel.id='ao-panel';panel.setAttribute('popover','');panel.setAttribute('aria-labelledby','ao-title');
 const khuy=document.createElement('button');khuy.type='button';khuy.className='ao-loose';khuy.innerHTML='<i class="track"><img class="loop" src="assets/craft/khuyet-vang.svg" alt=""><img class="knot" alt=""></i><span></span>';
 const seat=()=>room.querySelector('#khuy-hop');let current=null,guest='';
 const note=document.createElement('p');note.className='ao-note';note.setAttribute('role','status');
 const invite=document.createElement('section');invite.className='ao-invite';invite.setAttribute('aria-labelledby','ao-invite-title');
 const room=document.querySelector('#case'),lua=document.querySelector('#lua');
 // in the top bar on a wide screen, by the thumb on a narrow one, and inside a project while one is open
 const wide=matchMedia('(min-width:1001px)'),place=()=>{const host=room.open?room:document.body;if(panel.parentElement!==host)host.append(panel,note);
  const home=!wide.matches?host:room.open?room.querySelector('.dialog-top'):document.querySelector('.head-actions');
  if(dock.parentElement===home)return;if(home===host)home.append(dock);else home.insertBefore(dock,room.open?home.querySelector('.case-project-controls'):home.firstChild)};document.body.append(invite);place();wide.addEventListener('change',place);

 const paint=()=>{const n=count(),silk=silks.find(s=>s[0]===state.silk)||silks[0];
  for(const el of [chip,panel,invite]){el.style.setProperty('--silk',silk[1]);el.style.setProperty('--left',100-n*20+'%');el.classList.toggle('is-done',n===5)}
  chip.querySelector('span').textContent=`${n}/5`;chip.querySelector('em').textContent=say('May áo','Sew');chip.setAttribute('aria-label',say(`Tấm áo đang may, đã cài ${n} trên 5 khuy`,`The áo in progress, ${n} of 5 buttons fastened`));
  panel.querySelectorAll('.ao-khuy').forEach((k,i)=>k.classList.toggle('is-on',fastened(groups[i])));
  groups.forEach(g=>g.li.classList.toggle('is-fastened',fastened(g)));
  document.querySelectorAll('.hop-card').forEach(c=>c.classList.toggle('is-opened',state.opened.includes(c.dataset.id||c.dataset.related)));
 };
 window.renderAo=()=>{const n=count(),done=n===5,
   silkRow=`<div class="ao-silks" role="group" aria-label="${say('Chọn màu lụa','Choose the silk')}"><span>${say('Chọn màu lụa','Choose the silk')}: <b>${say(...(silks.find(s=>s[0]===state.silk)||silks[0]).slice(2))}</b></span>${silks.map(s=>`<button type="button" data-silk="${s[0]}" style="--c:${s[1]}" aria-label="${say(s[2],s[3])}" title="${say(s[2],s[3])}" aria-pressed="${s[0]===state.silk}"></button>`).join('')}</div>`,named=id=>portfolio.find(p=>p.id===id).name;
  const why=(g,id)=>g.li.querySelector(`[data-id="${id}"] .khuy-why`).dataset[lang],btn=(attr,text,cls='')=>`<button type="button" ${attr}${cls?` class="${cls}"`:''}>${text}</button>`;
  const again=btn('',say('May lại từ đầu','Start again'),'ao-again');
  const close=`<button type="button" class="ao-close" popovertarget="ao-panel" popovertargetaction="hide" aria-label="${say('Đóng','Close')}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>`;
  panel.innerHTML=done?`${close}<div class="ao-figure"><canvas class="thiep" role="img" aria-label="${say('Thiệp cảm ơn có hình tấm áo','Thank-you card with the áo')}"></canvas></div><div class="ao-words">
   <h2 id="ao-title">${say('Áo đã thành','The áo is done')}</h2>
   <p>${say('Tấm áo này do bạn may, nên thiệp cũng mang tên bạn. Viết tên vào rồi lưu về làm kỷ niệm.','You sewed this áo, so the card carries your name. Write it in and keep the card.')}</p>
   <label class="ao-ten"><span>${say('Tên bạn','Your name')}</span><input type="text" maxlength="40" autocomplete="off" enterkeyhint="done"></label>
   <div class="ao-end">${btn('data-save',say('Lưu thiệp','Save the card'),'cta')}${btn('data-music','','ao-link')}<a href="#contact" data-go>${say('Liên hệ với Giang','Contact Giang')}</a></div>
   <p class="ao-five">${say('Chạm vào từng chiếc khuy trên thiệp để gảy đàn tranh.','Touch the buttons on the card to pluck a đàn tranh.')}</p>
   <h3>${say('Năm điều bạn vừa thấy ở tôi','Five things you have just seen in my work')}</h3>
   <ul class="ao-list">${groups.map((g,i)=>{const id=g.ids.find(id=>state.opened.includes(id));return `<li class="is-on"><img src="assets/craft/khuy-${i%2?'ngoc':'do'}.svg" alt=""><b>${g.name.dataset[lang]}</b><p>${why(g,id)}</p>${btn(`data-open="${id}"`,named(id))}</li>`}).join('')}</ul>
   ${silkRow}<div class="ao-end">${again}</div></div>`
  :`${close}<div class="ao-figure">${drawAo(true)}</div><div class="ao-words">
   <h2 id="ao-title">${say('Cùng may áo ngũ thân','Sew an áo ngũ thân with me')}</h2>
   <p>${n?say(`Áo đã có ${n} khuy, còn ${5-n} khuy nữa là thành. Khi ấy bạn có một tấm thiệp viết tên mình đem về.`,`${n} of 5 buttons are in. When the áo is done, you get a card with your name on it.`):say('Áo cài năm khuy, mỗi khuy là một điều tôi giữ khi làm nghề. Xem một dự án là có một khuy. Đủ năm khuy, áo thành và bạn có một tấm thiệp viết tên mình đem về.','It closes with five buttons, each for something I hold to in my work. One project gives one button. With all five the áo is done, and you get a card with your name on it.')}</p>
   ${n?'':silkRow}
   <ul class="ao-list">${groups.map((g,i)=>{const on=fastened(g),id=on?g.ids.find(id=>state.opened.includes(id)):g.ids.find(id=>!state.opened.includes(id))||g.ids[0];return `<li class="${on?'is-on':''}"><img src="assets/craft/khuy-${i%2?'ngoc':'do'}.svg" alt=""><b>${g.name.dataset[lang]}</b><p>${why(g,id)}</p>${on?`<span>${say('Đã cài','Fastened')}</span>`:loose.includes(g)?btn('data-fasten',say('Cài khuy này','Fasten it')):btn(`data-open="${id}"`,`${say('Mở','Open')} ${named(id)}`)}</li>`}).join('')}</ul>
   ${n?silkRow:`<div class="ao-end"><a class="cta" href="#work" data-boxes>${say('Xem các hộp','See the boxes')}</a></div>`}</div>`;
  if(done){const field=panel.querySelector('input');field.value=guest;field.addEventListener('input',()=>{guest=field.value;card()});card()}
  invite.innerHTML=`${drawAo(true)}<div><h2 id="ao-invite-title">${say('Mời cùng may áo ngũ thân','Come sew an áo ngũ thân')}</h2><p>${say('Xem mỗi dự án, bạn có một chiếc khuy. Đủ năm khuy là áo thành, kèm một tấm thiệp viết tên bạn.','Every project you open gives you one button. Five buttons finish the áo, and a card with your name comes with it.')}</p></div><div class="ao-chon"><button type="button" class="cta" data-start>${say('Chọn màu lụa','Choose the silk')}</button><button type="button">${say('Để sau','Later')}</button></div>`;
  seatKhuy();if(!room.querySelector('iframe')&&![...document.querySelectorAll('video')].some(v=>!v.paused&&!v.muted))window.restMusic?.('film',false);
  paint();musicLabel()};
 const card=()=>{const cv=panel.querySelector('canvas');if(cv)window.drawThiep?.(cv,{name:guest.trim(),silk:(silks.find(s=>s[0]===state.silk)||silks[0])[1],shape:{body,collar,spots},words:{to:n=>n?say('Gửi ','For ')+n:say('Gửi người bạn quý','For a dear guest'),
  poem:[say('Cảm ơn người đã chung tay','Thank you for lending a hand'),say('Năm khuy cài đủ, áo này nên duyên','five buttons fastened, and the áo is whole')],role:say('Sinh viên Marketing, ISB Honours College, UEH','Marketing student, ISB Honours College, UEH')}})};
 // The place for the button is in the page itself, right after the story of the project: what this project shows,
 // how far the áo has come, and once it is fastened, which box holds the next one
 function seatKhuy(){const s=seat();if(!s||!current)return;const g=groups.find(g=>g.ids.includes(current)),n=count(),named=id=>portfolio.find(p=>p.id===id).name,ten=g.name.dataset[lang],have=loose.includes(g),next=groups.find(q=>!fastened(q)&&!loose.includes(q)),id=next&&(next.ids.find(i=>!state.opened.includes(i))||next.ids[0]),line=g.li.querySelector(`[data-id="${current}"] .khuy-why`).dataset[lang];
  const left=5-n;s.innerHTML=drawAo(true)+`<div class="khuy-loi">${have?`<h3>${say(`Bạn vừa có khuy ${ten}`,`You have found ${ten}`)}</h3><p class="khuy-nghia">${line}</p><p>${n===4?say('Đây là chiếc khuy cuối cùng. Cài vào là áo thành, và bạn có một tấm thiệp viết tên mình.','This is the last button. Fasten it, and the áo and a card with your name are yours.'):say(`Cài vào là áo được ${n+1} trên 5 khuy. Đủ năm khuy, bạn có một tấm thiệp viết tên mình đem về.`,`Fasten it and the áo has ${n+1} of its 5 buttons. With all five, you get a card with your name on it.`)}</p>`
   :left?`<h3>${say(`Khuy ${ten} đã cài`,`${ten} is fastened`)}</h3><p class="khuy-nghia">${line}</p><p>${next?say(`Áo còn thiếu ${left} khuy. Khuy ${next.name.dataset[lang]} nằm trong hộp ${named(id)}.`,`${left} more to go. ${next.name.dataset[lang]} is in the ${named(id)} box.`):''}</p>${next?`<button type="button" class="cta" data-related="${id}">${say('Mở hộp','Open')} ${named(id)}</button>`:''}`
   :`<h3>${say('Áo đã thành','The áo is done')}</h3><p>${say('Năm khuy đã cài đủ, tấm thiệp viết tên bạn đang chờ.','All five buttons are in, and your card is waiting.')}</p><button type="button" class="cta" popovertarget="ao-panel">${say('Xem thiệp','See the card')}</button>`}</div>`;
  if(have){khuy.classList.remove('is-through');khuy.style.setProperty('--pull','0px');khuy.querySelector('.knot').src=`assets/craft/khuy-${groups.indexOf(g)%2?'ngoc':'do'}.svg`;khuy.querySelector('span').textContent=say('Cài khuy vào áo','Fasten the button');s.querySelector('.khuy-loi').append(khuy)}
  s.style.setProperty('--silk',(silks.find(q=>q[0]===state.silk)||silks[0])[1]);s.style.setProperty('--left',100-n*20+'%');s.classList.toggle('is-done',!left);
  s.querySelectorAll('.ao-khuy').forEach((k,i)=>{k.classList.toggle('is-on',fastened(groups[i]));k.classList.toggle('is-next',have&&groups[i]===g)})}
 panel.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
  if(b.dataset.music!==undefined){if(music)music();else{window.setSound?.(true);play()}}
  else if(b.dataset.save!==undefined)window.saveThiep(panel.querySelector('canvas'),say('Tấm áo ngũ thân','My áo ngũ thân'));
  else if(b.dataset.boxes!==undefined)panel.hidePopover();
  else if(b.dataset.fasten!==undefined)fasten();
  else if(b.dataset.open){panel.hidePopover();openCase(b.dataset.open,room.open?null:chip,true,true)}
  else if(b.dataset.silk){state.silk=b.dataset.silk;panel.querySelectorAll('[data-silk]').forEach(s=>s.setAttribute('aria-pressed',s===b));panel.querySelector('.ao-silks b').textContent=b.title;window.playSound?.('khuy',{note:silks.findIndex(s=>s[0]===state.silk)});paint();card();seatKhuy()}
  else if('go' in b.dataset){panel.hidePopover();if(room.open){e.preventDefault();$('#close').click();for(const ms of [500,1100])setTimeout(()=>document.querySelector('#contact').scrollIntoView({behavior:'instant'}),ms)}}
  else if(b.matches('.ao-again')){music?.();state.opened=[];loose=[];state.seen=false;renderAo();panel.querySelector('[data-open]').focus()}
 });

 // Nobody has to fasten by hand: a button left loose is fastened when the reader leaves the project.
 let timer=0,music=null;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tell=(text,ms)=>{note.textContent=text;note.classList.add('is-on');clearTimeout(timer);timer=setTimeout(()=>note.classList.remove('is-on'),ms)};
 const names=list=>list.map(g=>g.name.dataset[lang]).join(', ');
 const fasten=()=>{const now=loose;if(!now.length)return;loose=[];const here=room.open&&khuy.isConnected;khuy.classList.add('is-through');const left=5-count();
  setTimeout(()=>{const held=document.activeElement===khuy;renderAo();if(held)seat()?.querySelector('button')?.focus({preventScroll:true})},here&&!calm?620:0);
  chip.classList.remove('is-sewing','is-waiting');void chip.offsetWidth;chip.classList.add('is-sewing');
  window.playSound?.('khuy',left?{note:4-left}:{all:true});
  if(!left)setTimeout(finale,1600);else if(!here)setTimeout(()=>tell(say(`Áo có thêm khuy ${names(now)}, còn ${left} khuy nữa là thành`,`${names(now)} is on the áo, ${left} more to finish it`),4600),calm?0:700)};
 let from=null,drawn=false;const TRACK=58;
 khuy.addEventListener('pointerdown',e=>{from=e.clientX;drawn=false;khuy.setPointerCapture(e.pointerId)});
 khuy.addEventListener('pointermove',e=>{if(from===null)return;const d=Math.max(0,Math.min(TRACK,e.clientX-from));if(d>5)drawn=true;khuy.style.setProperty('--pull',d+'px')});
 for(const type of ['pointerup','pointercancel'])khuy.addEventListener(type,e=>{if(from===null)return;const d=e.clientX-from;from=null;if(drawn){if(type==='pointerup'&&d>TRACK*.55)fasten();else khuy.style.setProperty('--pull','0px')}});
 khuy.addEventListener('click',()=>{if(!drawn)fasten();drawn=false});

 // All five: the áo speaks up by itself, says thank you and plays. It sits beside the page, which stays free to scroll.
 const musicLabel=()=>{const b=panel.querySelector('[data-music]');if(b)b.textContent=music?say('Dừng khúc nhạc','Stop the piece'):say('Nghe khúc nhạc mừng','Play the piece');panel.classList.toggle('is-playing',!!music)};
 const play=()=>{if(music||!window.soundOn?.())return;let over=false;window.restMusic?.('ao',true);const free=()=>{if(music===quit){music=null;window.restMusic?.('ao',false);musicLabel()}},stop=window.playSound('nhac',{ended:()=>{over=true;free()}});function quit(){if(!over)stop(.25);free()}music=quit;musicLabel()};
 const finale=()=>{if(count()<5)return;state.seen=true;note.classList.remove('is-on');place();renderAo();if(!panel.matches(':popover-open'))panel.showPopover?.();panel.scrollTop=0;panel.classList.remove('is-born');void panel.offsetWidth;panel.classList.add('is-born');
  if(!calm){const rain=document.createElement('div');rain.className='hoa-mung';rain.setAttribute('aria-hidden','true');rain.innerHTML=Array.from({length:18},(_,i)=>`<i style="--x:${(i*53+7)%100}%;--d:${3.4+(i*7)%5*.5}s;--w:${(i*31)%14/10}s;--s:${.7+(i*31%7)/10};--r:${(i*83)%360}deg"><b></b></i>`).join('');panel.append(rain);setTimeout(()=>rain.remove(),7600)}play()};
 document.addEventListener('play',()=>music?.(),true);
 panel.addEventListener('pointerdown',e=>{if(!e.target.matches('.thiep'))return;const i=window.thiepKhuy(e.target,e,spots);if(i>=0)window.playSound?.('khuy',{note:4-i})});

 window.sewButton=(id,boxed)=>{leave();note.classList.remove('is-on');music?.();place();current=id;loose=[];if(!state.opened.includes(id)){const g=groups.find(g=>g.ids.includes(id));if(g&&!fastened(g))loose.push(g);state.opened.push(id)}
  renderAo();chip.classList.toggle('is-waiting',loose.length>0)};
 panel.addEventListener('toggle',e=>{if(e.newState==='open'){note.classList.remove('is-on');if(count()===5){state.seen=true}}});
 // back among the boxes: a button still in hand is fastened now, so nothing is ever lost
 window.showSewn=()=>{current=null;window.restMusic?.('film',false);note.classList.remove('is-on');place();setTimeout(()=>{if(room.open)return;if(loose.length)fasten();else if(count()===5&&!state.seen)finale()},650)};

 // A first-time reader is told what the little áo is for, once
 function leave(){if(!invite.classList.contains('is-on'))return;invite.classList.remove('is-on');chip.classList.remove('is-calling');state.met=true}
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
