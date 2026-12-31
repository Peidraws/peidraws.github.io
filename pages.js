const $=s=>document.querySelector(s);let language='en',paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const copy={en:['Meet Pei','Leisure','Gallery','Back to room','Pause motion','Resume motion'],zh:['認識 Pei','休閒時光','畫廊','返回房間','暫停動畫','播放動畫'],ja:['Peiについて','くつろぎ','ギャラリー','部屋に戻る','動きを止める','動きを再開']};
function motion(){document.body.classList.toggle('paused',matchMedia('(prefers-reduced-motion: reduce)').matches)}motion();
function applyLanguage(value){
 language=Object.hasOwn(copy,value)?value:'en';document.documentElement.lang=language==='zh'?'zh-Hant':language;
 document.title=t('Pei’s Little Art House');
 localize(document.querySelector('header'));localize(document.querySelector('main'));localize(document.querySelector('footer'));
 document.querySelectorAll('[data-open]').forEach(b=>b.textContent=copy[language][['welcome','leisure','gallery'].indexOf(b.dataset.open)]);
 $('#close').textContent='✕ '+copy[language][3];$('#close').setAttribute('aria-label',copy[language][3]);motion();
 document.dispatchEvent(new Event('pei-language-change'));
}
try{language=localStorage.getItem('pei-language')||'en'}catch{}
$('#language').value=Object.hasOwn(copy,language)?language:'en';applyLanguage($('#language').value);
$('#language').onchange=e=>{applyLanguage(e.target.value);try{localStorage.setItem('pei-language',language)}catch{}};
const ids=[26,16,22,24,6,29,18,12,33,35,37,9];
const panel=$('#panel'),content=$('#content');
function openSection(section){if(section==='leisure'){openDiaryScene();return}panel.dataset.section=section;content.innerHTML='';
if(section==='welcome')content.innerHTML=`<div class="page-heading"><small>THE ARTIST BEHIND THE LITTLE ROOM</small><h2>Meet Pei</h2><p>Small moments. Gentle colours.<br>A world worth looking at a little longer.</p></div><div class="about-layout"><div><section><small>HELLO, COME ON IN</small><h3>A little about Pei</h3><p>A space for Pei’s illustrations, stories and the little things that make everyday life feel special.</p><p class="editor-note">Artist biography to be added with Pei.</p></section><section><small>A WORLD IN COLOUR</small><h3>Where inspiration begins</h3><p>Soft colours, botanical details and quiet everyday moments shape this studio’s visual direction.</p><p class="editor-note">Pei’s own inspiration story will appear here.</p></section><section><small>LET’S MAKE SOMETHING</small><h3>Services & collaborations</h3><div class="service-chips"><span>Illustration</span><span>Stationery</span><span>Creative collaborations</span></div><p class="editor-note">Service offerings and availability to be confirmed.</p></section><section class="contact-card"><h3>Say hello</h3><p>For enquiries, commissions or a friendly wave, send Pei a DM on Instagram or Threads.</p><a class="link" href="https://www.instagram.com/pei_draws/" target="_blank" rel="noopener">Instagram · @pei_draws ↗</a><a class="link" href="https://www.threads.com/@pei_draws" target="_blank" rel="noopener">Threads · @pei_draws ↗</a></section></div></div><div class="page-rabbit" role="img" aria-label="Pei’s front-facing rabbit companion, right paw resting on its stomach, left paw occasionally waving hello"><svg class="welcome-rabbit-art" viewBox="230 0 830 1199" aria-hidden="true"><defs><filter id="rabbit-flex" filterUnits="userSpaceOnUse" x="0" y="0" width="1312" height="1199" color-interpolation-filters="sRGB"><feImage id="rabbit-motion-map" x="0" y="0" width="1312" height="1199" preserveAspectRatio="none" result="motion"/><feDisplacementMap in="SourceGraphic" in2="motion" scale="384" xChannelSelector="R" yChannelSelector="G"/></filter></defs><image class="rabbit-continuous-art" href="assets/rabbit-welcome-resting.png" width="1312" height="1199"/></svg></div>`;
else if(section==='leisure'){content.innerHTML=`<div class="table-top"><button id="coffee">＋ Add coffee</button><div id="coffee-cup" hidden aria-label="A warm cup of coffee">☕<span>A little warmth for your thoughts.</span></div><div class="page-heading"><small>TAKE A SEAT, STAY A WHILE</small><h2>The little diary</h2><p>Leave a thought, a wish, or a small moment of joy.</p></div><div class="open-diary"><div class="diary-left"><small>NOTES FROM A QUIET AFTERNOON</small><h3>Dear little diary…</h3><p>What made you smile today?<br>What are you wishing for?</p><img src="assets/work-24.jpg" alt="An illustration from Pei’s portfolio"><p class="handwritten">There is room for your story here.</p></div><div class="diary-right"><label for="visitor-name">Your name <span>(optional)</span></label><input id="visitor-name" maxlength="60" placeholder="A friend of the studio"><label for="visitor-note">Your comment or wish</label><textarea id="visitor-note" maxlength="3000" placeholder="Today, I’m wishing for…"></textarea><div id="sticker-page" aria-label="Your diary stickers"></div><p id="save-state" role="status"></p></div></div><div class="sticker-tray"><h3>A little finishing touch</h3><p>Sample decorations — Pei’s original sticker collection is coming here.</p><div id="sticker-options"></div><small>Tap a decoration to add it. Tap one in your diary to remove it.</small></div><p class="privacy-note">Your writing and decorations stay in this browser. They are not sent to Pei or shared with other visitors.</p></div>`;
let saved={};try{saved=JSON.parse(localStorage.getItem('pei-diary-v10')||'{}')}catch{}
const name=$('#visitor-name'),note=$('#visitor-note'),area=$('#sticker-page');name.value=typeof saved.name==='string'?saved.name:'';note.value=typeof saved.note==='string'?saved.note:'';let stickers=Array.isArray(saved.stickers)?saved.stickers.filter(s=>['🌸','🍃','⭐','💛','☕','🦋'].includes(s)).slice(0,12):[];
function save(){try{localStorage.setItem('pei-diary-v10',JSON.stringify({name:name.value,note:note.value,stickers}));$('#save-state').textContent='Saved in this browser'}catch{$('#save-state').textContent='Browser storage unavailable. Copy your note before leaving.'}}
function draw(){area.replaceChildren();stickers.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s;b.setAttribute('aria-label','Remove decoration '+(i+1));b.onclick=()=>{stickers.splice(i,1);draw();save()};area.append(b)})}draw();name.oninput=save;note.oninput=save;
['🌸','🍃','⭐','💛','☕','🦋'].forEach(s=>{const b=document.createElement('button');b.textContent=s;b.setAttribute('aria-label','Add '+s+' decoration');b.onclick=()=>{if(stickers.length<12){stickers.push(s);draw();save()}else $('#save-state').textContent='Your page has 12 decorations. Remove one to add another.'};$('#sticker-options').append(b)});
$('#coffee').onclick=()=>{$('#coffee-cup').hidden=false;$('#coffee').textContent='☕ Coffee is ready';$('#coffee').disabled=true};
}else{content.innerHTML=`<div class="page-heading"><small>THE PEI DRAWS COLLECTION</small><h2>A gallery of little wonders</h2><p>Artwork to pause with, wander through, and return to.</p></div><div class="featured"><button class="feature-image" data-art="26"><img src="assets/work-26.jpg" alt="Featured artwork by Pei"></button><div><small>IN THE SPOTLIGHT</small><h3>Featured artwork</h3><p>A closer look at one piece from Pei’s portfolio.</p><button data-art="26">Explore the artwork ↗</button><p class="editor-note">Artwork title and story to be added.</p></div></div><div class="collection-heading"><h3>From the collection</h3><span>12 pieces · Select a piece to look closer</span></div><div class="portfolio-grid">${ids.map((id,i)=>`<button data-art="${id}"><img loading="lazy" src="assets/work-${id}.jpg" alt="${t('Pei portfolio piece {n}',{n:i+1})}"><span>${t('Portfolio {n}',{n:String(i+1).padStart(2,'0')})} <b>↗</b></span></button>`).join('')}</div><div id="art-detail" hidden><button id="art-back">← Back to collection</button><img id="art-full" alt="Selected artwork by Pei"></div>`;
content.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{$('#art-full').src=`assets/work-${b.dataset.art}.jpg`;$('#art-detail').hidden=false;$('#art-back').focus()});$('#art-back').onclick=()=>{$('#art-detail').hidden=true};}
if(!panel.open)panel.showModal();panel.scrollTop=0;setupReview(section);localize(content);}
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{b.classList.add('opening');setTimeout(()=>{b.classList.remove('opening');openSection(b.dataset.open)},140)});$('#close').onclick=()=>panel.close();

