// Local assets and a single cancellable serving sequence; works under a Pages subpath.
(()=>{
 const drinks={coffee:{name:'Coffee',src:'assets/coffee-painted.png'},tea:{name:'Tea',src:'assets/tea-painted.png'},milk:{name:'Milk',src:'assets/milk-painted.png'}};
 const sound=new Audio('assets/drink-placement.mp3');sound.preload='auto';sound.volume=.55;
 let dispose=()=>{};
 window.setupDrinkService=function(cup){
 dispose();
 const toolbar=document.querySelector('.panel-toolbar');
 const host=document.createElement('div');host.className='drink-service';
 host.innerHTML=`<button class="order-bell" type="button" aria-label="Order a drink" aria-expanded="false" aria-controls="drink-menu" title="Order a drink"><svg viewBox="0 0 64 56" aria-hidden="true"><defs><radialGradient id="bell-brass" cx="35%" cy="25%"><stop stop-color="#fff0be"/><stop offset=".65" stop-color="#d4ad67"/><stop offset="1" stop-color="#ad7c43"/></radialGradient></defs><path d="M12 40c0-25 40-25 40 0Z" fill="url(#bell-brass)" stroke="#956b40" stroke-width="1.7"/><path d="M28 14h8M32 14v6M9 42h46l3 5H6Z" fill="#c69c60" stroke="#956b40" stroke-width="2" stroke-linecap="round"/><path d="M19 34q1-9 10-11" fill="none" stroke="#fff2ca" stroke-width="3" stroke-linecap="round"/></svg></button><div id="drink-menu" class="drink-menu" hidden><p>A little refreshment?</p><div class="drink-options">${Object.entries(drinks).map(([id,d])=>`<button type="button" data-drink="${id}" aria-label="${t('Order {drink}',{drink:language==='en'?d.name.toLowerCase():t(d.name)})}"><img src="${d.src}" alt=""><span>${t(d.name)}</span></button>`).join('')}</div></div><span class="drink-status" role="status" aria-live="polite"></span>`;
 toolbar.prepend(host);localize(host);
 const bell=host.querySelector('.order-bell'),menu=host.querySelector('.drink-menu'),status=host.querySelector('.drink-status'),choices=[...host.querySelectorAll('[data-drink]')];
 let current=null,busy=false,closed=false,overlay=null;
 const animations=new Set();
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const abort=new AbortController();
 const originalOverflow=content.style.overflowY;
 function unlockScroll(){content.style.overflowY=originalOverflow}
 const preload=Promise.all([...Object.values(drinks),{src:'assets/rabbit-serving-cute-palm.png'}].map(d=>{const img=new Image();img.src=d.src;return img.decode().catch(()=>{});}));
 function toggle(open){menu.hidden=!open;bell.setAttribute('aria-expanded',String(open));}
 bell.onclick=()=>{toggle(menu.hidden);if(!menu.hidden)choices[0].focus()};
 document.addEventListener('pointerdown',e=>{if(!host.contains(e.target))toggle(false)},{signal:abort.signal});
 host.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){e.preventDefault();e.stopPropagation();toggle(false);bell.focus()}},{signal:abort.signal});
 function alive(){if(closed||!cup.isConnected||!panel.open||panel.dataset.section!=='leisure')throw new Error('Serving cancelled')}
 function state(value){host.dataset.state=value;}
 function drinkName(id){return language==='en'?drinks[id].name.toLowerCase():t(drinks[id].name)}
 function setDrink(id){const d=drinks[id];cup.querySelector('img').src=d.src;cup.querySelector('img').alt=t('Watercolour {drink}',{drink:drinkName(id)});cup.dataset.drink=id;cup.setAttribute('aria-label',t('{drink} on the table',{drink:language==='en'?d.name:drinkName(id)}));}
 async function motion(el,frames,ms){alive();const a=el.animate(frames,{duration:reduced?80:ms,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});animations.add(a);try{await a.finished;alive()}finally{animations.delete(a)}}
 // Unlock this same audio element in the order gesture for mobile browsers.
 function unlockSound(){sound.volume=0;const p=sound.play();if(p)p.then(()=>{sound.pause();sound.currentTime=0;sound.volume=.55}).catch(()=>{sound.volume=.55})}
 function knock(){sound.currentTime=0;sound.volume=.55;sound.play().catch(()=>{});}
 function stage(id){
 cup.hidden=false;cup.style.visibility='hidden';setDrink(id);
 const r=cup.getBoundingClientRect(),p=panel.getBoundingClientRect();
 const targetY=r.top-p.top-panel.clientTop;
 // Scale the whole limb uniformly. Its top stays at least 32px above the
 // clipped dialog at full reach; all movement is upward from that point.
 // The drink rests in front of the continuous limb, with its paw
 // protruding underneath the saucer or glass base.
 const grip={x:.50,y:1.10};
 const pawWidth=Math.max(r.width*.55,(targetY+r.height*grip.y+32)/2.52);
 overlay=document.createElement('div');overlay.className='drink-serving-overlay';overlay.setAttribute('aria-hidden','true');
 // Dialog-local coordinates keep the hand within the modal's top layer.
 const group=document.createElement('div');group.className='drink-carrier';group.style.cssText=`left:${r.left-p.left-panel.clientLeft}px;top:${r.top-p.top-panel.clientTop}px;width:${r.width}px;height:${r.height}px`;
 const paw=document.createElement('img');paw.className='serving-paw';paw.src='assets/rabbit-serving-cute-palm.png';paw.alt='';paw.style.cssText=`width:${pawWidth}px;left:${r.width*grip.x-pawWidth*.56}px;top:${r.height*grip.y-pawWidth*2.52}px`;
 const art=document.createElement('img');art.className='carried-drink';art.src=drinks[id].src;art.alt='';
 group.append(paw,art);
 const cover=art.cloneNode();cover.className='carried-drink drink-at-rest';
 cover.style.cssText=group.style.cssText;cover.hidden=true;
 overlay.append(group,cover);panel.append(overlay);
 return {group,paw,art,cover,away:`translate(0,${-targetY-r.height-80}px)`,hover:'translate(0,-14px)',rest:'translate(0,0)'};
 }
 async function collect(){
 state('collecting');status.textContent=t('Rabbit is clearing your drink…');
 const s=stage(current);s.cover.hidden=false;s.art.style.visibility='hidden';
 await motion(s.group,[{transform:s.away},{transform:s.rest}],850);
 s.cover.hidden=true;s.art.style.visibility='';
 await motion(s.group,[{transform:s.rest},{transform:s.hover}],220);
 await motion(s.group,[{transform:s.hover},{transform:s.away}],850);
 overlay.remove();overlay=null;cup.hidden=true;current=null;
 }
 async function serve(id){
 state('serving');status.textContent=t('Rabbit is bringing your {drink}…',{drink:drinkName(id)});
 const s=stage(id);
 await motion(s.group,[{transform:s.away},{transform:s.hover}],1050);
 await motion(s.group,[{transform:s.hover},{transform:s.rest}],300);
 current=id;s.cover.hidden=false;s.art.style.visibility='hidden';knock();state('placed');
 await motion(s.group,[{transform:s.rest},{transform:s.rest}],260);
 await motion(s.group,[{transform:s.rest},{transform:s.away}],800);
 cup.style.visibility='';overlay.remove();overlay=null;status.textContent=t('Your {drink} is served. Enjoy!',{drink:drinkName(id)});
 }
 async function order(id){
 if(busy)return;
 if(id===current){toggle(false);bell.focus();status.textContent=t('Your {drink} is already on the table.',{drink:drinkName(id)});return}
 busy=true;content.scrollTop=0;content.style.overflowY='hidden';choices.forEach(b=>b.disabled=true);bell.setAttribute('aria-busy','true');toggle(false);bell.focus();cup.style.pointerEvents='none';unlockSound();
 try{await preload;alive();if(current)await collect();await serve(id)}catch{if(!closed){cup.hidden=!current;cup.style.visibility='';status.textContent=t('Please ring the bell to try again.')}}finally{
 overlay?.remove();overlay=null;busy=false;unlockScroll();if(!closed){state('idle');choices.forEach(b=>{b.disabled=false;b.setAttribute('aria-pressed',String(b.dataset.drink===current))});bell.removeAttribute('aria-busy');cup.style.pointerEvents=''}
 }
 }
 choices.forEach(b=>b.onclick=()=>order(b.dataset.drink));state('idle');
 dispose=()=>{closed=true;unlockScroll();abort.abort();animations.forEach(a=>a.cancel());animations.clear();overlay?.remove();host.remove();sound.pause();observer.disconnect()};
 const observer=new MutationObserver(()=>{if(!panel.open||panel.dataset.section!=='leisure'||!cup.isConnected)dispose()});observer.observe(panel,{attributes:true,attributeFilter:['open','data-section'],childList:true,subtree:true});
 };
})();
