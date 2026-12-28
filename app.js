// A link can ask for a language, ?lang=en from the English CV
const askedLang=new URLSearchParams(location.search).get('lang');
let lang=(askedLang==='en'||askedLang==='vi'?askedLang:localStorage.getItem('portfolio-lang'))==='en'?'en':'vi',filter='all',active=null,opener=null,slideIndex=1;
const $=s=>document.querySelector(s), caseDialog=$('#case'),imageDialog=$('#image-dialog');
const tr={
en:{all:'All work',brand:'Brand & IMC',digital:'Digital experience',research:'Research & analytics',creative:'Creative',innovation:'Innovation',case:'Project',problem:'The challenge',researchTitle:'Research & insight',idea:'Strategic idea',output:'Deliverables',view:'Explore project',deck:'Original presentation',deckDesc:'Swipe or use the controls to explore the slides of the submitted presentation',selected:'Selected deliverables',full:'View full presentation',expand:'Full screen',slide:'Slide',previous:'Previous',next:'Next',video:'Watch the original video',videoHint:'If the linked video cannot play here, open it on its original platform',watch:'Play video',platform:'Open original video',kind:{course:'Coursework',abroad:'Community project in Germany',contest:'Competition entry'},role:'My part',skill:'Skills:',skills:'Skills used',proto:'See the prototype run',code:'Prototype source code (GitHub)',individual:'Individual academic project',team:'Academic / competition project',return:'All projects',nextProject:'Next project',prevProject:'Previous project',summary:'Project overview',show:'Go to slide'},
 vi:{all:'Tất cả',case:'Dự án',problem:'Nỗi trăn trở',view:'Mở hộp',deck:'Trọn bộ bài trình bày',deckDesc:'Vuốt hoặc bấm nút để lần xem các trang của bài gốc',selected:'Những trang đáng xem',full:'Xem trọn bài',expand:'Xem lớn',slide:'Trang',previous:'Trước',next:'Sau',watch:'Xem phim',platform:'Mở phim gốc',kind:{course:'Dự án môn học',abroad:'Dự án cộng đồng tại Đức',contest:'Dự án dự thi'},role:'Phần tôi làm',skill:'Kỹ năng:',skills:'Kỹ năng áp dụng',proto:'Xem prototype chạy thật',code:'Mã nguồn của prototype (GitHub)',return:'Tất cả dự án',nextProject:'Dự án sau',prevProject:'Dự án trước',show:'Đến trang'}
};
const t=()=>tr[lang];
const deckSrc=(p,i)=>`assets/decks/${p.id}/${String(i).padStart(2,'0')}.webp`;
// The strongest proof comes first: a film people watched, work abroad, posts people passed on, a working prototype
const order=['comfort','cpro','batan','guardian','puppet','loreal','yobae','omo','cgv','nivea','morning','hotel'];
const portfolio=order.map(id=>projects.find(p=>p.id===id));
const icon={prev:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>',next:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>',play:'<svg class="ic ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13l10-6.5z"/></svg>'};
const caseQuestions={
 batan:{en:'What makes someone send a joke to a friend?',vi:'Lo một mình thì nặng, san cho ai mới nhẹ?'},
 cpro:{en:'Going far takes good company. How do you choose it well?',vi:'Đường xa cần có bạn, chọn bạn đường sao cho đúng?'},
 puppet:{en:'How can a thousand-year-old art become a weekend plan for young people?',vi:'Rối nước của làng mình, sao người làng lại vắng?'},
 guardian:{en:'How can one store serve both the shopper who wants advice and the one who wants space?',vi:'Một cửa hàng, làm sao chiều được cả người muốn hỏi lẫn người muốn yên?'},
 morning:{en:'Can a busy morning become a new occasion for Mộc Châu?',vi:'Sáng nào cũng tất tả, làm sao có được bữa ăn tử tế?'},
 comfort:{en:'Can the scent of fresh laundry bring back the people and memories we love?',vi:'Mùi hương nào khiến ta đang đi bỗng đứng lại vì nhớ?'},
 omo:{en:'What if a small load of laundry became the last move of an active day?',vi:'Mười giờ đêm, áo còn đẫm mồ hôi, giặt luôn hay để đến mai?'},
 loreal:{en:'Why should one perfume have to fit every mood?',vi:'Lòng người sáng nắng chiều mưa, sao mùi hương cứ mãi một bề?'},
 yobae:{en:'How can a creator grow without depending on the next viral controversy?',vi:'Phiên chợ nào rồi cũng vãn, lấy gì mà giữ khách quen?'},
 hotel:{en:'Why should a wedding end when the formal reception finishes?',vi:'Tiệc vừa tan, lòng còn vui, về sao đành?'},
 nivea:{en:'What happens when a global brand takes its own idea of beauty for everyone’s?',vi:'Mỗi nơi đẹp một cách, sao lại bắt phải giống mình?'},
 cgv:{en:'What really brings Gen Z back to the cinema?',vi:'Phố có bao nhiêu rạp, sao chân cứ quen một lối?'}
};
const keyMessage=p=>`<p class="hand luc-bat scene-poem${keyMessages[p.id][lang].every(l=>l.length<=32)?" is-short":""}">${keyMessages[p.id][lang].map(l=>`<span>${l}</span>`).join('')}</p>`;
const poem=(p,cls='')=>`<p class="hand luc-bat ${cls}"><span>${poems[p.id][lang][0]}</span><span>${poems[p.id][lang][1]}</span></p>`;
const mediaAsset=p=>p.photo?p.photo:p.id==='comfort'?(p.poster||'assets/comfort-thumbnail.webp'):deckSrc(p,p.cover);
const hasNativeVideo=p=>p.id==='yobae'||p.id==='comfort';
const isVideoCase=p=>p.id==='yobae'||p.id==='comfort';
const mediaFor=p=>p.id==='yobae'?'assets/yobae-intro.mp4':'assets/comfort-tvc.mp4';
function imageForCase(p){return isVideoCase(p)||p.photo?mediaAsset(p):deckSrc(p,p.feature)}
function videoLabel(p){return p.id==='yobae'?(lang==='vi'?'Phim mở đầu bài trình bày':'Original presentation intro'):(lang==='vi'?'Phim quảng cáo Hương xưa, tình mãi':'Original TVC')}
// One tray in the row of jewellery boxes laid along the silk
const skillLine=p=>{const [a,b]=skills[p.id][lang];return `<em class="hop-skill"><span>${t().skill}</span> <i>${a}</i> <i>${/^[A-ZĐ][a-zà-ỹ]/.test(b)&&!/^Marketing/.test(b)?b[0].toLowerCase()+b.slice(1):b}</i></em>`};
const skillTags=p=>`<div class="skill-tags"><b>${t().skills}</b><ul>${skills[p.id][lang].map(s=>`<li>${s}</li>`).join('')}</ul></div>`;
const boxCard=(p,attr)=>`<button class="hop-card" ${attr}="${p.id}" style="--accent:${p.tone}" aria-label="${t().view} ${p.name}: ${p[lang].title}. ${t().skills}: ${skills[p.id][lang].join(', ')}"><span class="hop-tray"><img loading="lazy" src="${mediaAsset(p)}" alt="">${isVideoCase(p)?'<span class="hop-play">'+icon.play+'</span>':''}<span class="hop-tua" aria-hidden="true"></span></span><span class="hop-label"><b>${p.name}</b><span>${p[lang].title}</span>${skillLine(p)}</span></button>`;
const credit=c=>`<a href="${c.url}" target="_blank" rel="noopener">${lang==='vi'?'Ảnh':'Photo'}: ${c.by}</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>`;
const ribbonBoard=(list,attr)=>`<div class="ribbon-board">${list.map(p=>boxCard(p,attr)).join('')}</div>`;
function projectScene(p,i){return `<article class="silk-scene" data-scene="${p.id}" style="--accent:${p.tone}">
 <div class="scene-copy"><p class="scene-chapter">${p.name}</p><h3${p.id==='comfort'?' class="in-script"':''}>${p[lang].title}</h3>${keyMessage(p)}<p class="scene-intro">${p[lang].intro}</p>${skillTags(p)}<button class="scene-open cta" data-id="${p.id}">${lang==='vi'?'Mở hộp':'Open the box'}</button></div>
 <button class="scene-art" data-id="${p.id}" aria-label="${t().view} ${p.name}"><div class="scene-photo"><img loading="lazy" src="${mediaAsset(p)}" alt="${p.name}">${isVideoCase(p)?'<span class="scene-play" aria-hidden="true">'+icon.play+'</span>':''}</div></button>
 </article>`}
