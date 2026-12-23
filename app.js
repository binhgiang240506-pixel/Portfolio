let lang=localStorage.getItem('portfolio-lang')==='vi'?'vi':'en',filter='all',active=null,opener=null,slideIndex=1;
const $=s=>document.querySelector(s), caseDialog=$('#case'),imageDialog=$('#image-dialog');
const tr={
en:{all:'All work',brand:'Brand & IMC',digital:'Digital experience',research:'Research & analytics',creative:'Creative',innovation:'Innovation',case:'Project',problem:'The challenge',researchTitle:'Research & insight',idea:'Strategic idea',output:'Deliverables',view:'Explore project',deck:'Original presentation',deckDesc:'Swipe or use the controls to explore every slide from the submitted presentation',selected:'Selected deliverables',full:'View full presentation',expand:'Full screen',slide:'Slide',previous:'Previous',next:'Next',video:'Watch the original video',videoHint:'If the linked video cannot play here, open it on its original platform',watch:'Play video',platform:'Open original video',credit:'Academic or competition work unless otherwise stated. Plans and concepts are proposals, not claimed commercial outcomes. Team credits are preserved in the original slides',code:'Explore Guardian prototype',individual:'Individual academic project',team:'Academic / competition project',return:'Back to projects',nextProject:'Next project',prevProject:'Previous project',summary:'Project overview',show:'Go to slide'},
 vi:{all:'Tất cả',case:'Dự án',problem:'Điều trăn trở',view:'Mở hộp',deck:'Trọn bộ bài trình bày',deckDesc:'Vuốt hoặc bấm nút để lần xem từng trang của bài gốc',selected:'Những trang đáng xem',full:'Xem trọn bài',expand:'Xem lớn',slide:'Trang',previous:'Trước',next:'Sau',watch:'Xem phim',platform:'Mở phim gốc',credit:'Đây là bài học hoặc bài dự thi, trừ khi ghi khác. Các kế hoạch và ý tưởng là đề xuất, chưa phải kết quả kinh doanh thật. Tên thành viên nhóm được giữ nguyên trong bài gốc',code:'Bấm thử trang Guardian mẫu',return:'Về dải lụa',nextProject:'Dự án sau',prevProject:'Dự án trước',show:'Đến trang'}
};
const t=()=>tr[lang];
const deckSrc=(p,i)=>`assets/decks/${p.id}/${String(i).padStart(2,'0')}.webp`;
const order=['puppet','yobae','cgv','nivea','morning','omo','loreal','comfort','guardian','hotel'];
const portfolio=order.map(id=>projects.find(p=>p.id===id));
const icon={prev:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>',next:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>',play:'<svg class="ic ic-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13l10-6.5z"/></svg>'};
const caseQuestions={
 puppet:{en:'How can a thousand-year-old art become a weekend plan for young people?',vi:'Làm sao để nghề rối ngàn năm thành chỗ hẹn cuối tuần của người trẻ?'},
 guardian:{en:'What if buying skincare felt as reassuring online as in a store?',vi:'Mua mỹ phẩm từ xa, làm sao vẫn yên lòng như có người chỉ dẫn bên cạnh?'},
 morning:{en:'Can a busy morning become a new occasion for Mộc Châu?',vi:'Sớm mai vội vã, Mộc Châu có thể góp gì cho bữa ăn đầu ngày?'},
 comfort:{en:'Can the scent of fresh laundry bring back the people and memories we love?',vi:'Một mùi hương quen có đưa ta về được với người mình thương?'},
 omo:{en:'What if a small load of laundry became the last move of an active day?',vi:'Nếu mẻ giặt nhỏ trở thành nếp quen khép lại một ngày thì sao?'},
 loreal:{en:'Why should one perfume have to fit every mood?',vi:'Lòng người đổi từng lúc, sao mùi hương phải đứng yên?'},
 yobae:{en:'How can a creator grow without depending on the next viral controversy?',vi:'Làm sao để người xem ở lại khi chuyện ồn ào đã qua?'},
 hotel:{en:'Why should a wedding end when the formal reception finishes?',vi:'Sao ngày cưới phải khép lại khi tiệc chính vừa tan?'},
 nivea:{en:'Who gets to define beauty for a global brand?',vi:'Ai có quyền nói với cả thế giới thế nào là đẹp?'},
 cgv:{en:'What really brings Gen Z back to the cinema?',vi:'Điều gì thật sự khiến người trẻ quay lại rạp phim?'}
};
const comfortDrive='https://drive.google.com/file/d/1WatJD0641uy4I_mofpZbV7ATXer5mva0';
const comfortThumbnailPDF='https://drive.google.com/file/d/1wjpXnaJwSycIRUb7EExJvXcMg4c3SIiS/view';
const mediaAsset=p=>p.id==='yobae'?'assets/yobae-poster.jpg':p.id==='comfort'?(p.poster||'assets/comfort-thumbnail.webp'):deckSrc(p,p.cover);
const hasNativeVideo=p=>p.id==='yobae'||p.id==='comfort';
const isVideoCase=p=>p.id==='yobae'||p.id==='comfort';
const mediaFor=p=>p.id==='yobae'?'assets/yobae-intro.mp4':'assets/comfort-tvc.mp4';
function imageForCase(p){return isVideoCase(p)?mediaAsset(p):deckSrc(p,p.feature)}
function videoLabel(p){return p.id==='yobae'?(lang==='vi'?'Phim mở đầu bài trình bày':'Original presentation intro'):(lang==='vi'?'Phim quảng cáo Hương xưa, tình mãi':'Original TVC')}
const projectHooks={
 puppet:{vi:'Người trẻ Hà Nội tự hào về múa rối nước, vậy vì sao họ chỉ xem một lần?',en:'Young Hanoians are proud of water puppetry, so why do they only see it once?'},
 yobae:{vi:'Người xem quay lại vì chuyện ồn ào, hay vì tài kể chuyện?',en:'Do viewers return for controversy or a creator’s storytelling?'},
 cgv:{vi:'Phim hay chưa chắc đã đủ, vậy lấy gì giữ chân người trẻ?',en:'What brings Gen Z back when a great movie is not enough?'},
 nivea:{vi:'Một thương hiệu có thể thay cả thế giới định nghĩa cái đẹp?',en:'Can one global brand define beauty for every culture?'},
 morning:{vi:'Buổi sớm vội vã cũng cần một bữa ăn cho tử tế',en:'Turn rushed mornings into a new opportunity for a dairy brand'},
 omo:{vi:'Tìm một nếp nhỏ để việc giặt giũ nhẹ nhàng hơn',en:'Find a small ritual that changes how people do laundry'},
 loreal:{vi:'Mùi hương có thể đổi theo lòng người mang nó không?',en:'Can fragrance change with the wearer’s mood?'},
 comfort:{vi:'Khi mùi hương gọi ký ức về, ta kể câu chuyện gì?',en:'What story can a brand tell when a scent awakens a memory?'},
 guardian:{vi:'Mang sự tận tình ở cửa hàng đến với người mua từ xa',en:'Bring the reassurance of in-store advice to digital shopping'},
 hotel:{vi:'Tiệc đã tan mà lòng còn vui, sao không ngồi lại thêm một chút?',en:'When a wedding reception ends, could the experience just be beginning?'}
};
// One tray in the row of jewellery boxes laid along the silk
const boxCard=(p,attr)=>`<button class="hop-card" ${attr}="${p.id}" style="--accent:${p.tone}" aria-label="${t().view} ${p.name}: ${p[lang].title}"><span class="hop-tray"><img loading="lazy" src="${mediaAsset(p)}" alt="">${isVideoCase(p)?'<span class="hop-play">'+icon.play+'</span>':''}<span class="hop-tua" aria-hidden="true"></span></span><span class="hop-label"><b>${p.name}</b><span>${p[lang].title}</span></span></button>`;
const ribbonBoard=(list,attr)=>`<div class="ribbon-board">${list.map(p=>boxCard(p,attr)).join('')}</div>`;
function projectScene(p,i){return `<article class="silk-scene" data-scene="${p.id}" style="--accent:${p.tone}">
 <div class="scene-copy"><p class="scene-chapter${messages[p.id]?.face==='script'?' in-script':''}">${p[lang].title}</p><h3>${p.name}</h3><p class="scene-hook">${projectHooks[p.id][lang]}</p><p class="scene-intro">${p[lang].intro}</p><button class="scene-open cta" data-id="${p.id}">${lang==='vi'?'Mở hộp':'Open the box'}</button></div>
 <button class="scene-art" data-id="${p.id}" aria-label="${t().view} ${p.name}"><div class="scene-photo"><img loading="lazy" src="${mediaAsset(p)}" alt="${p.name}">${isVideoCase(p)?'<span class="scene-play" aria-hidden="true">'+icon.play+'</span>':''}</div></button>
 </article>`}