function setupReview(section){
 if(section==='welcome'){
 const nav=document.createElement('nav');nav.className='profile-nav';
 content.querySelectorAll('.about-layout section').forEach((s,i)=>{s.id='profile-'+i;const b=document.createElement('button');b.textContent=['About','Inspiration','Services','Contact'][i];b.onclick=()=>s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});nav.append(b)});
 content.prepend(nav);animateWelcomeRabbit();
 }
 if(section==='gallery'){
 const wrap=document.createElement('div');wrap.className='collection-scroll';const grid=content.querySelector('.portfolio-grid'),heading=content.querySelector('.collection-heading');heading.before(wrap);wrap.append(heading,grid);
 }
 if(section==='leisure'){
 const book=content.querySelector('.open-diary'),layer=document.createElement('div');layer.className='free-stickers';book.append(layer);
 const old=content.querySelector('#sticker-page');old.hidden=true;
 let placed=[];try{placed=JSON.parse(localStorage.getItem('pei-sticker-positions-v11')||'[]')}catch{}
 if(!Array.isArray(placed))placed=[];
 placed=placed.filter(s=>s&&['🌸','🍃','⭐','💛','☕','🦋'].includes(s.icon)&&Number.isFinite(s.x)&&Number.isFinite(s.y)).slice(0,30);
 function persist(){try{localStorage.setItem('pei-sticker-positions-v11',JSON.stringify(placed));$('#save-state').textContent='Saved in this browser'}catch{$('#save-state').textContent='Storage unavailable; decorations last for this visit.'}}
 function position(s,x,y){const r=book.getBoundingClientRect();s.x=Math.max(4,Math.min(96,(x-r.left)/r.width*100));s.y=Math.max(4,Math.min(96,(y-r.top)/r.height*100))}
 function draw(){layer.replaceChildren();placed.forEach(s=>{const b=document.createElement('button');b.className='placed-sticker';b.textContent=s.icon;b.style.left=s.x+'%';b.style.top=s.y+'%';b.setAttribute('aria-label','Move '+s.icon+' sticker with arrow keys; Delete to remove');b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId)};b.onpointermove=e=>{if(b.hasPointerCapture(e.pointerId)){position(s,e.clientX,e.clientY);b.style.left=s.x+'%';b.style.top=s.y+'%'}};b.onpointerup=e=>{if(b.hasPointerCapture(e.pointerId))b.releasePointerCapture(e.pointerId);persist()};b.onkeydown=e=>{if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();placed.splice(placed.indexOf(s),1);draw();persist();return}const d={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];if(d){e.preventDefault();s.x=Math.max(4,Math.min(96,s.x+d[0]));s.y=Math.max(4,Math.min(96,s.y+d[1]));b.style.left=s.x+'%';b.style.top=s.y+'%';persist()}};layer.append(b)})}
 content.querySelectorAll('#sticker-options button').forEach(b=>{b.onclick=()=>{if(placed.length>=30)return;placed.push({icon:b.textContent,x:65,y:65});draw();persist()};b.onpointerdown=e=>{b.setPointerCapture(e.pointerId)};b.onpointerup=e=>{const r=book.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&placed.length<30){const s={icon:b.textContent,x:50,y:50};position(s,e.clientX,e.clientY);placed.push(s);draw();persist()}}});
 content.querySelector('.sticker-tray small').textContent='Drag from the tray onto either page, or tap to add. Move placed stickers by dragging or using arrow keys. Delete key removes a selected sticker.';draw();
 }
}