// A phone opens its own mail app; a computer often has none, so there the button writes the letter in Gmail
if(matchMedia('(hover:none) and (pointer:coarse)').matches)document.querySelectorAll('[data-mail]').forEach(a=>{a.href='mailto:'+a.dataset.mail;a.removeAttribute('target')});
function render(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);
 $('#lang').innerHTML=lang==='en'?'EN <span>/</span> VI':'VI <span>/</span> EN';
 $('#projects').innerHTML=`<div class="silk-scene silk-overview" data-scene="all"><div class="do-nghe" aria-hidden="true">${['theu-nhanh.webp','theu-buom.webp','theu-vang.webp','theu-hong.webp','theu-nga.webp',...innerWidth>900?[]:['thuoc.svg','chi.svg','keo.svg','dong-xu.svg']].map(f=>`<img class="${f.split('.')[0]}" loading="lazy" src="assets/craft/${f}" alt="">`).join('')}</div>${ribbonBoard(portfolio,'data-id')}</div>`+portfolio.map(projectScene).join('');
 $('#silk-navigation').innerHTML=`<button class="silk-nav-button" data-scene-index="0">${lang==='vi'?'Tất cả':'All'}</button>`+portfolio.map((p,i)=>`<button class="silk-nav-button" data-scene-index="${i+1}">${p.name}</button>`).join('');
 if(active&&caseDialog.open)renderCase(active,false);
 window.syncSilkGallery?.();window.renderAo?.();window.syncSound?.();
}
function renderCase(p,reset=true){
 if(reset)slideIndex=1;
 const d=p[lang],x=t();
 $('#case-label').textContent=p.name;$('#previous-project').setAttribute('aria-label',x.prevProject);$('#next-project').setAttribute('aria-label',x.nextProject);
 const video=p.id==='guardian'&&p.video?`<section class="case-video" id="prototype"><div class="video-copy"><h3>${lang==='vi'?'Prototype Guardian, xem chạy thật':'The Guardian prototype, running'}</h3><p>${lang==='vi'?'Đề xuất nối cửa hàng với trang mạng, nên nhóm làm luôn một bản bấm thử được: trợ lý tư vấn theo loại da, xem hàng còn ở từng chi nhánh, đặt trên mạng rồi đến lấy, nhắc mua lại khi sắp hết. Dữ liệu tồn kho và thanh toán là mô phỏng':'The proposal joins the stores to the website, so there is a working model of that part: advice by skin type, stock in every branch, click and collect, and reminders before a product runs out. Stock and payment data are simulated'}</p><button class="cta" id="play-video">${x.watch}</button> <a class="cta outline" target="_blank" rel="noopener" href="https://github.com/phandat13/guardian-web">${x.code}</a> <a class="cta outline" target="_blank" rel="noopener" href="${p.video.url}">${x.platform}</a></div><div class="video-poster" id="video-poster"><img src="${deckSrc(p,p.video.page)}" alt="${p.name} video source slide" loading="lazy"><button class="play-icon" id="play-poster" aria-label="${x.watch}">${icon.play}</button></div></section>`:'';
 const primary=hasNativeVideo(p)?`<div class="case-primary-media"><video controls playsinline preload="metadata" poster="${mediaAsset(p)}" src="${mediaFor(p)}" aria-label="${videoLabel(p)}"></video><p>${videoLabel(p)}</p></div>`:places[p.id]?`<figure class="case-primary-media"><img class="case-cover-image" src="${imageForCase(p)}" alt="${p.name}"><figcaption>${lang==='vi'?'Hình minh họa ghép trên ảnh chụp':'Illustration drawn over a photograph'}. ${credit(places[p.id].cover)}</figcaption></figure>`:`<img class="case-cover-image" src="${imageForCase(p)}" alt="${p.name} featured original presentation slide">`;
 const narrative=[[lang==='vi'?'Tìm hiểu':'Discover',d.research],[lang==='vi'?'Định hướng':'Shape the idea',d.idea],[lang==='vi'?'Thành hình':'Bring it to life',d.output]];
 const related=portfolio.filter(q=>q.id!==p.id),msg=messages[p.id],said=msg?.[lang],shown=storySlides[p.id];
 const message=said?`<section class="case-message${msg.face==='script'?' in-script':''}" aria-label="Big idea, key message"><h3>${said.line}</h3><div class="case-message-parts">${said.parts.map(m=>`<p><b>${m[0]}</b>${m[1]}</p>`).join('')}</div></section>`:'';
 $('#case-body').innerHTML=`<div class="case-theme" style="--accent:${p.tone};--mat:url('assets/craft/nen-${p.id}.webp')">
 <section class="case-hero"><div class="case-hero-bg"></div><div class="case-head"><div><p class="kicker">${d.tag||p.tag}</p><p class="case-name">${p.name}</p><h2 class="case-h${p.id==='comfort'?' in-script':''}" id="case-title">${d.title}</h2><p class="case-intro">${d.intro}</p>${roles[p.id]?`<p class="case-role"><b>${x.role}</b>${roles[p.id][lang]}</p>`:''}${x.kind[kinds[p.id]]?`<p class="case-kind">${x.kind[kinds[p.id]]}</p>`:''}${skillTags(p)}<div class="case-actions"><a class="cta" href="#deck" id="jump-deck">${x.full}</a>${p.id==='guardian'?`<a class="cta outline" href="#prototype" id="jump-prototype">${x.proto}</a>`:''}${(p.links||[]).map(l=>`<a class="cta outline" target="_blank" rel="noopener" href="${l.url}">${l[lang]}</a>`).join('')}</div></div>${primary}</div></section>
 ${message}
 <div class="case-content">
 <section class="case-summary story-summary"><div class="story-question"><p class="kicker">${x.problem}</p><h3>${caseQuestions[p.id][lang]}</h3><p>${d.problem}</p>${poem(p)}</div><div class="story-thread">${narrative.map((entry,i)=>`<article class="story-stage"><div class="story-stage-text"><div class="story-knot" aria-hidden="true"></div><h4>${entry[0]}</h4>${i===1&&said?`<p class="stage-message${msg.face==='script'?' in-script':''}">${said.line}</p>`:''}<p>${entry[1]}</p></div><button class="story-art" data-slide-target="${shown[i]}" aria-label="${x.show} ${shown[i]}"><img loading="lazy" src="${deckSrc(p,shown[i])}" alt="${p.name} ${x.slide} ${shown[i]}"></button></article>`).join('')}</div></section>
 <section id="khuy-hop" class="khuy-hop" aria-live="polite"></section>
 ${video}
 ${places[p.id]?`<section class="case-places"><h3>${places[p.id][lang].title}</h3><div class="places-grid">${places[p.id].photos.map(f=>`<figure><img loading="lazy" src="${f.src}" alt="${f[lang]}"><figcaption>${f[lang]}<small>${credit(f)}</small></figcaption></figure>`).join('')}</div></section>`:''}
  <section class="selected-output"><h3>${x.selected}</h3><div class="selected-grid">${p.highlight.map(n=>`<button class="output-item" data-slide-target="${n}" aria-label="${x.show} ${n}"><img loading="lazy" src="${deckSrc(p,n)}" alt="${p.name} ${x.slide} ${n}"></button>`).join('')}</div></section>
 <section id="deck" class="deck"><div class="deck-header"><div><h3>${x.deck}</h3><p>${x.deckDesc}</p></div><button class="cta outline" id="expand">${x.expand}</button></div>
 <div class="slide-stage" id="slide-stage"><button class="slide-arrow prev" id="slide-prev" aria-label="${x.previous}">${icon.prev}</button><img id="slide-current" src="${deckSrc(p,slideIndex)}" alt="${p.name} ${x.slide} ${slideIndex}">${p.id==='yobae'?'<video id="slide-video" controls playsinline preload="metadata" poster="assets/decks/yobae/02.webp" src="assets/yobae-intro.mp4" aria-label="Yo Bae original video" hidden></video>':''}<button class="slide-arrow next" id="slide-next" aria-label="${x.next}">${icon.next}</button></div>
 <div class="slide-controls"><button id="prev-small">${x.previous}</button><span id="slide-count" aria-live="polite"></span><button id="next-small">${x.next}</button></div>
 <div class="thumb-rail" id="thumb-rail" aria-label="${x.deck}">${Array.from({length:p.count},(_,i)=>`<button data-thumb="${i+1}" aria-label="${x.show} ${i+1}"><img loading="lazy" src="${deckSrc(p,i+1)}" alt=""><span>${i+1}</span></button>`).join('')}</div></section>
 <div class="project-bottom"><button id="prev-bottom" class="cta outline">${x.prevProject}</button><button id="next-bottom" class="cta">${x.nextProject}</button></div>
 <section class="related-work"><h3>${lang==='vi'?'Mở thêm hộp khác':'Open another box'}</h3>${ribbonBoard(related,'data-related')}</section>
 </div></div>`;
 $('#jump-deck').onclick=e=>{e.preventDefault();$('#deck').scrollIntoView({behavior:'smooth',block:'start'})};
 const toProto=$('#jump-prototype');if(toProto)toProto.onclick=e=>{e.preventDefault();$('#prototype').scrollIntoView({behavior:'smooth',block:'center'})};
 const b=$('#play-video'),q=$('#play-poster');if(b)b.onclick=()=>showVideo(p);if(q)q.onclick=()=>showVideo(p);
 $('#slide-prev').onclick=$('#prev-small').onclick=()=>navigateSlide(-1);
 $('#slide-next').onclick=$('#next-small').onclick=()=>navigateSlide(1);
 $('#expand').onclick=$('#slide-current').onclick=()=>openSlideZoom();
 $('#prev-bottom').onclick=()=>navigateProject(-1);$('#next-bottom').onclick=()=>navigateProject(1);
 let touchX=null,touchY=null;$('#slide-stage').addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});
 $('#slide-stage').addEventListener('touchend',e=>{if(touchX!==null){let dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))navigateSlide(dx<0?1:-1)}touchX=null},{passive:true});
 setSlide(slideIndex,false);
}
function showVideo(p){
 if(!p.video)return;
 const frame=document.createElement('iframe');frame.title=p.name+' video';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.loading='lazy';
 if(!p.video.embed)return;frame.src=p.video.embed;
 $('#video-poster').replaceChildren(frame);window.restMusic?.('film',true);
}
function setSlide(i,scroll=true){
 if(!active)return;
 slideIndex=Math.max(1,Math.min(active.count,i));const el=$('#slide-current');if(!el)return;
 const vid=$('#slide-video');if(vid){const isIntro=slideIndex===1;vid.hidden=!isIntro;el.hidden=isIntro;if(!isIntro)vid.pause()}el.src=deckSrc(active,slideIndex);el.alt=`${active.name} ${t().slide} ${slideIndex}`;
 $('#slide-count').textContent=`${t().slide} ${slideIndex} / ${active.count}`;
 for(const s of ['#slide-prev','#prev-small'])$(s).disabled=slideIndex===1;
 for(const s of ['#slide-next','#next-small'])$(s).disabled=slideIndex===active.count;
 document.querySelectorAll('[data-thumb]').forEach(b=>b.setAttribute('aria-current',Number(b.dataset.thumb)===slideIndex?'true':'false'));
 if(scroll){const thumb=$(`[data-thumb="${slideIndex}"]`),rail=$('#thumb-rail');if(thumb)rail.scrollTo({left:thumb.offsetLeft-rail.clientWidth/2+thumb.clientWidth/2,behavior:'smooth'})}
 if(imageDialog.open)setZoom();
}
function navigateSlide(n){setSlide(slideIndex+n);if(active?.id==='yobae'&&slideIndex===1&&imageDialog.open){imageDialog.close();$('#slide-video')?.scrollIntoView({block:'center'})}}
function openSlideZoom(){if(active?.id==='yobae'&&slideIndex===1){const v=$('#slide-video');if(v?.requestFullscreen)v.requestFullscreen().catch(()=>{});else v?.scrollIntoView();return}setZoom();imageDialog.showModal()}
function setZoom(){const img=$('#zoom-img');img.src=deckSrc(active,slideIndex);img.alt=`${active.name} ${t().slide} ${slideIndex}`;$('#zoom-count').textContent=`${slideIndex} / ${active.count}`;$('#zoom-prev').disabled=slideIndex===1;$('#zoom-next').disabled=slideIndex===active.count}
function openCase(id,button,update=true,boxed=false){let p=portfolio.find(x=>x.id===id);if(!p)return;if(button)opener=button;active=p;renderCase(p);$('#case-body').classList.remove('case-unfold');void $('#case-body').offsetWidth;if(!boxed)$('#case-body').classList.add('case-unfold');caseDialog.setAttribute('aria-labelledby','case-title');if(!caseDialog.open)caseDialog.showModal();caseDialog.scrollTop=0;document.body.style.overflow='hidden';if(update)history.replaceState(null,'','#project-'+id);window.sewButton?.(id,boxed);if(boxed)window.openHop?.({cover:mediaAsset(p),target:()=>$('#case-body .case-cover-image, #case-body .case-primary-media video')})}
function navigateProject(n){if(!active)return;const idx=portfolio.findIndex(p=>p.id===active.id);openCase(portfolio[(idx+n+portfolio.length)%portfolio.length].id,null)}
for(const el of [$('#projects'),$('#ngu-khuy')])el.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)openCase(b.dataset.id,b,true,true)});
document.querySelectorAll('[data-hop]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openCase(a.dataset.hop,null,true,true)}));
$('#lang').onclick=()=>{lang=lang==='en'?'vi':'en';localStorage.setItem('portfolio-lang',lang);if(location.search)history.replaceState(null,'',location.pathname+location.hash);render()};
let toAll=false;$('#close').onclick=()=>{toAll=true;caseDialog.close()};$('#previous-project').onclick=()=>navigateProject(-1);$('#next-project').onclick=()=>navigateProject(1);
caseDialog.addEventListener('close',()=>{const id=active?.id,story=!toAll&&opener?.closest('#ngu-khuy');toAll=false;active=null;$('#case-body').replaceChildren();document.body.style.overflow='';if(location.hash.startsWith('#project-'))history.replaceState(null,'',location.pathname+location.search);if(story)opener.focus({preventScroll:true});else{window.showAllProjects?.();$(`#projects .silk-overview [data-id="${id}"]`)?.focus({preventScroll:true})}opener=null;window.showSewn?.()});
$('#case-body').addEventListener('click',e=>{const related=e.target.closest('[data-related]');if(related){openCase(related.dataset.related,null,true,true);return}const b=e.target.closest('[data-thumb],[data-slide-target]');if(!b)return;setSlide(Number(b.dataset.thumb||b.dataset.slideTarget));if(b.dataset.slideTarget)openSlideZoom()});
$('#close-image').onclick=()=>imageDialog.close();$('#zoom-prev').onclick=()=>navigateSlide(-1);$('#zoom-next').onclick=()=>navigateSlide(1);
document.addEventListener('keydown',e=>{if(!active||!caseDialog.open||['INPUT','TEXTAREA','SELECT','VIDEO'].includes(e.target.tagName))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();navigateSlide(e.key==='ArrowLeft'?-1:1)}});
// only moves a layer: reading the page height on every scroll would make the browser lay everything out again
let pageRun=0;const pageHeight=()=>{pageRun=document.documentElement.scrollHeight-innerHeight;scrollProgress()};
function scrollProgress(){$('#progress').style.transform=`scaleX(${pageRun>0?Math.min(1,scrollY/pageRun):0})`}
new ResizeObserver(pageHeight).observe(document.body);
window.addEventListener('scroll',scrollProgress,{passive:true});window.addEventListener('resize',pageHeight);
const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(matchMedia('(pointer:fine)').matches)document.querySelectorAll('.light-surface,.material').forEach(s=>{
 // one small layer that only ever moves, so the browser never has to repaint the section behind it
 const spot=document.createElement('i');spot.className='light-spot';spot.setAttribute('aria-hidden','true');s.append(spot);
 s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();spot.style.transform=`translate3d(${e.clientX-r.left}px,${e.clientY-r.top}px,0)`;spot.style.opacity=1});
 s.addEventListener('pointerleave',()=>{spot.style.opacity=0})});
render();scrollProgress();if(location.hash.startsWith('#project-'))openCase(location.hash.slice(9),null,false);
$('#replay').onclick=()=>{window.scrollTo({top:0,behavior:'instant'});window.showOpening?.()};
// The signature is written from left to right the first time it comes into view
{const sign=$('.contact-sign');if(sign&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sign.classList.add('is-hidden');const see=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;see.disconnect();sign.classList.replace('is-hidden','is-signed')},{threshold:.4});see.observe(sign.parentElement)}}