function render(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);
 $('#lang').innerHTML=lang==='en'?'EN <span>/</span> VI':'VI <span>/</span> EN';
 $('#projects').innerHTML=`<div class="silk-scene silk-overview" data-scene="all">${ribbonBoard(portfolio,'data-id')}</div>`+portfolio.map(projectScene).join('');
 $('#silk-navigation').innerHTML=`<button class="silk-nav-button" data-scene-index="0">${lang==='vi'?'Tất cả':'All'}</button>`+portfolio.map((p,i)=>`<button class="silk-nav-button" data-scene-index="${i+1}">${p.name}</button>`).join('');
 if(active&&caseDialog.open)renderCase(active,false);
 window.syncSilkGallery?.();
}
function renderCase(p,reset=true){
 if(reset)slideIndex=1;
 const d=p[lang],x=t();
 $('#case-label').textContent=p.name;$('#previous-project').setAttribute('aria-label',x.prevProject);$('#next-project').setAttribute('aria-label',x.nextProject);
 const video=p.id==='guardian'&&p.video?`<section class="case-video"><div class="video-copy"><h3>${lang==='vi'?'Trang mẫu khi dùng thật':'The prototype in action'}</h3><p>${lang==='vi'?'Phim giới thiệu trang mạng và ứng dụng Guardian':'Guardian web and app redesign demonstration'}</p><button class="cta" id="play-video">${x.watch}</button> <a class="cta outline" target="_blank" rel="noopener" href="${p.video.url}">${x.platform}</a></div><div class="video-poster" id="video-poster"><img src="${deckSrc(p,p.video.page)}" alt="${p.name} video source slide" loading="lazy"><button class="play-icon" id="play-poster" aria-label="${x.watch}">${icon.play}</button></div></section>`:'';
 const primary=hasNativeVideo(p)?`<div class="case-primary-media"><video controls playsinline preload="metadata" poster="${mediaAsset(p)}" src="${mediaFor(p)}" aria-label="${videoLabel(p)}"></video><p>${videoLabel(p)}</p></div>`:p.id==='comfort'?`<div class="case-primary-media"><div class="comfort-screen" id="video-poster"><img src="${mediaAsset(p)}" alt="Comfort TVC"><button class="play-icon" id="play-poster" aria-label="${x.watch}">${icon.play}</button></div><div class="media-links"><button class="cta" id="play-video">${lang==='vi'?'Mở phim gốc':'Open original TVC'}</button><a class="cta outline" target="_blank" rel="noopener" href="${comfortDrive}/view">Google Drive</a><a class="cta outline" target="_blank" rel="noopener" href="${p.video.url}">Facebook</a><a href="${comfortThumbnailPDF}" target="_blank" rel="noopener">${lang==='vi'?'Thumbnail gốc (PDF)':'Original thumbnail (PDF)'}</a></div><p class="video-hint">${lang==='vi'?'Bản MOV trên Drive hiện chưa phát được. Có thể thử mở video qua Facebook.':'The original MOV is currently unavailable in the Drive player. Try the Facebook version.'}</p></div>`:`<img class="case-cover-image" src="${imageForCase(p)}" alt="${p.name} featured original presentation slide">`;
 const narrative=[[lang==='vi'?'Tìm hiểu':'Discover',d.research],[lang==='vi'?'Định hướng':'Shape the idea',d.idea],[lang==='vi'?'Thành hình':'Bring it to life',d.output]];
 const related=portfolio.filter(q=>q.id!==p.id),msg=messages[p.id],said=msg?.[lang],shown=storySlides[p.id];
 const message=said?`<section class="case-message${msg.face==='script'?' in-script':''}" aria-label="Big idea, key message"><h3>${said.line}</h3><div class="case-message-parts">${said.parts.map(m=>`<p><b>${m[0]}</b>${m[1]}</p>`).join('')}</div></section>`:'';
 $('#case-body').innerHTML=`<div class="case-theme" style="--accent:${p.tone};--cover:url('${mediaAsset(p)}')">
 <section class="case-hero"><div class="case-hero-bg"></div><div class="case-head"><div><p class="kicker">${d.tag||p.tag}</p><h2 class="case-h" id="case-title">${p.name}</h2><p class="case-idea">${d.title}</p><p class="case-intro">${d.intro}</p><a class="cta" href="#deck" id="jump-deck">${x.full}</a></div>${primary}</div></section>
 ${message}
 <div class="case-content">
 <section class="case-summary story-summary"><div class="story-question"><p class="kicker">${x.problem}</p><h3>${caseQuestions[p.id][lang]}</h3><p>${d.problem}</p></div><div class="story-thread">${narrative.map((entry,i)=>`<article class="story-stage"><div class="story-stage-text"><div class="story-knot" aria-hidden="true"></div><h4>${entry[0]}</h4>${i===1&&said?`<p class="stage-message${msg.face==='script'?' in-script':''}">${said.line}</p>`:''}<p>${entry[1]}</p></div><button class="story-art" data-slide-target="${shown[i]}" aria-label="${x.show} ${shown[i]}"><img loading="lazy" src="${deckSrc(p,shown[i])}" alt="${p.name} ${x.slide} ${shown[i]}"></button></article>`).join('')}</div><p class="case-disclaimer">${x.credit}</p></section>
 ${video}
 ${p.id==='guardian'?'<a class="cta case-link" href="https://github.com/phandat13/guardian-web" target="_blank" rel="noopener">'+x.code+'</a>':''}
 <section class="selected-output"><h3>${x.selected}</h3><div class="selected-grid">${p.highlight.map(n=>`<button class="output-item" data-slide-target="${n}" aria-label="${x.show} ${n}"><img loading="lazy" src="${deckSrc(p,n)}" alt="${p.name} ${x.slide} ${n}"></button>`).join('')}</div></section>
 <section id="deck" class="deck"><div class="deck-header"><div><h3>${x.deck}</h3><p>${x.deckDesc}</p></div><button class="cta outline" id="expand">${x.expand}</button></div>
 <div class="slide-stage" id="slide-stage"><button class="slide-arrow prev" id="slide-prev" aria-label="${x.previous}">${icon.prev}</button><img id="slide-current" src="${deckSrc(p,slideIndex)}" alt="${p.name} ${x.slide} ${slideIndex}">${p.id==='yobae'?'<video id="slide-video" controls playsinline preload="metadata" poster="assets/yobae-poster.jpg" src="assets/yobae-intro.mp4" aria-label="Yo Bae original video" hidden></video>':''}<button class="slide-arrow next" id="slide-next" aria-label="${x.next}">${icon.next}</button></div>
 <div class="slide-controls"><button id="prev-small">${x.previous}</button><span id="slide-count" aria-live="polite"></span><button id="next-small">${x.next}</button></div>
 <div class="thumb-rail" id="thumb-rail" aria-label="${x.deck}">${Array.from({length:p.count},(_,i)=>`<button data-thumb="${i+1}" aria-label="${x.show} ${i+1}"><img loading="lazy" src="${deckSrc(p,i+1)}" alt=""><span>${i+1}</span></button>`).join('')}</div></section>
 <div class="project-bottom"><button id="prev-bottom" class="cta outline">${x.prevProject}</button><button id="next-bottom" class="cta">${x.nextProject}</button></div>
 <section class="related-work"><h3>${lang==='vi'?'Dệt tiếp câu chuyện':'Follow another thread'}</h3>${ribbonBoard(related,'data-related')}</section>
 </div></div>`;
 $('#jump-deck').onclick=e=>{e.preventDefault();$('#deck').scrollIntoView({behavior:'smooth',block:'start'})};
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
 if(p.id==='comfort'){frame.src=comfortDrive+'/preview'}else if(p.video.embed){frame.src=p.video.embed}else return;
 $('#video-poster').replaceChildren(frame);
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
function openCase(id,button,update=true,boxed=false){let p=portfolio.find(x=>x.id===id);if(!p)return;if(button)opener=button;active=p;renderCase(p);$('#case-body').classList.remove('case-unfold');void $('#case-body').offsetWidth;if(!boxed)$('#case-body').classList.add('case-unfold');caseDialog.setAttribute('aria-labelledby','case-title');if(!caseDialog.open)caseDialog.showModal();caseDialog.scrollTop=0;document.body.style.overflow='hidden';if(update)history.replaceState(null,'','#project-'+id);if(boxed)window.openHop?.({cover:mediaAsset(p),target:()=>$('#case-body .case-cover-image, #case-body .case-primary-media video')})}
function navigateProject(n){if(!active)return;const idx=portfolio.findIndex(p=>p.id===active.id);openCase(portfolio[(idx+n+portfolio.length)%portfolio.length].id,null)}
for(const el of [$('#projects'),$('#ngu-khuy')])el.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)openCase(b.dataset.id,b,true,true)});
$('#lang').onclick=()=>{lang=lang==='en'?'vi':'en';localStorage.setItem('portfolio-lang',lang);render()};
$('#close').onclick=()=>caseDialog.close();$('#previous-project').onclick=()=>navigateProject(-1);$('#next-project').onclick=()=>navigateProject(1);
caseDialog.addEventListener('close',()=>{active=null;$('#case-body').replaceChildren();document.body.style.overflow='';if(location.hash.startsWith('#project-'))history.replaceState(null,'','#work');opener?.focus()});
$('#case-body').addEventListener('click',e=>{const related=e.target.closest('[data-related]');if(related){openCase(related.dataset.related,null,true,true);return}const b=e.target.closest('[data-thumb],[data-slide-target]');if(!b)return;setSlide(Number(b.dataset.thumb||b.dataset.slideTarget));if(b.dataset.slideTarget)openSlideZoom()});
$('#close-image').onclick=()=>imageDialog.close();$('#zoom-prev').onclick=()=>navigateSlide(-1);$('#zoom-next').onclick=()=>navigateSlide(1);
document.addEventListener('keydown',e=>{if(!active||!caseDialog.open||['INPUT','TEXTAREA','SELECT','VIDEO'].includes(e.target.tagName))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();navigateSlide(e.key==='ArrowLeft'?-1:1)}});
function scrollProgress(){let h=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=(h>0?scrollY/h*100:0)+'%'}
window.addEventListener('scroll',scrollProgress,{passive:true});window.addEventListener('resize',scrollProgress);
const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(matchMedia('(pointer:fine)').matches)document.querySelectorAll('.light-surface,.material').forEach(s=>{
 s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();s.style.setProperty('--lx',(e.clientX-r.left)+'px');s.style.setProperty('--ly',(e.clientY-r.top)+'px')});
 s.addEventListener('pointerleave',()=>{s.style.removeProperty('--lx');s.style.removeProperty('--ly')})});
render();scrollProgress();if(location.hash.startsWith('#project-'))openCase(location.hash.slice(9),null,false);
const curtain=$('#curtain');let introTimer,closeTimer;
function openCurtains(){clearTimeout(introTimer);if(curtain.hidden||curtain.classList.contains('open'))return;curtain.classList.add('open');closeTimer=setTimeout(()=>{curtain.hidden=true},1480)}
function startCurtains(){clearTimeout(introTimer);clearTimeout(closeTimer);if(motion){curtain.hidden=true;return}curtain.hidden=false;curtain.classList.remove('open');introTimer=setTimeout(openCurtains,600)}
$('#skip-intro').onclick=openCurtains;$('#replay').onclick=()=>{window.scrollTo({top:0,behavior:'instant'});startCurtains()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!curtain.hidden)openCurtains()});
if(location.hash.startsWith('#project-')||motion)curtain.hidden=true;else startCurtains();