// A continuous displacement field bends the complete artwork. No cut edges or
// separately rotated parts: displacement falls smoothly to zero at each joint.
function animateWelcomeRabbit(){
 const art=content.querySelector('.rabbit-continuous-art'),map=content.querySelector('#rabbit-motion-map');
 if(!art||!map)return;
 // Mobile WebKit can flicker when an SVG feImage is replaced with a new
 // data URL every frame. Use a pre-rendered transparent looping image
 // instead; retain the original resting artwork until the loop decodes.
 if(matchMedia('(max-width: 650px), (pointer: coarse)').matches){
  const svg=art.closest('svg'),motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
  if(!svg||motionQuery.matches)return;
  const img=new Image();img.className='welcome-rabbit-art';img.alt='';img.setAttribute('aria-hidden','true');img.decoding='async';
  img.onload=()=>{if(svg.isConnected&&panel.open&&!motionQuery.matches)svg.replaceWith(img)};
  const onMotionChange=()=>{if(motionQuery.matches&&img.isConnected)img.replaceWith(svg);else if(!motionQuery.matches&&svg.isConnected&&img.complete&&img.naturalWidth&&panel.open)svg.replaceWith(img)};
  if(motionQuery.addEventListener){motionQuery.addEventListener('change',onMotionChange);panel.addEventListener('close',()=>motionQuery.removeEventListener('change',onMotionChange),{once:true})}
  img.src='assets/rabbit-welcome-mobile-v36.webp';
  return;
 }
 const canvas=document.createElement('canvas');canvas.width=328;canvas.height=300;
 const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(328,300),weights=[];
 function smooth(a,b,x){const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
 function bump(x,y,cx,cy,rx,ry){const r=((x-cx)/rx)**2+((y-cy)/ry)**2;return r<1?(1-r)**3:0}
 for(let y=0;y<300;y++)for(let x=0;x<328;x++){const xx=x*4,yy=y*1199/300;weights.push([bump(xx,yy,575,120,175,285),bump(xx,yy,880,375,200,155),smooth(835,900,xx)*smooth(710-Math.max(0,xx-865)*1.3,750-Math.max(0,xx-865)*1.3,yy)*(1-smooth(875,930,yy)),(1-smooth(675,790,yy)),xx,yy])}
 let elapsed=0,last=performance.now(),painted=0;
 function frame(now){if(!art.isConnected||!panel.open)return;const delta=Math.min(100,now-last);last=now;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('paused');
 if(still){art.removeAttribute('filter');requestAnimationFrame(frame);return}
 elapsed+=delta;if(now-painted<50){requestAnimationFrame(frame);return}painted=now;
 const t=elapsed/1000,phase=t%12,lift=phase>6&&phase<10?Math.sin((phase-6)/4*Math.PI)**2:0,wave=lift*Math.sin((phase-6)*Math.PI*2);
 const e1=Math.sin(t*.95)*13,e2=Math.sin(t*.8+1)*11;
 // Inverse rigid rotation preserves the palm's proportions. Only the short
 // shoulder transition is blended into the stationary torso.
 const angle=lift*.52+wave*.055;
 for(let i=0;i<weights.length;i++){
 const [a,b,c,h,x,y]=weights[i],n=i*4,tilt=Math.sin(t*.65)*.018;
 const head=h*(1-smooth(790,860,x)),hx=-(y-745)*tilt*head,hy=(x-650)*tilt*head;
 const theta=angle*c,cos=Math.cos(theta),sin=Math.sin(theta),px=x-810,py=y-835;
 const dx=px*cos-py*sin-px,dy=px*sin+py*cos-py;
 pixels.data[n]=Math.round(127.5+(a*e1+b*e2+dx+hx)*255/384);
 pixels.data[n+1]=Math.round(127.5+(b*e2*.35+dy+hy)*255/384);
 pixels.data[n+2]=128;pixels.data[n+3]=255;
 }

 ctx.putImageData(pixels,0,0);map.setAttribute('href',canvas.toDataURL());art.setAttribute('filter','url(#rabbit-flex)');requestAnimationFrame(frame)
 }requestAnimationFrame(frame);
}
